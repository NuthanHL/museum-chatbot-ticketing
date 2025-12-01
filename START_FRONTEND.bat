@echo off
echo ========================================
echo   Starting Frontend Server
echo ========================================
echo.
cd frontend
echo Current directory: %CD%
echo.
echo Installing dependencies (if needed)...
call npm install
echo.
echo Starting server...
echo Frontend will run on http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.
call npm run dev
pause





