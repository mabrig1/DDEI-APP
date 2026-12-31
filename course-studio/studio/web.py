"""The control panel. It listens on this computer only."""
import json
import threading

from flask import Flask, abort, jsonify, request, send_from_directory
from werkzeug.serving import make_server

from . import youtube
from .catalog import short_title

FILES = {"video.mp4", "captions.srt", "thumbnail.jpg"}


def create_app(runner):
    app = Flask(__name__)
    app.json.sort_keys = False  # keep lessons in course order
    settings = runner.settings
    hosts = {f"127.0.0.1:{settings.port}", f"localhost:{settings.port}"}

    @app.before_request
    def only_this_computer():
        # Other websites open in the same browser must not be able to press the buttons.
        if request.host not in hosts or (request.method != "GET" and request.headers.get("X-Studio") != "1"):
            abort(403)

    @app.errorhandler(ValueError)
    def refused(error):
        return jsonify(message=str(error)), 409

    @app.get("/")
    def page():
        return send_from_directory(app.root_path, "dashboard.html")

    @app.get("/api/lessons")
    def lessons():
        courses = {}
        for episode in runner.queue:
            course = courses.setdefault(episode.course["id"], {"title": short_title(episode.course), "lessons": {}})
            course["lessons"].setdefault(episode.lesson["title"], {})[episode.format] = episode.id
        return jsonify(list(courses.values()))

    @app.get("/api/state")
    def state():
        videos = []
        for video_id, row in runner.store.all().items():
            episode = runner.by_id.get(video_id)
            item = {**row, "lesson": episode.lesson["title"] if episode else video_id,
                    "course": short_title(episode.course) if episode else "", "format": video_id.rsplit("-", 1)[1]}
            details = runner.folder(video_id) / "details.json"
            if details.exists():
                item |= json.loads(details.read_text(encoding="utf-8")) | {"course": item["course"]}
            videos.append(item)
        now = runner.now
        following = runner.next_episode()
        return jsonify(
            now={**now, "lesson": runner.by_id[now["id"]].lesson["title"]} if now else None,
            next={"lesson": following.lesson["title"], "course": short_title(following.course), "due": runner.next_due} if following else None,
            message=runner.message, paused=runner.paused, requested=len(runner.requests), total=len(runner.queue),
            publish=settings.publish, privacy=settings.privacy, connected=youtube.is_connected(settings), videos=videos)

    @app.get("/files/<video_id>/<name>")
    def files(video_id, name):
        if video_id not in runner.by_id or name not in FILES:
            abort(404)
        return send_from_directory(runner.folder(video_id), name, as_attachment="download" in request.args,
                                   download_name=f"{video_id}{name[name.rindex('.'):]}", max_age=0)

    @app.post("/api/pause")
    def pause():
        runner.pause(bool(request.get_json()["paused"]))
        return jsonify(ok=True)

    @app.post("/api/make")
    def make():
        runner.request(request.get_json()["id"])
        return jsonify(ok=True)

    @app.post("/api/videos/<video_id>/publish")
    def publish(video_id):
        if not youtube.is_connected(settings):
            raise ValueError("YouTube is not connected yet. The README shows how. Until then, download the video and upload it yourself.")
        if (runner.store.get(video_id) or {}).get("status") != "ready":
            raise ValueError("This video is not waiting to be published.")
        threading.Thread(target=runner.publish, args=(video_id,), daemon=True).start()
        return jsonify(ok=True)

    @app.post("/api/videos/<video_id>/discard")
    def discard(video_id):
        runner.discard(video_id)
        return jsonify(ok=True)

    return app


def serve(runner):
    server = make_server("127.0.0.1", runner.settings.port, create_app(runner), threaded=True)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server
