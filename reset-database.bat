@echo off
echo ========================================
echo Resetting Database with New Structure
echo ========================================
echo.

echo WARNING: This will delete all existing data!
echo.
pause

echo.
echo Running fresh migrations...
php artisan migrate:fresh --seed

if %errorLevel% equ 0 (
    echo.
    echo ========================================
    echo Database reset successfully!
    echo ========================================
    echo.
    echo You can now test registration at:
    echo   Student: http://localhost:3000/register
    echo   Staff:   http://localhost:3000/register/staff
    echo.
) else (
    echo.
    echo ERROR: Migration failed!
    echo Make sure:
    echo 1. You're in the correct directory
    echo 2. MySQL is running in XAMPP
    echo 3. Database exists in phpMyAdmin
    echo.
)

pause
