@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1 || goto missing
where npm.cmd >nul 2>&1 || goto missing
if not exist "node_modules\.bin\next.cmd" (
  if exist package-lock.json (
    call npm.cmd ci || goto failed
  ) else (
    call npm.cmd install || goto failed
  )
)
rem Open the browser only after Next.js reports the actual local URL and is ready.
node scripts/start.mjs
if errorlevel 1 goto failed
exit /b 0

:missing
echo Install Node.js 22 or newer with npm, then run start.bat again.
goto failed

:failed
pause
exit /b 1
