# 🚀 Start E-Classroom with XAMPP

## What You Need

✅ XAMPP installed (Apache, MySQL, PHP)  
✅ Composer installed  
✅ Node.js installed  

## Quick Start (Choose One Method)

### Method 1: PHP Built-in Server (RECOMMENDED - Easiest!)

This method uses XAMPP's MySQL but PHP's built-in server instead of Apache.

#### Step 1: Start XAMPP MySQL Only

1. Open **XAMPP Control Panel**
2. Click **Start** for **MySQL** only (no need for Apache!)
3. MySQL should show green "Running"

#### Step 2: Create Database

1. Open: `http://localhost/phpmyadmin`
2. Click **"New"**
3. Database name: `e_classroom_db`
4. Click **"Create"**

#### Step 3: Setup Backend

Open **PowerShell** or **Command Prompt**:

```powershell
# Navigate to your project
cd "C:\Users\hp\Desktop\e class"

# Copy environment file (if .env doesn't exist)
if (!(Test-Path .env)) { Copy-Item .env.xampp.example .env }

# Install dependencies (if not done)
composer install

# Generate application key
php artisan key:generate

# Run migrations and seed database
php artisan migrate:fresh --seed

# Start Laravel server
php artisan serve
```

✅ Backend running at: `http://localhost:8000`

#### Step 4: Start Frontend

Open **another terminal**:

```powershell
# Same project folder
cd "C:\Users\hp\Desktop\e class"

# Start Next.js
npm run dev
```

✅ Frontend running at: `http://localhost:3000`

#### Step 5: Test

1. Open browser: `http://localhost:3000`
2. Login:
   - ID: `HOD001`
   - Password: `password123`
3. ✅ Should see HOD dashboard with green/gold theme!

---

### Method 2: Full XAMPP with Apache

Use this if you want to use Apache web server.

#### Step 1: Copy Project to XAMPP

```powershell
# Copy entire project to XAMPP htdocs
xcopy /E /I "C:\Users\hp\Desktop\e class" "C:\xampp\htdocs\e-classroom"
```

#### Step 2: Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Start **Apache**
3. Start **MySQL**

#### Step 3: Create Database

Same as Method 1 - use phpMyAdmin

#### Step 4: Setup Backend

```powershell
# Navigate to XAMPP project
cd C:\xampp\htdocs\e-classroom

# Run setup script
setup-xampp.bat
```

Or manually:

```powershell
composer install
copy .env.xampp.example .env
php artisan key:generate
php artisan migrate:fresh --seed
```

✅ Backend at: `http://localhost/e-classroom/public`

#### Step 5: Update Frontend API URL

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost/e-classroom/public/api
```

#### Step 6: Start Frontend

```powershell
cd "C:\Users\hp\Desktop\e class"
npm run dev
```

---

## 🎯 Recommended: Method 1 (PHP Built-in Server)

**Why?**
- ✅ Simpler setup
- ✅ No Apache configuration needed
- ✅ Faster to start/stop
- ✅ Perfect for development
- ✅ Your `.env.local` already configured for it!

**You only need:**
1. XAMPP MySQL running
2. `php artisan serve` in one terminal
3. `npm run dev` in another terminal

## 📋 Daily Workflow

### Starting the System

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\hp\Desktop\e class"
php artisan serve
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\hp\Desktop\e class"
npm run dev
```

**XAMPP Control Panel:**
- Keep MySQL running (green)
- Apache not needed if using `php artisan serve`

### Stopping the System

1. Press `Ctrl+C` in both terminals
2. Stop MySQL in XAMPP Control Panel (optional)

## 🔍 Verify Everything Works

### Check Backend
Open: `http://localhost:8000/api/users`

Should see JSON response with users.

### Check Frontend
Open: `http://localhost:3000`

Should see login page with:
- Green/gold gradient background
- College image overlay
- White login card

### Check Database
Open: `http://localhost/phpmyadmin`

Should see `e_classroom_db` with tables:
- users
- modules
- subjects
- departments
- etc.

## 🐛 Troubleshooting

### MySQL won't start in XAMPP
```
Error: Port 3306 in use
Solution: Stop other MySQL services
```

### php artisan serve fails
```
Error: Address already in use
Solution: Port 8000 is busy, use: php artisan serve --port=8001
Then update .env.local: NEXT_PUBLIC_API_URL=http://localhost:8001/api
```

### Database connection failed
```
Error: Access denied for user 'root'
Solution: Check .env file:
  DB_USERNAME=root
  DB_PASSWORD=        (leave empty for XAMPP default)
```

### Frontend can't connect to backend
```
Error: Network Error
Solution: 
1. Make sure backend is running (php artisan serve)
2. Check .env.local has correct API URL
3. Check browser console for CORS errors
```

### Migrations fail
```
Error: Database doesn't exist
Solution: Create database in phpMyAdmin first
```

## 📦 What's Included

After setup, you'll have:

✅ **Backend (Laravel)**
- RESTful API at `localhost:8000/api`
- MySQL database with demo data
- Authentication with Sanctum
- All controllers and models

✅ **Frontend (Next.js)**
- Login page with college branding
- Role-based dashboards (HOD, Lecturer, Student, Librarian)
- Green/gold theme
- Modules management
- Remember me feature

✅ **Demo Accounts**
- HOD: HOD001 / password123
- Lecturer: LEC001, LEC002 / password123
- Student: STU001-STU010 / password123
- Librarian: LIB001 / password123

## 🎓 Next Steps

1. ✅ Login as HOD001
2. ✅ Check Modules page
3. ✅ Assign lecturers to modules
4. ✅ Test other user roles
5. ✅ Customize as needed

## 💡 Pro Tips

1. **Keep terminals open** - Don't close them while working
2. **Use XAMPP MySQL only** - No need for Apache with `php artisan serve`
3. **Check console** - Press F12 in browser to see errors
4. **Restart servers** - If something breaks, Ctrl+C and restart
5. **Fresh start** - Run `php artisan migrate:fresh --seed` to reset database

---

## 🚀 Ready to Start?

1. Open XAMPP Control Panel → Start MySQL
2. Terminal 1: `php artisan serve`
3. Terminal 2: `npm run dev`
4. Browser: `http://localhost:3000`
5. Login: HOD001 / password123

**That's it! You're running on XAMPP!** 🎉
