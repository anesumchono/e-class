# Final Steps to Fix Classes Not Showing

## The Problem
Apache is caching the old version of the API file. The code is fixed but Apache needs to reload it.

## Solution: Restart Apache

### Step 1: Open XAMPP Control Panel

### Step 2: Restart Apache
1. Click "Stop" next to Apache
2. Wait 3-5 seconds until it fully stops
3. Click "Start" next to Apache
4. Wait until it shows "Running"

### Step 3: Test in Browser
1. Go to your student dashboard
2. Click on "My Classes"
3. You should now see your 2 enrolled classes:
   - PLATE TECTONICS (GEO1000)
   - Continental Plates (CS101-M1)

### Step 4: Test Lecturer Dashboard
1. Login as lecturer (Mr Ndarupei, EC: 7895)
2. Go to "My Classes"
3. Should see the same 2 classes with student counts

## Why This Happens
PHP has an opcode cache (OPcache) that stores compiled PHP files in memory for better performance. When you edit a PHP file, Apache doesn't always detect the change immediately.

## Alternative: Clear OPcache
If restarting Apache doesn't work, add this to the top of `api/index.php`:
```php
<?php
if (function_exists('opcache_reset')) {
    opcache_reset();
}
```

But restarting Apache is simpler and more reliable.

## Verify It's Working
Test the API directly in browser:
```
http://localhost/e-classroom/api/index.php?action=classes&student_id=7
```

Should return JSON with 2 classes, NOT an error about `subject_id`.
