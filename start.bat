@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  웹 명함 서버를 시작합니다...
echo  브라우저: http://localhost:8080
echo  종료: 이 창에서 Ctrl+C
echo.

start "" "http://localhost:8080"
npx --yes serve -l 8080

pause
