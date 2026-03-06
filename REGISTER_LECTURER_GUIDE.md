# How to Register a Lecturer

## Current Database Status
- **Lecturers**: 0
- **HODs**: 0
- **Librarians**: 1 (william jake)
- **Students**: 1 (DR Priest)

## Steps to Register Dr Phisher as Lecturer

### 1. Go to Staff Registration
Navigate to: `http://localhost:3000/register/staff`

### 2. Fill in the Form

**Required Fields:**
- **National ID Number**: (e.g., 63-123456A63)
- **EC Number**: (e.g., LEC001 or 7890)
- **Full Name**: Dr Phisher
- **Email**: (e.g., phisher@college.edu)
- **Role**: Select "Lecturer"
- **Faculty**: Commerce (IMPORTANT: Must match HOD's faculty)
- **Department**: (e.g., Business Studies)
- **Password**: (minimum 8 characters)
- **Confirm Password**: (same as password)

### 3. Click "Register as Staff Member"

### 4. Expected Result
- You should see "Registration successful! Logging you in..."
- You should be redirected to `/dashboard/lecturer`

## To Verify Registration Worked

After registration, you can check if Dr Phisher is in the database by running:
```bash
php check-recent-users.php
```

## Common Issues

### Issue 1: Registration Fails
**Possible causes:**
- Email already exists
- EC Number already exists
- ID Number already exists
- Password less than 8 characters
- Passwords don't match

### Issue 2: Registration Succeeds but User Not in Database
**Possible causes:**
- Database connection issue
- XAMPP MySQL not running
- API not accessible

### Issue 3: Can't See Lecturer in HOD Dashboard
**Possible causes:**
- No HOD registered yet
- HOD and Lecturer have different faculties
- API endpoint not working

## Next Steps After Registering Lecturer

### 1. Register a HOD
- Go to `/register/staff`
- Role: HOD
- Faculty: **Commerce** (same as Dr Phisher)
- EC Number: HOD001
- Password: (your choice)

### 2. Login as HOD
- Go to main login page
- Use Staff Login panel
- Enter: EC Number + Faculty (Commerce) + Password

### 3. View Lecturers
- Navigate to "Lecturers" page in HOD dashboard
- You should see Dr Phisher listed

## Testing Registration

If you want to test if registration is working, try these steps:

1. Open browser console (F12)
2. Go to `/register/staff`
3. Fill in the form
4. Click Register
5. Check console for any errors
6. Check Network tab for API response

## Need Help?

If registration isn't working:
1. Make sure XAMPP (Apache + MySQL) is running
2. Check that the API is accessible
3. Look for error messages in browser console
4. Check PHP error logs in XAMPP

Would you like me to help you register Dr Phisher now? Please let me know:
- What credentials you want to use
- If you saw any error messages during registration
