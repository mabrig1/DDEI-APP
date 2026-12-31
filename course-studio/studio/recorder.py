"""Records the live course page, frame by frame, in step with the narration.

A normal screen recorder drops frames when the computer is busy and drifts away
from the voice. Here each frame is drawn for its exact moment, so the result is
smooth and in time on any computer. Frames that do not change are not drawn
again, and several browsers share the rest.
"""
import base64
import subprocess
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from playwright.sync_api import Error as BrowserError
from playwright.sync_api import sync_playwright

from .voice import ffmpeg

HERE = Path(__file__).resolve().parent
SHAPES = {
    "wide": {"viewport": {"width": 1280, "height": 720}, "device_scale_factor": 1.5},
    "tall": {"viewport": {"width": 432, "height": 768}, "device_scale_factor": 2.5, "is_mobile": True, "has_touch": True},
}
FONTS = (("Inter", "inter-latin-ext-wght-normal.woff2", "U+100-2AF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20C0"),
         ("Inter", "inter-latin-wght-normal.woff2", "U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212"),
         ("Space Grotesk", "space-grotesk-latin-wght-normal.woff2", "U+0-FF,U+2000-206F"),
         ("Anton", "anton-latin-ext-400-normal.woff2", "U+100-2AF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20C0"),
         ("Anton", "anton-latin-400-normal.woff2", "U+0-FF,U+2000-206F,U+20AC,U+2122"))
# Chat buttons would sit on top of the course cards.
HIDDEN = "#helpBotToggleBtn, a[title='Chat with us on WhatsApp'], #phoneBar { display: none !important; }"
HEADLINE = 124  # height of the title strip on phone-shaped videos, as in stage.js
# Leave room for the captions under the course window, and make its text easy to read on a phone.
WINDOW = {
    "wide": "#master2027Dialog { zoom: 1.25; margin-top: 14px !important; } #master2027Dialog > div { max-height: calc((100dvh - 158px) / 1.25) !important; }",
    "tall": f"body {{ padding-top: {HEADLINE}px !important; }} #master2027Dialog {{ margin-top: {HEADLINE + 12}px !important; }} "
            f"#master2027Dialog > div {{ max-height: calc(100dvh - {HEADLINE + 272}px) !important; }}",
}
# A price or an end date in a video cannot be corrected later.
HIDDEN_PRICES = "#master2027HeroPrice, #master2027Dialog .divide-y { display: none !important; }"


class SiteUnavailable(Exception):
    """The site did not open. Worth another try later."""


class CourseChanged(Exception):
    """The site and catalog.json disagree, so the narration might be wrong."""


def _page_css(show_prices, shape):
    faces = "".join(
        f"@font-face{{font-family:'{family}';font-weight:100 900;unicode-range:{ranges};src:url(data:font/woff2;base64,"
        f"{base64.b64encode((HERE / 'fonts' / file).read_bytes()).decode()}) format('woff2')}}" for family, file, ranges in FONTS)
    still = "*, *::before, *::after { animation-play-state: paused !important; transition: none !important; } html { scroll-behavior: auto !important; }"
    return faces + still + HIDDEN + WINDOW[shape] + ("" if show_prices else HIDDEN_PRICES)


def _open_page(browser, settings, show):
    context = browser.new_context(**SHAPES[show["format"]], reduced_motion="reduce", locale="en-NG", timezone_id="Africa/Lagos")
    page = context.new_page()
    try:
        with page.expect_response(lambda reply: "/api/courses" in reply.url and reply.request.method == "GET", timeout=45000) as reply:
            page.goto(f"{settings.site_url}/", wait_until="load", timeout=45000)
        if not reply.value.ok:
            raise SiteUnavailable(f"The course list answered with error {reply.value.status}.")
        listed = {course["id"]: course for course in reply.value.json()["courses"]}
        page.wait_for_selector("[data-course-id]", timeout=20000)
    except BrowserError as error:
        raise SiteUnavailable(f"{settings.site_url} did not open: {str(error).splitlines()[0]}") from error

    course = show["course"]
    live = listed.get(course["id"])
    if not live:
        raise CourseChanged(f"{course['title']} is not on the site.")
    for key, name in (("title", "title"), ("moduleCount", "modules"), ("lessonCount", "lessonCount")):
        if live[key] != course[name]:
            raise CourseChanged(f"{course['title']}: the site says {live[key]} and catalog.json says {course[name]}. Run export_catalog.js.")

    page.add_style_tag(content=_page_css(settings.show_prices, show["format"]))
    page.evaluate("""async () => {
        await Promise.all(['600 20px Inter', '600 20px "Space Grotesk"', '20px Anton'].map((font) => document.fonts.load(font, 'Aa₦')));
        document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
        await Promise.race([Promise.all([...document.images].map((img) => img.decode().catch(() => {}))), new Promise((done) => setTimeout(done, 20000))]);
    }""")
    page.evaluate((HERE / "stage.js").read_text(encoding="utf-8"))
    page.evaluate("(show) => window.ddeiStage.load(show)", show)
    if not page.evaluate("window.ddeiStage.measure()"):
        raise CourseChanged(f"{course['title']} could not be found on the page.")
    return page


def _split(changes, parts):
    """Cut the frames into runs with about the same number of new pictures in each."""
    total, runs, start, seen = sum(changes), [], 0, 0
    for index, changed in enumerate(changes):
        if seen >= total * (len(runs) + 1) / parts and len(runs) < parts - 1:
            runs.append((start, index))
            start = index
        seen += changed
    return [*runs, (start, len(changes))]


def snap(page, session, shape, seconds):
    """Draw one moment and return it as a JPEG at full size."""
    top = page.evaluate("async (t) => { await window.ddeiStage.draw(t); return window.scrollY; }", seconds)
    # The clip is measured from the top of the document. Without its scale the
    # picture would come back in page pixels, 1280 x 720 instead of 1920 x 1080.
    clip = {"x": 0, "y": top, **SHAPES[shape]["viewport"], "scale": SHAPES[shape]["device_scale_factor"]}
    options = {"format": "jpeg", "quality": 93, "optimizeForSpeed": True, "clip": clip}
    return base64.b64decode(session.send("Page.captureScreenshot", options)["data"])


def record(settings, show, work, progress=lambda share: None):
    """Write the silent video parts and a thumbnail to `work`. Returns the part files in order."""
    fps, count = settings.fps, round(show["duration"] * settings.fps)
    options = {"args": ["--hide-scrollbars", "--force-color-profile=srgb"]}
    if settings.browser_path:
        options["executable_path"] = settings.browser_path
    lock, stop, done = threading.Lock(), threading.Event(), [0]

    def render(number, run, changes, page=None):
        def draw(page):
            session = page.context.new_cdp_session(page)
            target = work / f"part{number}.mp4"
            encoder = subprocess.Popen(
                [ffmpeg(), "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(fps), "-i", "pipe:0",
                 "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
                 "-bf", "0", "-g", str(fps * 2), "-colorspace", "bt470bg", str(target)], stdin=subprocess.PIPE)
            try:
                picture = None
                for index in range(*run):
                    if stop.is_set():
                        raise RuntimeError("Another part of the recording failed.")
                    if picture is None or changes[index]:
                        picture = snap(page, session, show["format"], index / fps)
                        with lock:
                            done[0] += 1
                            share = done[0] / max(1, sum(changes))
                        progress(min(share, 1))
                    encoder.stdin.write(picture)
            finally:
                encoder.stdin.close()
                if encoder.wait() and not stop.is_set():
                    raise RuntimeError("ffmpeg could not write the video.")
            return target

        try:
            if page:
                return draw(page)
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(**options)
                try:
                    return draw(_open_page(browser, settings, show))
                finally:
                    browser.close()
        except BaseException:
            stop.set()
            raise

    with sync_playwright() as playwright, ThreadPoolExecutor(settings.workers) as pool:
        browser = playwright.chromium.launch(**options)
        try:
            page = _open_page(browser, settings, show)
            changes = page.evaluate("([fps, count]) => window.ddeiStage.changes(fps, count)", [fps, count])
            runs = _split(changes, settings.workers)
            others = [pool.submit(render, n, run, changes) for n, run in enumerate(runs[1:], 1)]
            first = render(0, runs[0], changes, page)
            if show["format"] == "wide" or show["photo"]:
                page.evaluate("window.ddeiStage.thumbnail()")
            else:
                page.evaluate("(t) => window.ddeiStage.draw(t)", show["poster"])
            page.screenshot(path=str(work / "thumbnail.jpg"), type="jpeg", quality=88, scale="css" if show["format"] == "wide" else "device")
            return [first, *(job.result() for job in others)]
        finally:
            browser.close()


def assemble(parts, wav, target, work):
    """Join the parts and add the voice, at the loudness YouTube plays back."""
    listing = work / "parts.txt"
    listing.write_text("".join(f"file '{part.name}'\n" for part in parts), encoding="utf-8")
    result = subprocess.run(
        [ffmpeg(), "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(listing), "-i", str(wav),
         "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "160k",
         "-movflags", "+faststart", str(target)], capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError(f"ffmpeg could not join the video: {result.stderr.strip()[-400:]}")
