@echo off
cd /d "%~dp0"
title OPK 사이트 실행
echo.
echo  OPK 코리아 사이트를 켭니다.  폴더: %cd%
echo.

where node >nul 2>nul
if errorlevel 1 goto NONODE

for /f "delims=" %%v in ('node -v') do echo  Node.js %%v

if not exist "node_modules\next\package.json" goto INSTALL
if not exist "node_modules\@next\swc-win32-x64-msvc" goto INSTALL
goto PORT

:INSTALL
echo  필요한 패키지를 설치합니다. 1~3분 걸립니다...
call npm install
if errorlevel 1 goto FAIL

:PORT
rem 예전에 켜 둔 사이트가 있으면 끄고, 캐시를 지운 뒤 새로 켭니다.
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":3000 .*LISTENING"') do (
  echo  이전에 켜져 있던 사이트를 종료합니다...
  taskkill /PID %%p /F >nul 2>nul
)
timeout /t 2 /nobreak >nul
if exist ".next" (
  echo  이전 캐시를 정리합니다...
  rmdir /s /q ".next"
)

:RUN
echo  사이트를 준비하는 중입니다. 준비가 끝나면 브라우저가 자동으로 열립니다. (처음엔 30초쯤)
echo  끄려면 이 창을 닫으세요.
echo.
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -Command "for($i=0;$i -lt 90;$i++){try{$r=Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 5; break}catch{if($_.Exception.Response){break}; Start-Sleep -Seconds 2}}; Start-Process 'http://localhost:3000'"
call npm run dev
goto FAIL

:NONODE
echo  Node.js 가 설치되어 있지 않습니다. 설치를 시작합니다. 창이 뜨면 허용해 주세요.
winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
echo.
echo  설치가 끝나면 이 창을 닫고 start-opk.bat 을 다시 실행하세요.
echo  winget 이 없다는 메시지가 나오면 https://nodejs.org 에서 LTS 버전을 설치하세요.
pause
exit /b

:FAIL
echo.
echo  사이트가 멈췄습니다. 이 창 내용을 캡처해서 보내 주세요.
pause
