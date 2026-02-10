# How to Add Your College Background Image

## Quick Steps:

1. **Save the image** from your message (the Masvingo Teachers College booth photo)
2. **Rename it** to exactly: `college-bg.jpg`
3. **Place it** in the `public` folder:
   ```
   your-project/
   └── public/
       └── college-bg.jpg  <-- Put your actual image here
   ```
4. **Refresh** your browser (Ctrl+F5 or Cmd+Shift+R)

## Important Notes:

- The file MUST be named exactly `college-bg.jpg` (lowercase)
- It should be a real image file (JPG, JPEG, or PNG renamed to .jpg)
- The file should be at least a few KB in size (not just text)
- If the image doesn't load, you'll see a green-to-gold gradient background instead

## What Happens:

✅ Your image will be displayed with an 8px blur effect
✅ A dark overlay (40% opacity) makes text readable
✅ The login card has a frosted glass effect
✅ If the image fails to load, a beautiful gradient appears as fallback

## Current Status:

The code is ready! Just add your actual image file and refresh the page.

## Troubleshooting:

If the image still doesn't show:
1. Make sure the file is a real image (right-click → Properties → should show image dimensions)
2. Try renaming it to `college-bg.png` and update the code to use `.png`
3. Clear your browser cache (Ctrl+Shift+Delete)
4. Restart your Next.js development server

## Fallback:

If no image is found, the page will show a beautiful green-to-gold gradient background that matches your college colors!
