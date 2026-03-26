@echo off
REM MERN Stack Quick Start Script for Windows

echo Starting MERN Stack Project...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed. Please install Node.js first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo Node.js found: %NODE_VERSION%
echo.

REM Start backend
echo Starting backend server...
cd server
call npm install
start cmd /k "npm run dev"
echo Backend started in new window
echo.

REM Wait a moment
timeout /t 3

REM Start frontend
echo Starting frontend server...
cd..
call npm install
echo Frontend dependencies installed
echo.
echo Starting Vite dev server...
start cmd /k "npm run dev"

echo.
echo Both servers are starting!
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo.
echo Admin Panel: http://localhost:5173/admin
echo Admin Login: http://localhost:5173/admin/login
echo.
echo Check the console windows for server logs
