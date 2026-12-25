@echo off
setlocal
cd /d "%~dp0"
set "DART_SUPPRESS_ANALYTICS=true"
set "HOMEAPP=http://localhost:8082/"
curl.exe -fsS --max-time 3 "%HOMEAPP%" 2>nul | findstr /C:"<title>EchoBloom" >nul
if not errorlevel 1 (
  start "" "%HOMEAPP%"
  exit /b 0
)
if exist "..\..\work\dart-sdk\bin\dart.exe" (
  set "PATH=%CD%\..\..\work\dart-sdk\bin;%PATH%"
  set "PUB_CACHE=%CD%\..\..\work\pub"
)
where dart.exe >nul 2>nul
if errorlevel 1 (
  echo Dart is required. See README.md for setup.
  pause
  exit /b 1
)
if not exist ".dart_tool\package_config.json" (
  dart.exe pub get
  if errorlevel 1 goto failed
)
dart.exe tool\setup.dart
if errorlevel 1 goto failed
cd echobloom_server
echo Starting EchoBloom at %HOMEAPP% - please leave this window open.
echo Press Ctrl+C here to shut down the server.
start "" /b powershell.exe -WindowStyle Hidden -NoProfile -Command "for($i=0;$i -lt 100;$i++){try{if((Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 'http://localhost:8082/').Content.Contains('EchoBloom')){Start-Process 'http://localhost:8082/' -WindowStyle Normal; break}}catch{};Start-Sleep -Seconds 2}"
dart.exe run bin\main.dart --apply-migrations
if not errorlevel 1 exit /b 0
:failed
echo Check the message above and see README.md
pause
exit /b 1
