# XAMPP Setup Guide for E-Classroom Backend

## Prerequisites

1. **Download and Install XAMPP**
   - Download from: https://www.apachefriends.org/
   - Install to default location: `C:\xampp`
   - During installation, select:
     - ✅ Apache
     - ✅ MySQL
     - ✅ PHP
     - ✅ phpMyAdmin

## Step 1: Start XAMPP Services

1. Open **XAMPP Control Panel** (as Administrator)
2. Start **Apache** (click Start button)
3. Start **MySQL** (click Start button)
4. Both should show green "Running" status

## Step 2: Move Your Laravel Project to XAMPP

### Option A: Copy to htdocs (Recommended)

```bash
# Copy your entire project to XAMPP's htdocs folder
xcopy /E /I "C:\Users\hp\Desktop\e class" "C:\xampp\htdocs\e-classroom"
```

Or manually:
1. Copy your project folder: `C:\Users\hp\Desktop\e class`
2. Paste into: `C:\xampp\htdocs\`
3. Rename to: `e-classroom` (no spaces)

### Option B: Create Virtual Host (Advanced)

Keep your project in current location and configure Apache virtual host (see end of guide).

## Step 3: Configure Database

### Create Database in phpMyAdmin

1. Open browser: `http://localhost/phpmyadmin`
2. Click **"New"** in left sidebar
3. Database name: `e_classroom_db`
4. Collation: `utf8mb4_unicode_ci`
5. Click **"Create"**

### Update Laravel .env File

Navigate to your project: `C:\xampp\htdocs\e-classroom`

Edit `.env` file:

```env
APP_NAME="E-Classroom"
APP_ENV=local
APP_KEY=base64:YOUR_KEY_HERE
APP_DEBUG=true
APP_URL=http://localhost/e-classroom/public

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=e_classroom_db
DB_USERNAME=root
DB_PASSWORD=

# Leave password empty for XAMPP default
```

## Step 4: Install Composer (if not installed)

1. Download from: https://getcomposer.org/download/
2. Run installer
3. Verify installation:
   ```bash
   composer --version
   ```

## Step 5: Setup Laravel Project

Open **Command Prompt** or **PowerShell** as Administrator:

```bash
# Navigate to project
cd C:\xampp\htdocs\e-classroom

# Install dependencies
composer install

# Generate application key
php artisan key:generate

# Run migrations and seed database
php artisan migrate:fresh --seed

# Create storage link
php artisan storage:link
```

## Step 6: Configure Apache for Laravel

### Edit Apache Config

1. Open: `C:\xampp\apache\conf\httpd.conf`
2. Find line: `DocumentRoot "C:/xampp/htdocs"`
3. Add after it:

```apache
<Directory "C:/xampp/htdocs">
    Options Indexes FollowSymLinks Includes ExecCGI
    AllowOverride All
    Require all granted
</Directory>
```

### Enable mod_rewrite

In same `httpd.conf` file, find and uncomment (remove #):

```apache
LoadModule rewrite_module modules/mod_rewrite.so
```

### Restart Apache

In XAMPP Control Panel, click **"Stop"** then **"Start"** for Apache.

## Step 7: Test Backend

### Access Laravel Application

Open browser and go to:
```
http://localhost/e-classroom/public
```

You should see Laravel welcome page or your API.

### Test API Endpoints

```
http://localhost/e-classroom/public/api/login
http://localhost/e-classroom/public/api/users
http://localhost/e-classroom/public/api/modules
```

## Step 8: Update Frontend API URL

Edit your Next.js `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost/e-classroom/public/api
```

Or edit `lib/api.ts`:

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost/e-classroom/public/api'
```

## Step 9: Configure CORS for Laravel

Edit `config/cors.php`:

```php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:3000', 'http://localhost'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

## Alternative: Use PHP Built-in Server (Easier)

Instead of Apache, you can use PHP's built-in server:

```bash
cd C:\xampp\htdocs\e-classroom
php artisan serve --host=0.0.0.0 --port=8000
```

Then access at: `http://localhost:8000`

Update frontend API URL to: `http://localhost:8000/api`

## Troubleshooting

### Apache won't start
- **Port 80 in use**: Another program is using port 80
- Solution: Stop IIS or change Apache port
  - Edit `C:\xampp\apache\conf\httpd.conf`
  - Change `Listen 80` to `Listen 8080`
  - Access via: `http://localhost:8080/e-classroom/public`

### MySQL won't start
- **Port 3306 in use**: Another MySQL instance running
- Solution: Stop other MySQL services or change port

### 404 Not Found
- Check `.htaccess` exists in `public` folder
- Verify `mod_rewrite` is enabled
- Check Apache config has `AllowOverride All`

### Database Connection Failed
- Verify MySQL is running in XAMPP
- Check database name matches `.env`
- Default XAMPP MySQL password is empty

### Composer not found
- Install Composer globally
- Add to PATH: `C:\ProgramData\ComposerSetup\bin`

## Quick Start Commands

```bash
# Start XAMPP services
# (Use XAMPP Control Panel GUI)

# Navigate to project
cd C:\xampp\htdocs\e-classroom

# Run migrations
php artisan migrate:fresh --seed

# Start Laravel (alternative to Apache)
php artisan serve

# Start Frontend (separate terminal)
cd C:\Users\hp\Desktop\e class
npm run dev
```

## Virtual Host Setup (Optional - Advanced)

If you want to use a custom domain like `e-classroom.local`:

### 1. Edit Apache vhosts config

File: `C:\xampp\apache\conf\extra\httpd-vhosts.conf`

Add:

```apache
<VirtualHost *:80>
    DocumentRoot "C:/Users/hp/Desktop/e class/public"
    ServerName e-classroom.local
    
    <Directory "C:/Users/hp/Desktop/e class/public">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

### 2. Edit Windows hosts file

File: `C:\Windows\System32\drivers\etc\hosts` (open as Administrator)

Add:

```
127.0.0.1    e-classroom.local
```

### 3. Restart Apache

Access at: `http://e-classroom.local`

## Recommended Setup

**For Development:**
```bash
# Use PHP built-in server for Laravel
cd backend-files
php artisan serve

# Use npm for Next.js
npm run dev
```

**For Production/Testing:**
- Use XAMPP Apache
- Configure virtual host
- Use proper domain

## Summary

✅ Install XAMPP
✅ Start Apache & MySQL
✅ Create database in phpMyAdmin
✅ Copy project to htdocs (or configure vhost)
✅ Update .env file
✅ Run composer install
✅ Run migrations and seed
✅ Update frontend API URL
✅ Test login system

---

**Need help? Check the troubleshooting section or ask for assistance!** 🚀
