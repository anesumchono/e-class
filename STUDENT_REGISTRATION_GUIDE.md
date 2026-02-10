# Student Registration System Guide

## Overview

The system now includes a complete student registration flow with the following features:

✅ Student self-registration with required fields
✅ Automatic validation and authentication
✅ "Student not found" notification for unregistered students
✅ Secure password storage
✅ Email uniqueness validation

## Student Registration Fields

When students register, they must provide:

1. **Student Number** (e.g., STU001, STU002)
2. **Full Name**
3. **Date of Birth**
4. **Intake** (e.g., "2024 Intake", "January 2024")
5. **Email Address** (must be unique)
6. **Department** (dropdown selection)
7. **Password** (minimum 8 characters)
8. **Confirm Password**

## Database Changes

### New Fields Added to `users` Table:

```sql
date_of_birth      DATE          NULL
intake             VARCHAR(255)  NULL
is_registered      BOOLEAN       DEFAULT FALSE
```

## How It Works

### 1. Student Registration Flow

```
Student visits /register
    ↓
Fills registration form
    ↓
Submits form
    ↓
Backend validates data
    ↓
Creates user with is_registered = true
    ↓
Redirects to login page
    ↓
Student can now login
```

### 2. Login Flow with Validation

```
Student enters Student Number + Password
    ↓
Backend checks if student exists
    ↓
If NOT found → "Student not found. Please register first."
    ↓
If found but is_registered = false → "Please complete registration"
    ↓
If found and registered → Check password
    ↓
If password correct → Login successful
    ↓
If password wrong → "Incorrect password"
```

## API Endpoints

### 1. Register Student

**POST** `/api/register`

**Request Body:**
```json
{
  "student_id": "STU001",
  "name": "John Doe",
  "email": "john@example.com",
  "date_of_birth": "2000-01-15",
  "intake": "2024 Intake",
  "password": "password123",
  "password_confirmation": "password123",
  "role": "student",
  "department": "Computer Science"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": 1,
    "student_id": "STU001",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "is_registered": true
  },
  "token": "1|abc123...",
  "message": "Registration successful"
}
```

**Response (Error):**
```json
{
  "message": "The email has already been taken.",
  "errors": {
    "email": ["The email has already been taken."]
  }
}
```

### 2. Login

**POST** `/api/login`

**Request Body:**
```json
{
  "identifier": "STU001",
  "password": "password123"
}
```

**Response (Student Not Found):**
```json
{
  "message": "Student not found. Please register first.",
  "error_type": "student_not_found"
}
```

**Response (Registration Incomplete):**
```json
{
  "message": "Please complete your registration first.",
  "error_type": "registration_incomplete",
  "user_id": 1
}
```

**Response (Success):**
```json
{
  "user": {
    "id": 1,
    "student_id": "STU001",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  },
  "token": "1|abc123..."
}
```

### 3. Check Student Exists

**POST** `/api/check-student`

**Request Body:**
```json
{
  "student_id": "STU001"
}
```

**Response:**
```json
{
  "exists": true,
  "registered": true,
  "message": "Student found and registered."
}
```

## Frontend Pages

### 1. Login Page (`/`)

- Shows login form for all users
- Link to registration: "New student? Register here"
- Displays error messages:
  - "Student not found. Please register here" (clickable link)
  - "Registration incomplete. Please complete your registration"
  - "Incorrect password"

### 2. Registration Page (`/register`)

- Student-only registration form
- All required fields with validation
- Password strength requirement (min 8 chars)
- Password confirmation matching
- Success message with auto-redirect to login
- Link back to login: "Already have an account? Login here"

## Setup Instructions

### 1. Run Database Migration

```bash
# Navigate to your project
cd "C:\Users\hp\Desktop\e class"

# Run fresh migration with seed
php artisan migrate:fresh --seed
```

This will:
- Create the updated `users` table with new fields
- Seed demo data (HOD, Lecturers, Students, Librarian)

### 2. Start Backend

```bash
php artisan serve
```

Backend runs at: `http://localhost:8000`

### 3. Start Frontend

```bash
npm run dev
```

Frontend runs at: `http://localhost:3000`

### 4. Test Registration

1. Open: `http://localhost:3000/register`
2. Fill in the form:
   - Student Number: `STU999`
   - Name: `Test Student`
   - Date of Birth: `2000-01-01`
   - Intake: `2024 Intake`
   - Email: `test@student.com`
   - Department: `Computer Science`
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Register"
4. Should redirect to login page
5. Login with `STU999` / `password123`

## Validation Rules

### Student Number
- Required
- Must be unique
- Format: Any string (e.g., STU001, 2024001)

### Name
- Required
- String

### Email
- Required
- Must be valid email format
- Must be unique in database

### Date of Birth
- Required for students
- Must be valid date

### Intake
- Required for students
- String (e.g., "2024 Intake", "January 2024")

### Password
- Required
- Minimum 8 characters
- Must match confirmation

## Error Messages

### Registration Errors

| Error | Message |
|-------|---------|
| Email exists | "The email has already been taken." |
| Student ID exists | "The student id has already been taken." |
| Password too short | "Password must be at least 8 characters" |
| Passwords don't match | "Passwords do not match" |
| Missing required field | "The [field] field is required." |

### Login Errors

| Error | Message | Action |
|-------|---------|--------|
| Student not found | "Student not found. Please register first." | Link to /register |
| Registration incomplete | "Please complete your registration first." | Link to /register |
| Wrong password | "The provided password is incorrect." | Try again |
| User not found | "User not found." | Check credentials |

## Security Features

✅ **Password Hashing**: All passwords are hashed using bcrypt
✅ **Email Validation**: Ensures valid email format
✅ **Unique Constraints**: Prevents duplicate student IDs and emails
✅ **Token Authentication**: Uses Laravel Sanctum for API security
✅ **CSRF Protection**: Built-in Laravel CSRF protection
✅ **Input Validation**: Server-side validation for all fields

## Testing Scenarios

### Scenario 1: New Student Registration

1. Visit `/register`
2. Fill all fields correctly
3. Submit form
4. Should see success message
5. Redirect to login
6. Login with new credentials
7. Should access student dashboard

### Scenario 2: Duplicate Email

1. Try to register with existing email
2. Should see error: "The email has already been taken."
3. Form should not submit

### Scenario 3: Unregistered Student Login

1. Try to login with non-existent student number
2. Should see: "Student not found. Please register here"
3. Click link to go to registration

### Scenario 4: Password Mismatch

1. Enter different passwords in password fields
2. Should see: "Passwords do not match"
3. Form should not submit

## Database Seeding

The seeder creates demo students with `is_registered = false` by default.

To create registered students in seeder, update `DatabaseSeeder.php`:

```php
$students[] = User::create([
    'student_id' => 'STU' . str_pad($i, 3, '0', STR_PAD_LEFT),
    'name' => 'Student ' . $i,
    'email' => 'student' . $i . '@student.edu',
    'password' => Hash::make('password123'),
    'role' => 'student',
    'department' => 'Secondary Science Education',
    'date_of_birth' => '2000-01-01',
    'intake' => '2024 Intake',
    'is_registered' => true, // Set to true for demo accounts
]);
```

## Customization

### Change Password Requirements

Edit `AuthController.php`:

```php
'password' => 'required|string|min:10|confirmed', // Change min length
```

### Add More Departments

Edit `app/register/page.tsx`:

```tsx
<option value="New Department">New Department</option>
```

### Change Intake Format

The intake field accepts any string. You can:
- Use dropdown instead of text input
- Add validation for specific format
- Make it a date picker

## Troubleshooting

### Migration Fails

```bash
# Drop all tables and recreate
php artisan migrate:fresh

# Then seed data
php artisan db:seed
```

### Registration Form Not Showing

- Check if frontend is running: `npm run dev`
- Check browser console for errors (F12)
- Verify route exists: `http://localhost:3000/register`

### "Student not found" Not Working

- Check backend is running: `php artisan serve`
- Check API URL in `.env.local`
- Check browser network tab for API response

### Email Already Taken Error

- Email must be unique
- Check database for existing email
- Use different email address

## Summary

✅ Students can self-register with required information
✅ System validates all inputs
✅ Unregistered students see "Student not found" message
✅ Registered students can login normally
✅ Secure password storage and authentication
✅ Beautiful UI matching college branding

---

**Ready to test? Run migrations and start both servers!** 🚀
