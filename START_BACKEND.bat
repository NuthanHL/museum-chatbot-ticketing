@echo off
echo ========================================
echo   Starting Backend Server
echo ========================================
echo.
cd backend
echo Current directory: %CD%
echo.
echo Installing dependencies (if needed)...
call npm install
echo.
echo Starting server...
echo Backend will run on http://localhost:4000
echo.
echo Press Ctrl+C to stop the server
echo.
call npm run dev
pause





