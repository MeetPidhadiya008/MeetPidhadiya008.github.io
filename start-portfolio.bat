@echo off
title LinkedIn Portfolio Server
echo Starting your LinkedIn Portfolio at http://127.0.0.1:8000 ...
start "" "http://127.0.0.1:8000"
python server.py --port 8000
pause
