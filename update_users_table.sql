-- Update users table for staff registration
-- Run this in phpMyAdmin SQL tab

-- Add new columns for staff
ALTER TABLE `users` 
ADD COLUMN `id_number` VARCHAR(255) NULL UNIQUE AFTER `student_id`,
ADD COLUMN `faculty` VARCHAR(255) NULL AFTER `ec_number`;

-- Drop unique constraint from ec_number (if exists)
ALTER TABLE `users` DROP INDEX IF EXISTS `users_ec_number_unique`;

-- Add composite unique constraint for ec_number + faculty
ALTER TABLE `users` ADD UNIQUE `ec_faculty_unique` (`ec_number`, `faculty`);

-- Success message
SELECT 'Database updated successfully! You can now use staff registration.' AS message;
