@echo off
rem Starts the studio on Windows. The first run installs what it needs.
cd /d "%~dp0"
set PYTHONUTF8=1
if not exist .venv (
  py -3 -m venv .venv || (echo Install Python 3.10 or newer from https://www.python.org/downloads/ first. & pause & exit /b 1)
)
fc /b requirements.txt .venv\installed.txt >nul 2>&1
if errorlevel 1 (
  echo Installing. This happens once and takes a few minutes...
  .venv\Scripts\python -m pip install --quiet --disable-pip-version-check -r requirements.txt || (pause & exit /b 1)
  .venv\Scripts\python -m playwright install chromium || (pause & exit /b 1)
  copy /y requirements.txt .venv\installed.txt >nul
)
if not exist settings.env copy settings.example.env settings.env >nul
.venv\Scripts\python -m studio %*
if errorlevel 1 pause
