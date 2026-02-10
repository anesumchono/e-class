# Setup Backend with XAMPP

## Your Situation

Your project doesn't have a full Laravel installation, so you can't run `php artisan serve`. Instead, we'll use XAMPP's Apache server with a simple PHP API.

## Quick Setup Steps

### Step 1: Copy Project to XAMPP

```powershell
xcopy /E /I "C:\Users\hp\Desktop\e class" "C:\xampp\htdocs\e-classroom"
```

Or manually:
1. Copy your entire project folder
2. Paste into `C:\xampp\htdocs\`
3. Rename to `e-classroom`

### Step 2: Start XAMPP Services

1. Open XAMPP Control Panel
2. Start **Apache**
3. Start **MySQL**
4. Both should show green "Running"

### Step 3: Test the API

Open in browser: `http://localhost/e-classroom/api/index.php`

You should see an error message (that's OK - it means the API is working!)

### Step 4: Update Frontend API URL

The `.env.local` file has been updated to:
```
NEXT_PUBLIC_API_URL=http://localhost/e-classroom/api
```

### Step 5: Restart Frontend

```powershell
# Stop the current npm dev server (Ctrl+C)
# Then restart it
npm run dev
```

### Step 6: Test Registration

1. Go to: `http://localhost:3000/register`
2. Fill in the form
3. Click Register
4. Should work now!

## What We Created

- `api/index.php` - A simple PHP API that handles:
  - Registration
  - Login
  - User management
  - Database operations

## Troubleshooting

### Apache won't start
- Port 80 is in use
- Stop IIS or change Apache port

### "Database connection failed"
- Make sure MySQL is running in XAMPP
- Check database name is `e_classroom_db`
- Check username is `root` with empty password

### "Endpoint not found"
- Make sure you copied the project to `C:\xampp\htdocs\e-classroom`
- Check the URL is correct: `http://localhost/e-classroom/api/`

### CORS errors
- The API already has CORS headers configured
- Make sure frontend is running on `localhost:3000`

## Alternative: Keep Files in Current Location

If you don't want to copy files, you can configure Apache virtual host to point to your current location. But copying to htdocs is simpler!

## Summary

✅ Copy project to `C:\xampp\htdocs\e-classroom`
✅ Start Apache & MySQL in XAMPP
✅ Frontend will connect to `http://localhost/e-classroom/api`
✅ Registration should work!

---

**Ready? Copy the project and restart your frontend!** 🚀
