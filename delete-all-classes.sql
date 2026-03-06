-- EMERGENCY FIX: Delete all classes and start fresh
-- This will remove all existing classes and their enrollments
-- Run this in phpMyAdmin SQL tab

-- Step 1: Delete all class enrollments first (foreign key constraint)
DELETE FROM class_enrollments;

-- Step 2: Delete all classes
DELETE FROM classes;

-- Step 3: Reset auto-increment
ALTER TABLE classes AUTO_INCREMENT = 1;
ALTER TABLE class_enrollments AUTO_INCREMENT = 1;

-- Step 4: Verify tables are empty
SELECT COUNT(*) as classes_count FROM classes;
SELECT COUNT(*) as enrollments_count FROM class_enrollments;

-- You should see 0 for both counts
-- Now you can create classes without duplicate code errors
