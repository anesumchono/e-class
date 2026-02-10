# Test the Login System

## Step 1: Start the Backend Server

Open a **new terminal** and run:

```bash
cd backend-files
php artisan serve
```

You should see:
```
Laravel development server started: http://127.0.0.1:8000
```

## Step 2: Start the Frontend (if not running)

Open **another terminal** and run:

```bash
npm run dev
```

You should see:
```
- Local: http://localhost:3000
```

## Step 3: Test the Login Page

1. Open your browser to: **http://localhost:3000**

2. You should see:
   - ✅ Green and gold gradient background
   - ✅ College image overlay (30% opacity)
   - ✅ White frosted glass login card
   - ✅ "Masvingo Teachers College" header
   - ✅ Demo accounts section with colored boxes

## Step 4: Test Login with HOD Account

1. **Enter credentials:**
   - Student ID or EC Number: `HOD001`
   - Password: `password123`
   - ✅ Check "Remember my ID" (optional)

2. **Click "Sign In"**

3. **Expected Result:**
   - You should be redirected to: `http://localhost:3000/dashboard/hod`
   - You should see the HOD dashboard with:
     - ✅ Dark green sidebar (gold and green theme)
     - ✅ Dashboard, Lecturers, Subjects, **Modules** menu items
     - ✅ Modules has TWO pulsing dots (gold and green)
     - ✅ Active menu item has yellow/gold background

## Step 5: Test the Modules Page

1. **Click on "Modules"** in the sidebar

2. **Expected Result:**
   - You should see modules grouped by subject
   - Each subject is an expandable accordion
   - Shows "X/Y Assigned" badge
   - Can assign/unassign lecturers to modules

3. **Check browser console** (F12) for any errors or API responses

## Step 6: Test Remember Me Feature

1. **Log out** (click logout button in sidebar)
2. **Return to login page**
3. **Expected Result:**
   - Your ID (HOD001) should be pre-filled
   - "Remember my ID" checkbox should be checked

## Test Other Accounts:

### Lecturer:
- EC Number: `LEC001` or `LEC002`
- Password: `password123`
- Dashboard: `/dashboard/lecturer`

### Student:
- Student ID: `STU001` to `STU010`
- Password: `password123`
- Dashboard: `/dashboard/student`

### Librarian:
- EC Number: `LIB001`
- Password: `password123`
- Dashboard: `/dashboard/librarian`

## Troubleshooting:

### Backend not responding:
```bash
# Check if Laravel is running
php artisan serve

# If database issues:
php artisan migrate:fresh --seed
```

### Frontend issues:
```bash
# Restart Next.js
npm run dev

# Clear cache
rm -rf .next
npm run dev
```

### Login fails:
- Check browser console (F12) for errors
- Check backend terminal for API errors
- Verify database is seeded: `php artisan db:seed`

## What to Look For:

✅ **Login Page:**
- Beautiful green/gold gradient
- College image visible (subtle)
- Smooth animations
- Remember me works

✅ **Sidebar:**
- Dark green background
- Gold/yellow active states
- Modules has pulsing indicators
- Smooth navigation

✅ **Modules Page:**
- Data loads from API
- Subjects are expandable
- Can assign lecturers
- Shows assigned/unassigned status

✅ **Overall:**
- No console errors
- Fast loading
- Responsive design
- Professional appearance

## Success Criteria:

🎯 Can login with HOD001
🎯 Redirects to HOD dashboard
🎯 Sidebar shows gold/green theme
🎯 Modules page loads and displays data
🎯 Can assign lecturers to modules
🎯 Remember me saves credentials
🎯 Background looks professional

---

**Ready to test? Start both servers and open http://localhost:3000!** 🚀
