# Library Upload Fix Guide

## What Was Fixed
1. ✓ Added better error handling to upload-file.php
2. ✓ Added detailed error logging
3. ✓ Fixed file type validation (now accepts DOCX properly)
4. ✓ Added console logging to frontend for debugging
5. ✓ Improved error messages

## How to Test

### Option 1: Test Upload Directly
1. Open in browser: `http://localhost/e-classroom/test-upload.html`
2. Select a file (PDF, DOC, DOCX, TXT, or EPUB)
3. Click "Upload File"
4. Should see success message with file path

### Option 2: Test Through Librarian Dashboard
1. Login as Librarian
2. Go to Resources page
3. Click "Add Resource"
4. Fill in:
   - Title: Test Document
   - Author: Test Author
   - Category: Select any (Primary, ECD, or Secondary subject)
   - Upload a file
5. Click "Add Resource"
6. Check browser console (F12) for detailed logs

## Debugging Steps

If upload still fails:

1. **Check Browser Console (F12)**
   - Look for error messages
   - Check what the upload response says

2. **Check XAMPP Apache**
   - Make sure Apache is running
   - Check Apache error logs

3. **Check Upload Configuration**
   - Open: `http://localhost/e-classroom/check-upload-config.php`
   - All checks should be green ✓

4. **Check File Permissions**
   - Uploads directory: `C:\Users\hp\Desktop\e-class\uploads\`
   - Should be writable

## Common Issues & Solutions

### "Failed to fetch"
- **Cause**: XAMPP Apache not running
- **Solution**: Start Apache in XAMPP Control Panel

### "No file uploaded"
- **Cause**: File input not properly set
- **Solution**: Make sure file is selected before clicking submit

### "Invalid file type"
- **Cause**: File type not supported
- **Solution**: Only use PDF, DOC, DOCX, TXT, or EPUB files

### "File too large"
- **Cause**: File exceeds 50MB
- **Solution**: Use a smaller file

## What to Look For in Console

When you upload, you should see:
```
Uploading file: [filename]
Upload response status: 200
Upload response data: {success: true, file_path: "..."}
File uploaded successfully: [filename]
Creating library resource...
```

If there's an error, you'll see:
```
Upload response status: 400 (or 500)
Upload response data: {error: "..."}
Error adding resource: ...
```

## Files Modified
- ✓ `upload-file.php` - Better error handling and logging
- ✓ `app/dashboard/librarian/resources/page.tsx` - Console logging added
- ✓ Created `test-upload.html` - Direct upload test page
- ✓ Created `check-upload-config.php` - Configuration checker

## Next Steps
1. Try uploading through the test page first
2. If that works, try through librarian dashboard
3. Check browser console for any errors
4. Let me know what error message you see if it still fails
