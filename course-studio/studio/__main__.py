"""Commands:  run (default) | make | list | clone-voice | connect-youtube"""
import argparse
import logging
import signal
from logging.handlers import RotatingFileHandler

from . import config, web, youtube
from .runner import Runner


def main():
    parser = argparse.ArgumentParser(prog="course-studio", description="Records and explains the courses on ddei.online.")
    commands = parser.add_subparsers(dest="command")
    commands.add_parser("run", help="record around the clock and open the control panel (default)")
    make = commands.add_parser("make", help="make one video now and stop")
    make.add_argument("id", nargs="?", help="an id from the list command; without it, the next one in the queue")
    commands.add_parser("list", help="show every video in order")
    commands.add_parser("connect-youtube", help="sign in to the channel, once")
    copy = commands.add_parser("clone-voice", help="copy a voice from a recording; its owner must agree")
    copy.add_argument("recording", help="a sound or video file with one speaker and no music")
    copy.add_argument("--start", type=float, default=0, help="where the clear speech starts, in seconds")
    copy.add_argument("--seconds", type=float, default=15, help="how much to use (12 to 15 is best)")
    args = parser.parse_args()

    settings = config.load()
    settings.data_dir.mkdir(parents=True, exist_ok=True)
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s", handlers=[
        logging.StreamHandler(), RotatingFileHandler(settings.data_dir / "studio.log", maxBytes=2_000_000, backupCount=3, encoding="utf-8")])
    logging.getLogger("werkzeug").setLevel(logging.ERROR)
    logging.getLogger("phonemizer").setLevel(logging.ERROR)
    logging.getLogger("faster_whisper").setLevel(logging.WARNING)

    if args.command == "connect-youtube":
        return youtube.connect(settings)
    if args.command == "clone-voice":
        from . import clone
        clone.add_voice(args.recording, args.start, args.seconds, settings.data_dir / "voice")
        print("The voice is saved on this computer. Put VOICE=clone in settings.env to use it.")
        return None
    runner = Runner(settings)
    if args.command == "list":
        rows = runner.store.all()
        for episode in runner.queue:
            print(f"{rows.get(episode.id, {}).get('status', '-'):<10} {episode.id:<58} {episode.lesson['title']}")
        return None
    if args.command == "make":
        episode = runner.by_id.get(args.id) if args.id else runner.next_episode()
        if not episode:
            raise SystemExit("There is no such lesson. See the list command.")
        if not runner.make(episode):
            raise SystemExit("The video was not made. The reason is above and in studio.log.")
        print(f"Saved in {runner.folder(episode.id)}")
        return None

    server = web.serve(runner)
    print(f"\n  Control panel: http://localhost:{settings.port}\n", flush=True)
    for name in (signal.SIGTERM, signal.SIGINT):
        signal.signal(name, lambda *_: (_ for _ in ()).throw(KeyboardInterrupt))
    try:
        runner.run()
    except KeyboardInterrupt:
        logging.getLogger("studio").info("Stopped")
        runner.stop()
        server.shutdown()


if __name__ == "__main__":
    main()
