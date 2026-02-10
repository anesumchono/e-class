# PHP Upgrade Guide for XAMPP

## Current Issue
Your XAMPP has PHP 8.0.30, but Laravel 11+ requires PHP 8.2+

## Solution Options

### Option 1: Update XAMPP (Recommended)

1. **Download Latest XAMPP**
   - Visit: https://www.apachefriends.org/download.html
   - Download XAMPP with PHP 8.2 or 8.3
   - Size: ~150MB

2. **Backup Your Data**
   - Backup databases from `C:\xampp\mysql\data`
   - Export databases using phpMyAdmin

3. **Uninstall Old XAMPP**
   - Stop all XAMPP services
   - Uninstall from Control Panel
   - Or just rename `C:\xampp` to `C:\xampp_old`

4. **Install New XAMPP**
   - Run the installer
   - Install to `C:\xampp`
   - Start Apache and MySQL

5. **Verify PHP Version**
   ```bash
   C:\xampp\php\php.exe --version
   ```
   Should show PHP 8.2 or higher

### Option 2: Use Laragon Instead (Easiest)

Laragon comes with the latest PHP and is easier to manage:

1. **Download Laragon Full**
   - Visit: https://laragon.org/download/
   - Download Laragon Full (~200MB)

2. **Install Laragon**
   - Run installer
   - It includes PHP 8.3, MySQL, Composer, Node.js

3. **Start Laragon**
   - Launch Laragon
   - Click "Start All"

4. **Create Laravel Project**
   - Right-click Laragon tray icon
   - Quick app → Laravel
   - Name: `backend`
   - Done!

### Option 3: Manually Update PHP in XAMPP

1. **Download PHP 8.2+**
   - Visit: https://windows.php.net/download/
   - Download PHP 8.2 or 8.3 (Thread Safe, x64)

2. **Backup Current PHP**
   ```bash
   rename C:\xampp\php C:\xampp\php_old
   ```

3. **Extract New PHP**
   - Extract downloaded PHP to `C:\xampp\php`

4. **Copy Configuration**
   - Copy `C:\xampp\php_old\php.ini` to `C:\xampp\php\php.ini`
   - Or rename `php.ini-development` to `php.ini`

5. **Enable Extensions**
   Edit `C:\xampp\php\php.ini`:
   ```ini
   extension=curl
   extension=fileinfo
   extension=gd
   extension=mbstring
   extension=mysqli
   extension=openssl
   extension=pdo_mysql
   extension=zip
   ```

6. **Restart XAMPP**
   - Stop all services
   - Start Apache and MySQL

7. **Verify**
   ```bash
   C:\xampp\php\php.exe --version
   ```

## After Upgrading PHP

Once you have PHP 8.2+, run:

```bash
# Set PHP in PATH for current session
$env:Path = "C:\xampp\php;" + $env:Path

# Create Laravel project
php composer.phar create-project laravel/laravel backend

# Or if you have Laragon
# Just use: Quick app → Laravel
```

## Quick Test

Check your current PHP version:
```bash
C:\xampp\php\php.exe --version
```

If it shows 8.2 or higher, you're good to go!

## My Recommendation

**Use Laragon!** It's specifically designed for PHP development on Windows:
- ✅ Latest PHP 8.3
- ✅ MySQL 8.0
- ✅ Composer pre-installed
- ✅ Node.js included
- ✅ One-click Laravel creation
- ✅ Auto virtual hosts
- ✅ Easy to update

Download: https://laragon.org/download/

## Need Help?

If you're stuck, let me know which option you'd like to pursue and I'll guide you through it step by step.
