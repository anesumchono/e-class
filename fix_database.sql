-- First, let's check if the users table exists
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Show all tables
SHOW TABLES;

-- If you see 'users' table, run these commands:

-- Add new columns (ignore errors if they already exist)
ALTER TABLE `users` ADD COLUMN IF NOT EXISTS `id_number` VARCHAR(255) NULL;
ALTER TABLE `users` ADD COLUMN IF NOT EXISTS `faculty` VARCHAR(255) NULL;

-- Try to drop the unique constraint (ignore error if it doesn't exist)
ALTER TABLE `users` DROP INDEX IF EXISTS `users_ec_number_unique`;

-- Make id_number unique
ALTER TABLE `users` ADD UNIQUE IF NOT EXISTS (`id_number`);

-- Add composite unique for ec_number + faculty
ALTER TABLE `users` ADD UNIQUE IF NOT EXISTS `ec_faculty_unique` (`ec_number`, `faculty`);

SELECT 'Done! Check if columns were added.' AS Status;
