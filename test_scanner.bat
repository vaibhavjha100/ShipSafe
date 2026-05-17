@echo off
echo === ShipSafe Scanner Test ===
echo.

REM Check Python
echo 1. Checking Python...
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Python found
    python --version
    set PYTHON_CMD=python
) else (
    python3 --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo [OK] Python3 found
        python3 --version
        set PYTHON_CMD=python3
    ) else (
        echo [ERROR] Python not found!
        exit /b 1
    )
)

REM Check Git
echo.
echo 2. Checking Git...
git --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Git found
    git --version
) else (
    echo [ERROR] Git not found!
    exit /b 1
)

REM Check scanner exists
echo.
echo 3. Checking scanner...
if exist "scanners\pattern_scanner.py" (
    echo [OK] Scanner found: scanners\pattern_scanner.py
) else (
    echo [ERROR] Scanner not found!
    exit /b 1
)

REM Test scanner on demo
echo.
echo 4. Testing scanner on demo directory...
if exist "demo" (
    echo Running: %PYTHON_CMD% scanners\pattern_scanner.py demo\
    %PYTHON_CMD% scanners\pattern_scanner.py demo\
    if %errorlevel% equ 0 (
        echo [OK] Scanner executed successfully
    ) else (
        echo [ERROR] Scanner failed
        exit /b 1
    )
) else (
    echo [WARNING] Demo directory not found, skipping test
)

REM Check Node.js
echo.
echo 5. Checking Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Node.js found
    node --version
) else (
    echo [ERROR] Node.js not found!
    exit /b 1
)

REM Check npm
echo.
echo 6. Checking npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] npm found
    npm --version
) else (
    echo [ERROR] npm not found!
    exit /b 1
)

REM Check web dependencies
echo.
echo 7. Checking web dependencies...
if exist "web\node_modules" (
    echo [OK] Dependencies installed
) else (
    echo [WARNING] Dependencies not installed. Run: cd web ^&^& npm install
)

echo.
echo === All checks passed! ===
echo.
echo To start the app:
echo   cd web
echo   npm run dev
echo.
echo Then visit: http://localhost:3000

@REM Made with Bob
