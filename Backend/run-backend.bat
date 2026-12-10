
@echo off
setlocal
title Ithape Enterprises Backend

cd /d "%~dp0"

echo ==========================================
echo       ITHAPE ENTERPRISES BACKEND
echo ==========================================

REM Load local environment variables
if not exist ".env" (
    echo ERROR: Backend\.env file not found.
    pause
    exit /b 1
)

for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
    if /i "%%A"=="DB_PASSWORD" set "DB_PASSWORD=%%B"
    if /i "%%A"=="JWT_SECRET" set "JWT_SECRET=%%B"
)

if not defined DB_PASSWORD (
    echo ERROR: DB_PASSWORD is missing from .env
    pause
    exit /b 1
)

REM Generate JWT secret once and persist it
if not defined JWT_SECRET (
    echo Generating a secure JWT secret...

    for /f "delims=" %%A in ('powershell -NoProfile -Command "$rng=[Security.Cryptography.RandomNumberGenerator]::Create(); $b=New-Object byte[] 32; $rng.GetBytes($b); [Convert]::ToBase64String($b); $rng.Dispose()"') do (
        set "JWT_SECRET=%%A"
    )

    if not defined JWT_SECRET (
        echo ERROR: Could not generate JWT secret.
        pause
        exit /b 1
    )

    >>".env" echo JWT_SECRET=%JWT_SECRET%
)

echo.
echo Database password: LOADED
echo JWT secret: LOADED

echo.
echo Checking Java...
java -version
if errorlevel 1 (
    echo ERROR: Java is not available.
    pause
    exit /b 1
)

echo.
echo Starting Spring Boot...
call mvnw.cmd spring-boot:run

echo.
echo Backend stopped.
pause
