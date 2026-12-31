# DDEI Course Studio

Makes promo tutorials for [ddei.online](https://ddei.online), day and night, on your own computer.

For each video it picks a lesson, opens the site, scrolls to the course, opens it and scrolls through it. It records the screen while a voice asks a real question from the lesson, says what the course is for, teaches the main points, gives the answer and sends people to ddei.online. A promo tutorial is about 2 minutes long; set `TARGET_SECONDS=90` for shorter ones. Each course also gets a short promo of about 40 seconds, without the lesson.

Every sentence comes from the course itself. The studio does not promise income or quote prices.

You get, for each video: `video.mp4` with big word-by-word captions, background music and sound effects, `captions.srt`, `thumbnail.jpg`, a title and description for YouTube, and a post caption with hashtags for TikTok, Instagram, Facebook and WhatsApp.

**Titles and thumbnails:** the first lesson of each course has a title and two short thumbnail lines written for it in `studio/hooks.json`. Edit them there, or add more by lesson. Other lessons use their quiz question or their own title.

**Photo covers:** put a photo in `studio/covers/`, named after the video, such as `ecommerce-and-dropshipping-m1-l1-wide.jpg` or `…-tall.jpg`. It becomes the cover, and the video opens on it, because TikTok and Shorts use the first frame as the cover. In a wide photo, keep the face on the right half. In a tall one, keep the face in the middle. Only use photos of people who agreed, or invented people. Without a photo, the course picture is used.

![A thumbnail: 1,500 visitors, only 8 orders?](examples/thumbnail-ecommerce.jpg)

**Your own music:** put sound files (mp3, m4a, wav) in `data/music`. The app cuts out the songs, skips the silence, evens out loud and quiet parts and keeps the music low under your voice. Each course always uses the same song. This folder stays on your computer and is not part of the repository. Only use music that you have the right to publish, because YouTube and TikTok check for songs that belong to other people.

When `data/music` is empty, the app plays tunes that it makes itself, which no one else can claim. Change the volume with `MUSIC` and `EFFECTS` in `settings.env` (0 = off).

| Shape | Size | For |
| --- | --- | --- |
| wide | 1920 × 1080 | YouTube |
| tall | 1080 × 1920, with the lesson title on top | Shorts, Reels, TikTok |

There are 558 different lessons, so 1,116 tutorials and 110 short promos before the studio runs out. The 30 courses for 2027 come first, and courses take turns.

## Start

You need [Python](https://www.python.org/downloads/) 3.10 to 3.14, about 3 GB of free disk space and an internet connection.

- **Windows:** double-click `start.bat`
- **Mac or Linux:** run `./start.sh`

The first start installs everything. Then open <http://localhost:8027>. The studio works for as long as its window is open and the computer is awake.

Settings are in `settings.env`, which appears after the first start. Restart the studio after you change it.

## Use your own voice

Copy only your own voice, or the voice of someone who has agreed to it. The recording and the copy stay in the `data` folder on this computer.

1. Find 12 to 15 seconds in a sound or video file where only you speak, with no music. Note where it starts, in seconds.
2. Run this, with your file and start time (on Windows, write `start.bat` instead of `./start.sh`):

   ```bash
   ./start.sh clone-voice my-video.mp4 --start 100 --seconds 14.8
   ```

3. In `settings.env`, set `VOICE=clone` and restart.

The first use downloads about 1.1 GB. The studio listens to each spoken line and says it again if the words are not clear.

Without a copy, `VOICE=af_heart` uses a ready-made voice. `VOICE=edge:en-NG-AbeoNeural` uses a Nigerian voice from Microsoft Edge's read-aloud service; it needs the internet, and Microsoft gives no licence for using it this way.

## Publish to YouTube

New videos wait in the control panel. Watch one, then press **Publish to YouTube**, or download it and upload it yourself. Nothing is uploaded without that press unless you set `PUBLISH=auto`.

To connect your channel, once:

1. In [Google Cloud](https://console.cloud.google.com/), create a project and turn on **YouTube Data API v3**.
2. Set up the OAuth consent screen for external users, then press **Publish app**. In testing mode Google ends the sign-in after 7 days.
3. Create an OAuth client of the type **Desktop app** and download its file.
4. Save the file as `data/client_secret.json` in this folder.
5. Run `./start.sh connect-youtube` and sign in with the account that owns the channel.

YouTube limits channels that post many near-identical videos. Keep the review step, choose the best ones and add your own words to the descriptions. When a video uses a copied voice, the studio marks it as altered content on YouTube.

## Commands

```bash
./start.sh                      # work around the clock, with the control panel
./start.sh list                 # every video, with its id
./start.sh make <id>            # make one video and stop
```

## When a course changes on the site

The studio compares the site with `catalog.json` before each recording and does not record a course that no longer matches. After you change courses in `backend/src/data`, run this and restart:

```bash
node export_catalog.js
```

It needs the backend's packages (`npm install` in `backend`).

## Run it on a server

`course-studio.service` keeps it running on a Linux server; the steps are in the file. The control panel answers only on that machine. To see it from your computer, run `ssh -L 8027:localhost:8027 you@server` and open <http://localhost:8027>. For `connect-youtube`, use port 8028 in the same way.

## If something goes wrong

- The control panel shows why nothing is being made. Details are in `data/studio.log`.
- If the site is down, the studio waits and tries again. A lesson that fails three times is set aside under **Need attention**.
- If the computer restarts, start the studio again. It continues where it stopped.

## For developers

```bash
python -m pytest tests          # after: pip install pytest
node dev/local_site.js          # serves frontend/dist on port 4173; set SITE_URL=http://127.0.0.1:4173
```
