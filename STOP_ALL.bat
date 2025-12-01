@echo off
setlocal enabledelayedexpansion
echo ========================================
echo   Stopping All Servers
echo ========================================
echo.

echo Stopping Backend Server (port 4000)...
set found=0
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :4000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
    if !errorlevel! equ 0 (
        echo [OK] Backend server stopped (PID: %%a)
        set found=1
    )
)
if !found! equ 0 (
    echo [INFO] No backend server found on port 4000
)

echo.
echo Stopping Frontend Server (port 5173)...
set found=0
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>&1
    if !errorlevel! equ 0 (
        echo [OK] Frontend server stopped (PID: %%a)
        set found=1
    )
)
if !found! equ 0 (
    echo [INFO] No frontend server found on port 5173
)

echo.
echo ========================================
echo   All servers stopped!
echo ========================================
echo.
timeout /t 2 >nul

