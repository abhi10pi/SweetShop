@echo off
echo Running Sweet Shop Management System Tests
echo ==========================================

echo.
echo 1. Running Backend Tests...
cd backend
call npm test
if %errorlevel% neq 0 (
    echo Backend tests failed!
    pause
    exit /b 1
)

echo.
echo 2. Running Backend Test Coverage...
call npm run test:coverage

echo.
echo 3. Building Backend...
call npm run build
if %errorlevel% neq 0 (
    echo Backend build failed!
    pause
    exit /b 1
)

echo.
echo 4. Building Frontend...
cd ..\frontend
call npm run build
if %errorlevel% neq 0 (
    echo Frontend build failed!
    pause
    exit /b 1
)

echo.
echo ==========================================
echo All tests passed and builds successful!
echo ==========================================
pause