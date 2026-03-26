@echo off
REM Start Frontend Server
title ECO-FISH Frontend (Vite)
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo.
echo Starting frontend on port 5173...
call npm run dev
pause
