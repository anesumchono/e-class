# ⚡ Quick Test - 2 Minutes

## 1. Check Servers

### Frontend
Open: **http://localhost:3000**
✅ Should see your app

### Backend
Open: **http://localhost:8000**
✅ Should see Laravel welcome page

## 2. Test Login

Go to: **http://localhost:3000**

Try:
- **Student**: `STU001` / `password123`
- **Lecturer**: `LEC001` / `password123`
- **HOD**: `HOD001` / `password123`

## 3. Test API

Open: **http://localhost:8000/api/users**

Should see JSON response (might need auth)

## 🎯 If Backend Not Running

Open a new terminal:
```bash
cd C:\laragon\www\backend
php artisan serve
```

## 📊 What You Have

- ✅ 69 real college modules
- ✅ 6 programmes
- ✅ 10 students
- ✅ 5 lecturers
- ✅ Complete authentication
- ✅ Module activation system
- ✅ Assignment & quiz system

## 🔥 Quick Test Workflow

1. **Login as HOD** (HOD001)
   - View modules
   - Activate a module

2. **Login as Lecturer** (LEC001)
   - View active modules
   - Create a class

3. **Login as Student** (STU001)
   - Enroll in class
   - View assignments

Done! 🎉
