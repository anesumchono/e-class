# Librarian Login & Registration Guide

## Current Issue
You're getting a **422 error** because you're trying to register with credentials that already exist in the database.

## Existing Librarian Account

There's already a librarian in the database:
- **EC Number**: `5700`
- **Password**: `librarian`
- **Name**: Dr Zhou
- **Email**: zhou@gmail.com
- **ID Number**: 22-2017966A24

## How to Login (Existing Account)

### On the Login Page (localhost:3000)
1. Go to the **Librarian Login** section (purple panel on the right)
2. Enter:
   - **EC Number**: `5700`
   - **Password**: `librarian`
3. Click "Sign In"
4. You should be redirected to `/dashboard/librarian`

### Test Login (Direct API)
Open `test-librarian-login-form.html` in your browser to test the API directly.

## How to Register a NEW Librarian

If you want to create a new librarian account, use UNIQUE credentials:

### Example New Librarian:
- **EC Number**: `LIB001` (must be unique)
- **ID Number**: `63-999999Z99` (must be unique)
- **Email**: `newlibrarian@college.edu` (must be unique)
- **Name**: `Jane Librarian`
- **Password**: `password123` (minimum 8 characters)

### Registration Steps:
1. Go to `/register/librarian`
2. Fill in the form with NEW credentials (not existing ones)
3. Click "Register as Librarian"
4. You'll be auto-logged in and redirected to the librarian dashboard

## Why You're Getting the Error

The 422 error means one of these is already in use:
- ✗ Email already exists
- ✗ EC Number already exists
- ✗ ID Number already exists

## Database Contents

Current users in database:
1. **Lecturer**: EC 7890, phisher@gmail.com
2. **HOD**: EC 6800, munatsi@gmail.com
3. **Librarian**: EC 5700, zhou@gmail.com

## Testing Files Created

1. `check-librarian.php` - Check what librarians exist
2. `test-librarian-login.php` - Test password verification
3. `test-api-librarian-login.php` - Test API login logic
4. `test-registration-check.php` - Check for duplicate data
5. `test-librarian-login-form.html` - HTML form to test login

## Quick Fix

**Just login with the existing account:**
- EC: `5700`
- Password: `librarian`

No need to register a new one unless you specifically want multiple librarian accounts!
