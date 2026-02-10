@echo off
echo ========================================
echo E-Classroom XAMPP Setup Script
echo ========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: Please run this script as Administrator!
    echo Right-click and select "Run as administrator"
    pause
    exit /b 1
)

echo Step 1: Checking XAMPP installation...
if not exist "C:\xampp\php\php.exe" (
    echo ERROR: XAMPP not found at C:\xampp
    echo Please install XAMPP first from https://www.apachefriends.org/
    pause
    exit /b 1
)
echo ✓ XAMPP found

echo.
echo Step 2: Checking if MySQL is running...
netstat -ano | findstr :3306 >nul
if %errorLevel% neq 0 (
    echo WARNING: MySQL doesn't appear to be running
    echo Please start MySQL in XAMPP Control Panel
    pause
)

echo.
echo Step 3: Installing Composer dependencies...
if exist "composer.json" (
    call composer install
    if %errorLevel% neq 0 (
        echo ERROR: Composer install failed
        pause
        exit /b 1
    )
    echo ✓ Dependencies installed
) else (
    echo WARNING: composer.json not found in current directory
)

echo.
echo Step 4: Setting up environment file...
if not exist ".env" (
    if exist ".env.example" (
        copy ".env.example" ".env"
        echo ✓ Created .env file
    ) else (
        echo WARNING: .env.example not found
    )
) else (
    echo ✓ .env file already exists
)

echo.
echo Step 5: Generating application key...
php artisan key:generate
if %errorLevel% neq 0 (
    echo ERROR: Failed to generate key
    pause
    exit /b 1
)
echo ✓ Application key generated

echo.
echo Step 6: Running database migrations...
echo This will create all tables and seed demo data
echo.
choice /C YN /M "Do you want to run migrations and seed data"
if %errorLevel% equ 1 (
    php artisan migrate:fresh --seed
    if %errorLevel% neq 0 (
        echo ERROR: Migration failed
        echo Make sure MySQL is running and database is created
        pause
        exit /b 1
    )
    echo ✓ Database migrated and seeded
) else (
    echo Skipped migrations
)

echo.
echo Step 7: Creating storage link...
php artisan storage:link
echo ✓ Storage link created

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure Apache and MySQL are running in XAMPP Control Panel
echo 2. Access your application at: http://localhost/e-classroom/public
echo    OR run: php artisan serve
echo 3. Start frontend: npm run dev
echo.
echo Login credentials:
echo   HOD: HOD001 / password123
echo   Lecturer: LEC001 / password123
echo   Student: STU001 / password123
echo   Librarian: LIB001 / password123
echo.
pause
