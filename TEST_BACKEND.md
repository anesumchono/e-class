# Test Backend Setup

## ✅ What's Done

1. ✅ Laravel project created in `C:\laragon\www\backend`
2. ✅ All backend files copied (migrations, controllers, models, routes, seeder)
3. ✅ Laravel Sanctum installed
4. ✅ Database migrated successfully
5. ✅ Database seeded with:
   - 1 Department
   - 6 Programmes
   - 25 Subjects
   - 69 Modules
   - 5 Lecturers
   - 10 Students
   - 1 HOD
   - 1 Librarian

## 🚀 Start the Servers

### Terminal 1 - Laravel Backend

Open a terminal and run:

```bash
cd C:\laragon\www\backend
C:\laragon\bin\php\php-8.3.30-Win32-vs16-x64\php.exe artisan serve
```

Or simply:
```bash
cd C:\laragon\www\backend
php artisan serve
```

Backend will run on: **http://localhost:8000**

### Terminal 2 - Next.js Frontend

Open another terminal in your project folder and run:

```bash
npm run dev
```

Frontend will run on: **http://localhost:3000**

## 🧪 Test the API

Once the Laravel server is running, test these endpoints:

### 1. Check API is working
```
http://localhost:8000/api/users
```
Should return JSON (might need authentication)

### 2. Test Login
Use Postman or curl:

```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d "{\"identifier\":\"STU001\",\"password\":\"password123\"}"
```

Should return user data and token.

### 3. Test Register
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d "{\"student_id\":\"STU011\",\"name\":\"New Student\",\"email\":\"new@student.edu\",\"password\":\"password123\",\"password_confirmation\":\"password123\",\"role\":\"student\"}"
```

## 🔑 Test Credentials

### Students (use Student ID)
- Student ID: `STU001` to `STU010`
- Password: `password123`

### Lecturers (use EC Number)
- EC Number: `LEC001` to `LEC005`
- Password: `password123`

### HOD (use EC Number)
- EC Number: `HOD001`
- Password: `password123`

### Librarian (use EC Number)
- EC Number: `LIB001`
- Password: `password123`

## 📊 Database Info

**Programmes & Modules:**
1. Secondary Science Education - 17 modules
2. Agriculture - 15 modules
3. Biology - 7 modules
4. Chemistry - 8 modules
5. Computer Science - 13 modules
6. Geography - 9 modules

**Total: 69 modules** across all programmes

All modules start as **INACTIVE**. HOD must activate them before lecturers can create classes.

## 🎯 Next Steps

1. Start both servers (Laravel + Next.js)
2. Open http://localhost:3000
3. Try logging in with test credentials
4. Test the HOD dashboard to activate modules
5. Test lecturer dashboard to create classes
6. Test student dashboard to enroll and submit assignments

## 🐛 Troubleshooting

**"Address already in use"**
- Change port: `php artisan serve --port=8001`

**"Database connection failed"**
- Laravel is using SQLite by default (database.sqlite)
- It's already configured and working

**"CORS error"**
- Make sure both servers are running
- Check `backend/config/cors.php` has `http://localhost:3000` in allowed_origins

**"Token mismatch"**
- Clear browser localStorage
- Try logging in again

## ✨ Features Ready to Test

- ✅ Authentication (Student ID / EC Number login)
- ✅ Module activation (HOD)
- ✅ Class creation (Lecturer)
- ✅ Student enrollment
- ✅ Assignment creation & submission
- ✅ Quiz/Test creation & taking
- ✅ Notes upload
- ✅ Grading system
- ✅ 69 real college modules

Everything is ready! Just start the servers and test! 🚀
