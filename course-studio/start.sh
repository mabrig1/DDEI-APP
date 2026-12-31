#!/usr/bin/env bash
# Starts the studio on Mac or Linux. The first run installs what it needs.
set -e
cd "$(dirname "$0")"
PYTHON=${PYTHON:-python3}
"$PYTHON" -c 'import sys; sys.exit(sys.version_info < (3, 10))' || { echo "Python 3.10 or newer is needed: https://www.python.org/downloads/"; exit 1; }
[ -d .venv ] || "$PYTHON" -m venv .venv
if ! cmp -s requirements.txt .venv/installed.txt; then
  echo "Installing. This happens once and takes a few minutes..."
  .venv/bin/python -m pip install --quiet --disable-pip-version-check -r requirements.txt
  grep -qs '^BROWSER_PATH=.' settings.env || [ -n "$BROWSER_PATH" ] || .venv/bin/python -m playwright install chromium
  cp requirements.txt .venv/installed.txt
fi
[ -f settings.env ] || cp settings.example.env settings.env
exec .venv/bin/python -m studio "$@"
