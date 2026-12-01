@echo off
cd /d "%~dp0"
set PORT=4600
title OPK main - http://localhost:%PORT%  (KEEP THIS WINDOW OPEN)
echo.
echo  OPK site  ^|  folder: %cd%
echo  The site runs ONLY while this window is open.
echo.

where node >nul 2>nul
if errorlevel 1 goto NONODE

if exist "node_modules\next\dist\bin\next" goto CLEAN
echo  Installing packages with npm - 1~2 minutes...
call npm install --no-audit --no-fund
if errorlevel 1 goto FAIL

:CLEAN
rem Stop an old OPK server still holding the port, then clear the build cache (fixes Internal Server Error)
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%PORT% .*LISTENING"') do taskkill /PID %%p /F >nul 2>nul
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":3100 .*LISTENING"') do taskkill /PID %%p /F >nul 2>nul
timeout /t 1 /nobreak >nul
if exist ".next" (
  echo  Clearing old build cache...
  rmdir /s /q ".next"
)

:RUN
rem Build the EN / ZH language copies
node scripts/i18n-gen.cjs
echo  Starting... browser opens automatically: http://localhost:%PORT%
echo.
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -Command "for($i=0;$i -lt 90;$i++){try{Invoke-WebRequest -Uri 'http://localhost:%PORT%' -UseBasicParsing -TimeoutSec 5 | Out-Null; break}catch{if($_.Exception.Response){break}; Start-Sleep -Seconds 2}}; Start-Process 'http://localhost:%PORT%'"
powershell -NoProfile -ExecutionPolicy Bypass -Command "'--- start ' + (Get-Date) | Out-File -Encoding utf8 start-main.log; node node_modules\next\dist\bin\next dev -p %PORT% 2>&1 | Tee-Object -FilePath start-main.log -Append"
echo.
echo  The server stopped.
goto FAIL

:NONODE
echo  Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
pause
exit /b

:FAIL
echo  Please capture this window and send it. (log: start-main.log)
pause
