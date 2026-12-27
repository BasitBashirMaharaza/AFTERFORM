@echo off
setlocal
cd /d "%~dp0"
set "PORT=4173"
set "HOST=127.0.0.1"
echo Starting AFTERFORM at http://localhost:4173
echo Keep this window open while viewing the website.
echo.
node scripts\serve.mjs
echo.
echo The AFTERFORM server has stopped.
pause
