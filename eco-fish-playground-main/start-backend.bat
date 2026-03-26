@echo off
REM Start Backend Server
title ECO-FISH Backend Server
cd /d "%~dp0server"
echo Installing dependencies...
call npm install
echo.
echo Starting backend on port 5000...
call npm run dev
pause
