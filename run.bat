@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   CUP THEORY - Starting Dev Servers
echo ============================================
echo.

if not exist "node_modules" (
    echo [INFO] Dependencies not installed. Running setup.bat first...
    call "%~dp0setup.bat"
    if errorlevel 1 exit /b 1
)

if not exist ".env" (
    if exist ".env.example" (
        copy /Y ".env.example" ".env" >nul
    )
)

echo   Customer Portal : http://localhost:5173
echo   Admin Dashboard : http://localhost:5173/admin
echo   Backend API     : http://localhost:3001
echo.
echo   Demo Login      : demo@cuptheory.com / CupTheory123!
echo   Press Ctrl+C to stop both servers.
echo ============================================
echo.

call npm run dev
pause
