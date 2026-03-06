# Step-by-Step: Register HOD and Lecturer

## Current Database Status
- HODs: 0
- Lecturers: 0
- Students: 1 (DR Priest)
- Librarians: 1 (william jake)

## Goal
Register HOD and Lecturer in Commerce faculty so HOD can see the lecturer.

---

## STEP 1: Register HOD in Commerce Faculty

### 1.1 Open Registration Page
Navigate to: `http://localhost:3000/register/staff`

### 1.2 Fill in the Form
```
National ID Number: [Your ID, e.g., 63-123456A63]
EC Number: [Your EC, e.g., HOD001]
Full Name: [Your Name, e.g., Dr John Doe]
Email: [Your Email, e.g., john.doe@college.edu]
Role: HOD
Faculty: Commerce
Department: [Your Department, e.g., Business Studies]
Password: [Your Password, min 8 characters]
Confirm Password: [Same password]
```

### 1.3 Click "Register as Staff Member"

### 1.4 Expected Result
- ✅ Message: "Registration successful! Logging you in..."
- ✅ Redirected to: `/dashboard/hod`
- ✅ You should see HOD dashboard

### 1.5 Verify Registration
Open terminal and run:
```bash
php check-recent-users.php
```

You should see your HOD account with:
- Role: hod
- Faculty: Commerce

---

## STEP 2: Register Lecturer (Dr Phisher) in Commerce Faculty

### 2.1 Logout or Open Incognito Window
- Click logout button in dashboard, OR
- Open new incognito/private browser window

### 2.2 Open Registration Page
Navigate to: `http://localhost:3000/register/staff`

### 2.3 Fill in the Form
```
National ID Number: [Dr Phisher's ID, e.g., 63-789012B34]
EC Number: [e.g., LEC001 or 7890]
Full Name: Dr Phisher
Email: phisher@college.edu
Role: Lecturer
Faculty: Commerce  ← MUST BE "Commerce" (same as HOD)
Department: [e.g., Business Studies]
Password: [Password, min 8 characters]
Confirm Password: [Same password]
```

### 2.4 Click "Register as Staff Member"

### 2.5 Expected Result
- ✅ Message: "Registration successful! Logging you in..."
- ✅ Redirected to: `/dashboard/lecturer`
- ✅ You should see Lecturer dashboard

### 2.6 Verify Registration
Open terminal and run:
```bash
php check-recent-users.php
```

You should now see:
- Your HOD account (Faculty: Commerce)
- Dr Phisher (Role: lecturer, Faculty: Commerce)

---

## STEP 3: Login as HOD and View Lecturers

### 3.1 Logout from Lecturer Account
Click logout button

### 3.2 Go to Login Page
Navigate to: `http://localhost:3000`

### 3.3 Use Staff Login Panel (Green)
```
EC Number: [Your HOD EC Number]
Faculty: Commerce
Password: [Your HOD Password]
```

### 3.4 Click "Sign In"

### 3.5 Navigate to Lecturers Page
- Click "Lecturers" in the sidebar
- You should see Dr Phisher listed

---

## Troubleshooting

### If Registration Shows Error:
**"Email has already been taken"**
- Use a different email address

**"EC Number has already been taken"**
- Use a different EC number

**"ID Number has already been taken"**
- Use a different ID number

**"Password must be at least 8 characters"**
- Use a longer password

### If Registration Succeeds but User Not in Database:
1. Check if XAMPP MySQL is running
2. Run: `php check-recent-users.php`
3. Check browser console (F12) for errors

### If HOD Can't See Lecturer:
1. Verify both have SAME faculty:
   ```bash
   php check-recent-users.php
   ```
2. Check that faculty spelling is EXACTLY the same
3. Faculty comparison is case-insensitive, so "Commerce" = "commerce"

---

## Quick Verification Commands

**Check all users:**
```bash
php check-recent-users.php
```

**Check only staff:**
```bash
php check-all-staff.php
```

**Test API:**
```bash
php test-correct-api.php
```

---

## Expected Final State

After completing all steps, you should have:

**Database:**
- 1 HOD (You) - Faculty: Commerce
- 1 Lecturer (Dr Phisher) - Faculty: Commerce
- 1 Student (DR Priest)
- 1 Librarian (william jake)

**HOD Dashboard:**
- Can see Dr Phisher in Lecturers page
- Can assign modules to Dr Phisher

**Lecturer Dashboard:**
- Dr Phisher can see assigned modules
- Can manage classes, assignments, tests

---

## Ready to Start?

1. Open `http://localhost:3000/register/staff`
2. Register yourself as HOD in Commerce faculty
3. After successful registration, run: `php check-recent-users.php`
4. Share the output with me so I can verify it worked!
