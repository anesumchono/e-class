# Background Image Setup

## Current Status
- ✅ Code is ready and looking for: `/library-bg.jpg`
- ⚠️ Image found in public folder: `college-bg.jpg`

## Option 1: Rename Existing Image (Quickest)
If `college-bg.jpg` is the college building image you want to use:

1. Rename the file:
   - From: `public/college-bg.jpg`
   - To: `public/library-bg.jpg`

2. Refresh your browser (`Ctrl + Shift + R`)

## Option 2: Save New Image
If you want to use a different image:

1. Save the college building image (the one with red roof) as: `public/library-bg.jpg`
2. Refresh your browser (`Ctrl + Shift + R`)

## How to Rename File

### Using File Explorer:
1. Open `public` folder in your project
2. Find `college-bg.jpg`
3. Right-click → Rename
4. Change to `library-bg.jpg`

### Using Command:
```bash
move public\college-bg.jpg public\library-bg.jpg
```

## What the Background Does
- Appears on all library-related pages
- Blurred (8px blur)
- Low opacity (15%)
- Fixed position (doesn't scroll)
- Shows the college building subtly behind the content

## Pages with Background
1. Librarian Dashboard
2. Librarian Resources
3. Librarian Categories
4. Student Library
5. Lecturer Library

Once the image is in place as `library-bg.jpg`, refresh your browser and you'll see the blurred college building in the background!
