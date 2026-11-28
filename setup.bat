@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   CUP THEORY - First-Time Setup
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js 20+ from https://nodejs.org/
    pause
    exit /b 1
)

if not exist ".env" (
    if exist ".env.example" (
        echo [1/4] Creating .env from .env.example...
        copy /Y ".env.example" ".env" >nul
    )
) else (
    echo [1/4] .env already exists, keeping existing configuration.
)

echo [2/4] Installing root, client, and server dependencies...
call npm install
if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo [3/4] Generating Prisma Client and applying SQLite migrations...
call npx prisma generate
if errorlevel 1 (
    echo [ERROR] Prisma generate failed.
    pause
    exit /b 1
)

call npx prisma migrate deploy
if errorlevel 1 (
    echo [ERROR] Prisma migrate failed.
    pause
    exit /b 1
)

echo [4/4] Seeding demo database...
call npm run db:seed
if errorlevel 1 (
    echo [ERROR] Database seed failed.
    pause
    exit /b 1
)

echo.
echo ============================================
echo   Setup Complete!
echo   Double-click run.bat to start Cup Theory.
echo ============================================
echo.
pause
