@echo off
echo Starting Appointment Booking System...
echo.

echo Starting Backend Server on port 5001...
start "Backend Server" cmd /k "cd Backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server on port 3000...
start "Frontend Server" cmd /k "cd Frontend && npm run dev"

echo.
echo Both servers are starting!
echo Backend: http://localhost:5001
echo Frontend: http://localhost:3000
echo.
echo Two new windows have opened for the servers.
echo Close those windows to stop the servers.
pause



