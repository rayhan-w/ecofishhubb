@echo off
REM Start All Services at Once
echo ========================================
echo  ECO-FISH MERN Stack Startup
echo ========================================
echo.
echo Starting MongoDB...
start "MongoDB" cmd /k "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe"
timeout /t 3

echo Starting Backend (Express)...
start "Backend Server" cmd /k "cd /d "%~dp0server" && npm install && npm run dev"
timeout /t 3

echo Starting Frontend (React/Vite)...
start "Frontend Server" cmd /k "cd /d "%~dp0" && npm install && npm run dev"

echo.
echo ========================================
echo All services are starting...
echo.
echo When ready:
echo - Frontend: http://localhost:5173
echo - Admin:    http://localhost:5173/admin
echo - Backend:  http://localhost:5000/api
echo ========================================
pause
