"""Settings. Values come from settings.env next to the README; real environment variables win."""
import os
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _file_values(path):
    values = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)
                values[key.strip()] = value.strip().strip("\"'")
    return values


def _choice(name, value, allowed):
    if value not in allowed:
        raise SystemExit(f"{name}={value} is not valid. Use one of: {', '.join(allowed)}")
    return value


@dataclass
class Settings:
    site_url: str
    data_dir: Path
    formats: list
    courses: str
    every_hours: float
    max_waiting: int
    promos: bool
    target_seconds: float
    voice: str
    presented_by: str
    speed: float
    fps: int
    workers: int
    show_prices: bool
    music: float
    effects: float
    publish: str
    privacy: str
    port: int
    browser_path: str
    catalog: Path = field(default=ROOT / "catalog.json")

    @property
    def videos_dir(self):
        return self.data_dir / "videos"

    @property
    def music_dir(self):
        """Your own background music. Empty: the app plays tunes that it makes itself."""
        return self.data_dir / "music"


def load(path=ROOT / "settings.env"):
    values = {**_file_values(Path(path)), **os.environ}

    def get(name, default):
        return values.get(name) or default

    formats = [_choice("FORMATS", item.strip(), ("wide", "tall")) for item in get("FORMATS", "wide,tall").split(",")]
    return Settings(
        site_url=get("SITE_URL", "https://ddei.online").rstrip("/"),
        data_dir=Path(get("DATA_DIR", str(ROOT / "data"))).expanduser().resolve(),
        formats=formats,
        courses=_choice("COURSES", get("COURSES", "all"), ("all", "2027")),
        every_hours=float(get("EVERY_HOURS", "4")),
        max_waiting=int(get("MAX_WAITING", "30")),
        promos=get("PROMOS", "yes").lower() in ("yes", "true", "1"),
        target_seconds=float(get("TARGET_SECONDS", "120")),
        voice=get("VOICE", "af_heart"),
        presented_by=get("PRESENTED_BY", ""),
        speed=float(get("VOICE_SPEED", "1.0")),
        fps=int(get("FPS", "30")),
        workers=int(get("WORKERS", str(max(1, min(4, (os.cpu_count() or 2) - 1))))),
        show_prices=get("SHOW_PRICES", "no").lower() in ("yes", "true", "1"),
        music=float(get("MUSIC", "1")),
        effects=float(get("EFFECTS", "1")),
        publish=_choice("PUBLISH", get("PUBLISH", "review"), ("review", "auto")),
        privacy=_choice("PRIVACY", get("PRIVACY", "public"), ("public", "unlisted", "private")),
        port=int(get("PORT", "8027")),
        browser_path=get("BROWSER_PATH", ""),
    )
