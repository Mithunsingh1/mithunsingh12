@echo off
echo Starting Rock Paper Scissors Game Server...
echo.
echo Server will be available at: http://localhost:8000/rock-paper-scissors-standalone.html
echo.
echo Press Ctrl+C to stop the server
echo.
cd /d "%~dp0"
python -m http.server 8000
pause





