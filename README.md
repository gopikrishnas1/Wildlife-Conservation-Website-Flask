# Komodo Hub Website

## Requirements

- Python 3.11+ (recommended)
- Windows PowerShell

## First-Time Setup (Windows)

Run these commands from the project root (where this `readme.md` is):

```powershell
cd "Komodo Hub Website"

py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
python -m pip install Flask Flask-Bcrypt Flask-WTF

$env:SECRET_KEY="replace-with-a-long-random-value"

python init_db.py
python app.py
```

Open in browser:

```text
http://127.0.0.1:5000
```

## Run Again Later

```powershell
cd "Komodo Hub Website"
.\.venv\Scripts\Activate.ps1
$env:SECRET_KEY="replace-with-a-long-random-value"
python app.py
```

## Run Tests

```powershell
cd "Komodo Hub Website"
.\.venv\Scripts\Activate.ps1
python test_app.py
```

## Quick Fixes

- If PowerShell blocks activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

- If you get `ModuleNotFoundError`, reinstall packages in the venv:

```powershell
python -m pip install Flask Flask-Bcrypt Flask-WTF
```

- If you get `sqlite3.OperationalError: no such table`, run:

```powershell
python init_db.py
```
