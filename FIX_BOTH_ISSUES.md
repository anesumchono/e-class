# Fix for Student Portal & HOD Lecturers Issues

## Current Status
✅ API Working: `http://localhost/e-classroom/api/index.php`
✅ Database Connected
✅ 2 Users: william jake (Librarian), DR Priest (Student)
❌ No HODs registered
❌ No Lecturers registered

## Issue 1: Student Portal Not Working

### What to Check:
1. Can the student login? (Should work with N0231921T / student123)
2. What error appears on the student dashboard?
3. Are there errors in browser console (F12)?

### Common Student Portal Issues:

**If you see "Request failed with status code 404":**
- Missing API endpoints for classes, assignments, or tests
- Solution: These features need classes to be set up first

**If dashboard is blank:**
- No classes enrolled yet
- Solution: Normal - student needs to be enrolled in classes

**If you see other errors:**
- Tell me the exact error message

## Issue 2: HOD Can't See Lecturers

### Root Cause:
**NO LECTURERS IN DATABASE**

The database currently has:
- 0 Lecturers
- 0 HODs

You mentioned Dr Phisher is registered, but the database shows otherwise.

### Solution: Register Staff Properly

#### Step 1: Register HOD (You)
1. Open: `http://localhost:3000/register/staff`
2. Fill in:
   ```
   National ID: [Your ID]
   EC Number: [Your EC Number, e.g., HOD001]
   Full Name: [Your Name]
   Email: [Your Email]
   Role: HOD
   Faculty: Commerce
   Department: [Your Department]
   Password: [Your Password, min 8 chars]
   Confirm Password: [Same password]
   ```
3. Click "Register as Staff Member"
4. You should be logged in automatically

#### Step 2: Verify HOD Registration
Run in terminal:
```bash
php check-recent-users.php
```

You should see your HOD account listed.

#### Step 3: Register Dr Phisher as Lecturer
1. Logout (or open incognito window)
2. Go to: `http://localhost:3000/register/staff`
3. Fill in:
   ```
   National ID: [Dr Phisher's ID]
   EC Number: [e.g., LEC001 or 7890]
   Full Name: Dr Phisher
   Email: phisher@college.edu
   Role: Lecturer
   Faculty: Commerce  ← MUST BE SAME AS HOD
   Department: [Department]
   Password: [Password, min 8 chars]
   Confirm Password: [Same password]
   ```
4. Click "Register as Staff Member"

#### Step 4: Verify Lecturer Registration
Run in terminal:
```bash
php check-recent-users.php
```

You should now see:
- Your HOD account
- Dr Phisher (Lecturer)
- Both with Faculty: Commerce

#### Step 5: Login as HOD and View Lecturers
1. Go to: `http://localhost:3000`
2. Use Staff Login panel (green)
3. Enter:
   - EC Number: [Your HOD EC Number]
   - Faculty: Commerce
   - Password: [Your HOD Password]
4. Click "Sign In"
5. Navigate to "Lecturers" page
6. You should see Dr Phisher listed

## Why Lecturers Might Not Appear

### Reason 1: Different Faculty
- HOD Faculty: Commerce
- Lecturer Faculty: Science
- Result: Lecturer won't appear (HODs only see their faculty)

### Reason 2: Not Registered
- Lecturer registration failed
- Check database with: `php check-recent-users.php`

### Reason 3: API Not Working
- Frontend can't fetch data
- Check browser console (F12) for errors

## Testing Checklist

- [ ] HOD registered successfully
- [ ] Lecturer registered successfully
- [ ] Both have SAME faculty
- [ ] Can login as HOD
- [ ] Can see lecturer on HOD dashboard
- [ ] Student can login
- [ ] Student dashboard loads (even if empty)

## Quick Commands

Check database:
```bash
php check-recent-users.php
```

Check API:
```bash
php test-correct-api.php
```

Check all staff:
```bash
php check-all-staff.php
```

## Need More Help?

Tell me:
1. **Student portal**: What exact error do you see?
2. **HOD lecturers**: Did you register HOD and Lecturer with same faculty?
3. **Registration**: Do you see "Registration successful" message?

I can help debug further once I know the specific errors you're seeing!
