# PowerShell script to stop all servers
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "   Stopping All Servers" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Stop Backend (port 4000)
Write-Host "Stopping Backend Server (port 4000)..." -ForegroundColor Yellow
$backendProcs = Get-NetTCPConnection -LocalPort 4000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($backendProcs) {
    foreach ($procId in $backendProcs) {
        Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        Write-Host "✅ Backend server stopped (PID: $procId)" -ForegroundColor Green
    }
} else {
    Write-Host "ℹ️  No backend process found on port 4000" -ForegroundColor Gray
}

# Stop Frontend (port 5173)
Write-Host "`nStopping Frontend Server (port 5173)..." -ForegroundColor Yellow
$frontendProcs = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($frontendProcs) {
    foreach ($procId in $frontendProcs) {
        Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        Write-Host "✅ Frontend server stopped (PID: $procId)" -ForegroundColor Green
    }
} else {
    Write-Host "ℹ️  No frontend process found on port 5173" -ForegroundColor Gray
}

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "   All servers stopped!" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Green





