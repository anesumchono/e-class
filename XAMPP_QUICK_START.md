# XAMPP Quick Start Guide

## 🚀 Fast Setup (5 Minutes)

### 1. Install XAMPP
- Download: https://www.apachefriends.org/
- Install to: `C:\xampp`
- Select: Apache, MySQL, PHP, phpMyAdmin

### 2. Start Services
1. Open **XAMPP Control Panel** (as Administrator)
2. Click **Start** for Apache
3. Click **Start** for MySQL
4. Both should show green "Running"

### 3. Create Database
1. Open browser: `http://localhost/phpmyadmin`
2. Click **"New"** (left sidebar)
3. Database name: `e_classroom_db`
4. Click **"Create"**

### 4. Setup Backend

**Option A: Use PHP Built-in Server (Easiest)**

```bash
# Open terminal in your project folder
cd "C:\Users\hp\Desktop\e class"

# Copy environment file
copy .env.xampp.example .env

# Install dependencies (if not done)
composer install

# Generate key
php artisan key:generate

# Run migrations
php artisan migrate:fresh --seed

# Start server
php artisan serve
```

Backend will run at: `http://localhost:8000`

**Option B: Use XAMPP Apache**

```bash
# Copy project to XAMPP
xcopy /E /I "C:\Users\hp\Desktop\e class" "C:\xampp\htdocs\e-classroom"

# Navigate to project
cd C:\xampp\htdocs\e-classroom

# Run setup script
setup-xampp.bat
```

Backend will run at: `http://localhost/e-classroom/public`

### 5. Update Frontend API URL

Edit `.env.local` in your project root:

**For PHP Built-in Server:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**For XAMPP Apache:**
```env
NEXT_PUBLIC_API_URL=http://localhost/e-classroom/public/api
```

### 6. Start Frontend

```bash
npm run dev
```

Frontend will run at: `http://localhost:3000`

### 7. Test Login

1. Open: `http://localhost:3000`
2. Login with:
   - ID: `HOD001`
   - Password: `password123`
3. Should redirect to HOD dashboard

## ✅ Verification Checklist

- [ ] XAMPP Apache is running (green in control panel)
- [ ] XAMPP MySQL is running (green in control panel)
- [ ] Database `e_classroom_db` exists in phpMyAdmin
- [ ] Backend responds: `http://localhost:8000/api/users` (or your URL)
- [ ] Frontend loads: `http://localhost:3000`
- [ ] Can login with HOD001
- [ ] Sidebar shows green/gold theme
- [ ] Modules page loads data

## 🔧 Troubleshooting

### Apache won't start
```
Error: Port 80 already in use
Solution: Stop IIS or change Apache port to 8080
```

### MySQL won't start
```
Error: Port 3306 already in use
Solution: Stop other MySQL services
```

### Database connection failed
```
Error: SQLSTATE[HY000] [1045] Access denied
Solution: Check .env file - password should be empty for XAMPP
```

### CORS errors in browser
```
Error: Access-Control-Allow-Origin
Solution: Backend must be running and CORS configured
```

## 📝 Recommended Setup

**For Development (Easiest):**

Terminal 1 - Backend:
```bash
cd "C:\Users\hp\Desktop\e class"
php artisan serve
```

Terminal 2 - Frontend:
```bash
cd "C:\Users\hp\Desktop\e class"
npm run dev
```

This way you don't need to configure Apache!

## 🎯 Summary

1. ✅ Install XAMPP
2. ✅ Start Apache & MySQL
3. ✅ Create database in phpMyAdmin
4. ✅ Run `php artisan serve` (easiest)
5. ✅ Update `.env.local` with API URL
6. ✅ Run `npm run dev`
7. ✅ Login at `localhost:3000`

**Total time: ~5 minutes** 🚀

---

Need help? Check XAMPP_SETUP_GUIDE.md for detailed instructions!
