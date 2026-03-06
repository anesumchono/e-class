# Restart Apache to Clear Cache

The API file has been updated but Apache might be caching the old version.

## Steps:

1. Open XAMPP Control Panel
2. Click "Stop" next to Apache
3. Wait 2-3 seconds
4. Click "Start" next to Apache
5. Refresh your browser pages

## Then Test:

1. Go to lecturer dashboard → Classes
2. Should see your classes now
3. Go to student dashboard → Classes  
4. Should see enrolled classes

## If Still Not Working:

Test the API directly in browser:
```
http://localhost/e-classroom/api/index.php?action=classes&lecturer_id=8
```

Should return JSON with classes data, not an error.
