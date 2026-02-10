# Update Database for Staff Registration

## The Problem

The database needs to be updated with new fields for staff registration:
- `id_number` (National ID)
- `faculty` (Faculty name)

## Quick Fix

Since your Laravel files are in `backend-files` folder (not a full Laravel installation), you need to manually update the database.

### Option 1: Manual SQL Update (Easiest)

1. **Open phpMyAdmin**: `http://localhost/phpmyadmin`

2. **Select your database**: `e_classroom_db`

3. **Click "SQL" tab**

4. **Run this SQL:**

```sql
-- Add new columns
ALTER TABLE `users` 
ADD COLUMN `id_number` VARCHAR(255) NULL UNIQUE AFTER `student_id`,
ADD COLUMN `faculty` VARCHAR(255) NULL AFTER `ec_number`;

-- Drop unique constraint from ec_number
ALTER TABLE `users` DROP INDEX `users_ec_number_unique`;

-- Add composite unique constraint
ALTER TABLE `users` ADD UNIQUE `ec_faculty_unique` (`ec_number`, `faculty`);
```

5. **Click "Go"**

6. **Refresh your registration page and try again!**

### Option 2: Recreate Database (If you don't mind losing data)

1. **Open phpMyAdmin**: `http://localhost/phpmyadmin`

2. **Select database**: `e_classroom_db`

3. **Click "Operations" tab**

4. **Scroll down and click "Drop the database"**

5. **Create new database**: Click "New" → Name: `e_classroom_db` → Create

6. **You'll need to manually create the tables** (see below)

### Option 3: Use Full Laravel Installation

If you want to use Laravel migrations properly, you need to:

1. Install Laravel in a separate folder
2. Copy your backend files there
3. Run `php artisan migrate`

But for now, **Option 1 (Manual SQL)** is the fastest!

## After Updating Database

1. **Refresh your browser**
2. **Try registration again**
3. **Should work now!**

## Verify It Worked

In phpMyAdmin, check the `users` table structure. You should see:
- ✅ `id_number` column
- ✅ `faculty` column
- ✅ `ec_faculty_unique` index

## Still Having Issues?

Check browser console (F12) for the exact error message and let me know!

---

**Quick SQL Command (Copy-Paste Ready):**

```sql
ALTER TABLE `users` ADD COLUMN `id_number` VARCHAR(255) NULL UNIQUE AFTER `student_id`, ADD COLUMN `faculty` VARCHAR(255) NULL AFTER `ec_number`;
ALTER TABLE `users` DROP INDEX `users_ec_number_unique`;
ALTER TABLE `users` ADD UNIQUE `ec_faculty_unique` (`ec_number`, `faculty`);
```
