# Install Composer on Windows

## Option 1: Using Composer Installer (Recommended)

1. **Download Composer Installer**
   - Visit: https://getcomposer.org/Composer-Setup.exe
   - Or go to: https://getcomposer.org/download/

2. **Run the Installer**
   - Double-click `Composer-Setup.exe`
   - Follow the installation wizard
   - It will automatically find your PHP installation
   - Click "Install" and wait for completion

3. **Verify Installation**
   Open a NEW command prompt and run:
   ```bash
   composer --version
   ```

## Option 2: Manual Installation

1. **Download composer.phar**
   ```bash
   php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
   php composer-setup.php
   php -r "unlink('composer-setup.php');"
   ```

2. **Move to global location**
   - Create folder: `C:\composer`
   - Move `composer.phar` to `C:\composer`
   - Add `C:\composer` to your PATH environment variable

3. **Create batch file**
   Create `C:\composer\composer.bat` with:
   ```batch
   @php "%~dp0composer.phar" %*
   ```

## Prerequisites

You need PHP installed first. Check if you have PHP:

```bash
php --version
```

If PHP is not installed:

### Install PHP on Windows

1. **Using XAMPP (Easiest)**
   - Download: https://www.apachefriends.org/download.html
   - Install XAMPP
   - Add to PATH: `C:\xampp\php`

2. **Using PHP for Windows**
   - Download: https://windows.php.net/download/
   - Extract to `C:\php`
   - Add to PATH: `C:\php`

3. **Using Laragon (Recommended for Laravel)**
   - Download: https://laragon.org/download/
   - Install Laragon (includes PHP, MySQL, Composer)
   - Everything is pre-configured!

## After Installing Composer

Once Composer is installed, close and reopen your terminal, then run:

```bash
composer create-project laravel/laravel backend
```

## Alternative: Use Laragon

**Laragon** is the easiest way to get started with Laravel on Windows:

1. Download Laragon: https://laragon.org/download/
2. Install it (includes PHP, MySQL, Composer, Node.js)
3. Right-click Laragon tray icon → Quick app → Laravel
4. Everything is set up automatically!

## Troubleshooting

**"composer not found" after installation**
- Close and reopen your terminal
- Restart your computer
- Check PATH environment variable

**"php not found"**
- Install PHP first (see above)
- Add PHP to your PATH

**SSL/TLS errors**
- Enable `extension=openssl` in `php.ini`
- Download cacert.pem from https://curl.se/ca/cacert.pem
- Add to php.ini: `curl.cainfo = "C:\path\to\cacert.pem"`
