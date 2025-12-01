# 🛑 How to Stop Both Servers

## Method 1: Double-Click Batch File (Easiest)

Simply **double-click** the file:
```
STOP_ALL.bat
```

This will automatically stop both backend and frontend servers.

---

## Method 2: PowerShell Script

Open PowerShell in the project folder and run:
```powershell
.\STOP_ALL.ps1
```

---

## Method 3: Manual - Using Terminal Windows

If you started servers in separate terminal windows:

### In each terminal window:
1. Click on the terminal window
2. Press `Ctrl + C`
3. Press `Ctrl + C` again if needed
4. Repeat for the other terminal

---

## Method 4: Manual - Using Command Prompt

### Stop Backend (port 4000):
```cmd
netstat -ano | findstr :4000
```
Note the PID number, then:
```cmd
taskkill /F /PID <PID_NUMBER>
```

### Stop Frontend (port 5173):
```cmd
netstat -ano | findstr :5173
```
Note the PID number, then:
```cmd
taskkill /F /PID <PID_NUMBER>
```

---

## Method 5: PowerShell One-Liner

Open PowerShell and run:
```powershell
Get-NetTCPConnection -LocalPort 4000,5173 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
```

---

## Quick Reference

| Method | Ease | Speed |
|--------|------|-------|
| Double-click `STOP_ALL.bat` | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Run `STOP_ALL.ps1` | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Ctrl+C in terminals | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Manual taskkill | ⭐⭐ | ⭐⭐⭐ |
| PowerShell one-liner | ⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## Verify Servers Are Stopped

After stopping, verify by trying to access:
- http://localhost:4000 (should not load)
- http://localhost:5173 (should not load)

Or check ports:
```cmd
netstat -ano | findstr ":4000 :5173"
```
(Should return nothing if servers are stopped)





