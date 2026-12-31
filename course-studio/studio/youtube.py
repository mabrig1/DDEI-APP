"""Uploads finished videos with YouTube's official API."""
import json

SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
EDUCATION = "27"


class NotConnected(Exception):
    pass


def _files(settings):
    return settings.data_dir / "client_secret.json", settings.data_dir / "youtube-token.json"


def is_connected(settings):
    return _files(settings)[1].exists()


def _save(token_file, credentials):
    token_file.touch(mode=0o600)
    token_file.write_text(credentials.to_json(), encoding="utf-8")


def connect(settings):
    """Opens Google's sign-in page once and keeps the permission on this computer."""
    from google_auth_oauthlib.flow import InstalledAppFlow
    secret, token = _files(settings)
    if not secret.exists():
        raise SystemExit(f"Put the OAuth file from Google Cloud here first: {secret}\nThe README explains how to get it.")
    print("Sign in with the Google account that owns the channel. On a server, open an SSH tunnel for port 8028 first.")
    credentials = InstalledAppFlow.from_client_secrets_file(str(secret), SCOPES).run_local_server(
        port=8028, open_browser=True, access_type="offline", prompt="consent")
    _save(token, credentials)
    print("YouTube is connected.")


def _service(settings):
    from google.auth.exceptions import RefreshError
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    token = _files(settings)[1]
    if not token.exists():
        raise NotConnected("YouTube is not connected yet. Run the connect-youtube command in the README.")
    credentials = Credentials.from_authorized_user_file(str(token), SCOPES)
    if not credentials.valid:
        try:
            credentials.refresh(Request())
        except RefreshError as error:
            raise NotConnected("YouTube sign-in has expired. Run connect-youtube again.") from error
        _save(token, credentials)
    return build("youtube", "v3", credentials=credentials, cache_discovery=False)


def upload(settings, folder, service=None):
    """Returns (video id, note). The note is empty unless the thumbnail was refused."""
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload
    details = json.loads((folder / "details.json").read_text(encoding="utf-8"))
    service = service or _service(settings)
    request = service.videos().insert(
        part="snippet,status",
        body={
            "snippet": {"title": details["title"], "description": details["description"], "tags": details["tags"],
                        "categoryId": EDUCATION, "defaultLanguage": "en", "defaultAudioLanguage": "en"},
            "status": {"privacyStatus": settings.privacy, "selfDeclaredMadeForKids": False,
                       "containsSyntheticMedia": details.get("copied_voice", False)},
        },
        media_body=MediaFileUpload(str(folder / "video.mp4"), mimetype="video/mp4", chunksize=8 << 20, resumable=True))
    reply = None
    while reply is None:
        _, reply = request.next_chunk(num_retries=5)
    note = ""
    if details["format"] == "wide":  # YouTube picks the cover of a Short from the video itself
        try:
            service.thumbnails().set(videoId=reply["id"], media_body=MediaFileUpload(str(folder / "thumbnail.jpg"), mimetype="image/jpeg")).execute()
        except HttpError as error:
            note = f"The video is up, but YouTube refused the thumbnail ({error.status_code}). Custom thumbnails need a channel with a confirmed phone number."
    return reply["id"], note
