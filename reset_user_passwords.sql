-- Reset User Passwords to 'password123'
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db
-- This will set all user passwords to 'password123' for testing

-- Password hash for 'password123'
-- Generated using: password_hash('password123', PASSWORD_BCRYPT)
UPDATE users SET password = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';

SELECT 'All user passwords have been reset to: password123' AS Status;
SELECT id, ec_number, student_id, name, role, faculty FROM users;
