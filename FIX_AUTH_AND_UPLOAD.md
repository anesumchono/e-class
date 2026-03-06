# Fix Authentication & Upload Issues

## Problems
1. Getting redirected to login when creating modules/classes
2. Library upload showing "Failed to fetch"

## Root Cause
The Next.js development server needs to be restarted to pick up the correct API URL from `.env.local`

## Solution

### Step 1: Stop Next.js Server
In your terminal where Next.js is running, press `Ctrl+C` to stop it

### Step 2: Restart Next.js Server
```bash
npm run dev
```

### Step 3: Clear Browser Cache (Important!)
1. Open browser DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

OR

1. Press `Ctrl+Shift+Delete`
2. Clear "Cached images and files"
3. Clear "Cookies and other site data"
4. Click "Clear data"

### Step 4: Login Again
1. Go to `http://localhost:3000`
2. Login with your credentials
3. Try creating a module or class again

## Why This Happens

The `.env.local` file has the correct API URL:
```
NEXT_PUBLIC_API_URL=http://localhost/e-classroom/api/index.php
```

But Next.js only reads environment variables when the server starts. If you made changes to `.env.local` or if the server was started before the file existed, it won't have the correct API URL.

## Verify It's Working

### Test 1: Check API URL in Browser Console
1. Open browser console (F12)
2. Type: `localStorage.getItem('auth_token')`
3. Should show a token if logged in

### Test 2: Try Creating a Module (HOD)
1. Login as HOD
2. Go to Modules page
3. Click "Create Module"
4. Fill in details
5. Should NOT redirect to login

### Test 3: Try Uploading a File (Librarian)
1. Login as Librarian
2. Go to Resources page
3. Click "Add Resource"
4. Upload a file
5. Should upload successfully

## If Still Not Working

### Check 1: Verify XAMPP is Running
- Apache should be running
- MySQL should be running

### Check 2: Test API Directly
Open in browser: `http://localhost/e-classroom/api/index.php?action=modules`
- Should return JSON data (not an error page)

### Check 3: Test Upload Directly
Open in browser: `http://localhost/e-classroom/test-upload.html`
- Try uploading a file
- Should show success message

### Check 4: Check Browser Console for Errors
1. Open DevTools (F12)
2. Go to Console tab
3. Look for red error messages
4. Share the error message if you see one

## Quick Test Commands

Test if API is accessible:
```bash
curl http://localhost/e-classroom/api/index.php?action=modules
```

Test if upload endpoint exists:
```bash
curl http://localhost/e-classroom/upload-file.php
```

## Files Updated
- ✓ `upload-file.php` - Fixed CORS and error handling
- ✓ `.env.local` - Already has correct API URL
- ✓ All API calls use the correct endpoint

## Important Notes
1. Always restart Next.js server after changing `.env.local`
2. Clear browser cache after restarting server
3. Make sure XAMPP Apache is running
4. The API URL should be: `http://localhost/e-classroom/api/index.php`
