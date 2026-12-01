@echo off
chcp 65001 >nul
cd /d "%~dp0"
title OPK 사이트 실행

where node >nul 2>nul
if errorlevel 1 (
  echo [1/3] Node.js가 없어 설치합니다. 설치 창이 뜨면 허용해 주세요.
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  echo.
  echo Node.js 설치가 끝났습니다. 이 창을 닫고 start-opk.bat 을 한 번 더 실행해 주세요.
  pause
  exit /b
)

if not exist node_modules (
  echo [2/3] 처음 실행이라 필요한 패키지를 설치합니다. 1~3분 걸립니다...
  call npm install
)

echo [3/3] 사이트를 켭니다. 잠시 후 브라우저가 열립니다. 끄려면 이 창을 닫으세요.
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000"
call npm run dev
pause
