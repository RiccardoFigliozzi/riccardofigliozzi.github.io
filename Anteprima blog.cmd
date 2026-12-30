@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Per avviare l'anteprima serve Node.js installato sul computer.
  pause
  exit /b 1
)
node "%~dp0scripts\preview-blog.cjs"
if errorlevel 1 pause
