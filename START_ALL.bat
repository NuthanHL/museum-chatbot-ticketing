@echo off
echo ========================================
echo   Museum Chatbot Ticketing System
echo ========================================
echo.
echo This will start BOTH servers in separate windows
echo.
echo Backend:  http://localhost:4000
echo Frontend: http://localhost:5173
echo.
pause
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend window:  Check for "Server running on http://localhost:4000"
echo Frontend window: Check for "Local: http://localhost:5173/"
echo.
echo Open your browser and go to: http://localhost:5173
echo.
echo Press any key to exit this window (servers will keep running)
pause >nul





