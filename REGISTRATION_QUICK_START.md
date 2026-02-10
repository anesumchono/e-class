# Student Registration - Quick Start

## What's New? 🎉

Students can now register themselves with:
- Student Number
- Date of Birth  
- Intake
- Password

If a student tries to login without registering, they'll see:
**"Student not found. Please register first."**

## Quick Setup (3 Steps)

### Step 1: Update Database

```bash
cd "C:\Users\hp\Desktop\e class"
php artisan migrate:fresh --seed
```

This adds the new fields to your database.

### Step 2: Start Servers

**Terminal 1 - Backend:**
```bash
php artisan serve
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Step 3: Test Registration

1. **Open:** `http://localhost:3000`
2. **Click:** "New student? Register here"
3. **Fill form:**
   - Student Number: `STU999`
   - Name: `Test Student`
   - Date of Birth: `2000-01-01`
   - Intake: `2024 Intake`
   - Email: `test@student.com`
   - Password: `password123`
   - Confirm Password: `password123`
4. **Click:** "Register"
5. **Login** with `STU999` / `password123`

## What Happens?

### New Student Registration:
```
Visit /register → Fill form → Submit → Success! → Redirect to login
```

### Unregistered Student Login:
```
Enter STU999 → Click Login → "Student not found. Please register here"
```

### Registered Student Login:
```
Enter STU999 + password → Click Login → Access dashboard ✅
```

## Pages

- **Login:** `http://localhost:3000/`
- **Register:** `http://localhost:3000/register`

## Features

✅ Student self-registration
✅ Required fields: Student Number, DOB, Intake, Password
✅ Email uniqueness validation
✅ Password confirmation
✅ "Student not found" notification
✅ Automatic authentication after registration
✅ Beautiful UI with college branding

## Demo Accounts (Still Work)

- HOD: `HOD001` / `password123`
- Lecturer: `LEC001` / `password123`
- Student: `STU001` / `password123` (if seeded with is_registered=true)

## Need More Info?

Check **STUDENT_REGISTRATION_GUIDE.md** for complete documentation!

---

**That's it! Your registration system is ready!** 🚀
