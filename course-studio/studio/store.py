"""Remembers what has been made, in one small database file."""
import sqlite3
import threading
import time


class Store:
    # A lesson with no row has not been made yet.
    # retry: failed, will be tried again.   failed: needs a person.   ready: waiting for review.
    # publishing: being uploaded.   published: on YouTube.   discarded: do not make again unless asked.
    def __init__(self, path):
        path.parent.mkdir(parents=True, exist_ok=True)
        self.lock = threading.Lock()
        self.db = sqlite3.connect(path, check_same_thread=False, isolation_level=None)
        self.db.row_factory = sqlite3.Row
        self.db.executescript("""
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS videos (id TEXT PRIMARY KEY, status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0,
                note TEXT NOT NULL DEFAULT '', youtube_id TEXT, updated REAL NOT NULL);
            CREATE TABLE IF NOT EXISTS memory (key TEXT PRIMARY KEY, value TEXT NOT NULL);""")

    def all(self):
        with self.lock:
            return {row["id"]: dict(row) for row in self.db.execute("SELECT * FROM videos ORDER BY updated DESC")}

    def get(self, video_id):
        return self.all().get(video_id)

    def set(self, video_id, status, note="", attempts=0, youtube_id=None):
        with self.lock:
            self.db.execute("INSERT OR REPLACE INTO videos VALUES (?, ?, ?, ?, ?, ?)",
                            (video_id, status, attempts, note, youtube_id, time.time()))

    def claim(self, video_id, old, new):
        """Change the status only if it is still `old`, so two clicks cannot publish twice."""
        with self.lock:
            return self.db.execute("UPDATE videos SET status = ?, note = '', updated = ? WHERE id = ? AND status = ?",
                                   (new, time.time(), video_id, old)).rowcount == 1

    def recall(self, key, default=""):
        with self.lock:
            row = self.db.execute("SELECT value FROM memory WHERE key = ?", (key,)).fetchone()
        return row["value"] if row else default

    def remember(self, key, value):
        with self.lock:
            self.db.execute("INSERT OR REPLACE INTO memory VALUES (?, ?)", (key, str(value)))
