-- Clear All Registered Lecturers from Database
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Delete all lecturers (keeps HODs, students, and librarians)
DELETE FROM users WHERE role = 'lecturer';

-- Reset auto increment if you want clean IDs
-- ALTER TABLE users AUTO_INCREMENT = 1;

SELECT 'All lecturers have been cleared from the database.' AS Status;
SELECT COUNT(*) AS remaining_users FROM users;
SELECT role, COUNT(*) AS count FROM users GROUP BY role;
