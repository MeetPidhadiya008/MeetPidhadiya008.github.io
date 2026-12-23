@echo off
title Meet Pidhadiya - Update Resume
cd /d "%~dp0"
if "%~1"=="" (
    python scripts\update_resume.py
) else (
    python scripts\update_resume.py --pdf "%~1"
)
echo.
pause
