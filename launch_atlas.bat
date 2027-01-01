@echo off
title Atlas Academy
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo Python 3 is required to run the local Atlas Academy server.
    echo Opening the web UI directly in your browser instead...
    start "" "%~dp0web\index.html"
    exit /b 0
)
python "%~dp0server.py"
pause
