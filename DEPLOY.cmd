@echo off
setlocal
cd /d "%~dp0"
if exist "..\..\work\pub\bin\serverpod.bat" (
  set "PUB_CACHE=%CD%\..\..\work\pub"
  set "PATH=%CD%\..\..\work\dart-sdk\bin;%CD%\..\..\work\pub\bin;%PATH%"
  set "CI=true"
)
where serverpod >nul 2>nul
if errorlevel 1 (
  echo Please install Serverpod CLI 4.2.0 before launching.
  pause
  exit /b 1
)
echo Complete sign-in in the Serverpod Console when prompted.
echo Choose a project with PostgreSQL enabled. Check the plan before confirming.
call serverpod cloud launch --no-pre-deploy-scripts --dart-version 3.14.5
if errorlevel 1 echo Launch failed. Check the message above.
pause
