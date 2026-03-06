-- Add Sample Subjects and Modules
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Insert Departments
INSERT INTO `departments` (`id`, `name`, `hod_id`, `created_at`, `updated_at`) VALUES
(1, 'Computer Science', NULL, NOW(), NOW()),
(2, 'Mathematics', NULL, NOW(), NOW()),
(3, 'Biology', NULL, NOW(), NOW()),
(4, 'English', NULL, NOW(), NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Insert Subjects
INSERT INTO `subjects` (`id`, `name`, `code`, `department_id`, `created_at`, `updated_at`) VALUES
(1, 'Data Structures', 'CS201', 1, NOW(), NOW()),
(2, 'Algorithms', 'CS202', 1, NOW(), NOW()),
(3, 'Calculus I', 'MATH101', 2, NOW(), NOW()),
(4, 'Linear Algebra', 'MATH201', 2, NOW(), NOW()),
(5, 'Cell Biology', 'BIO101', 3, NOW(), NOW()),
(6, 'Genetics', 'BIO201', 3, NOW(), NOW()),
(7, 'English Literature', 'ENG101', 4, NOW(), NOW()),
(8, 'Creative Writing', 'ENG201', 4, NOW(), NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Insert Modules
INSERT INTO `modules` (`id`, `name`, `code`, `description`, `subject_id`, `lecturer_id`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Arrays and Linked Lists', 'CS201-M1', 'Introduction to basic data structures', 1, NULL, 0, NOW(), NOW()),
(2, 'Trees and Graphs', 'CS201-M2', 'Advanced data structures', 1, NULL, 0, NOW(), NOW()),
(3, 'Sorting Algorithms', 'CS202-M1', 'Various sorting techniques', 2, NULL, 0, NOW(), NOW()),
(4, 'Search Algorithms', 'CS202-M2', 'Binary search and variations', 2, NULL, 0, NOW(), NOW()),
(5, 'Limits and Derivatives', 'MATH101-M1', 'Introduction to calculus', 3, NULL, 0, NOW(), NOW()),
(6, 'Integration', 'MATH101-M2', 'Integral calculus', 3, NULL, 0, NOW(), NOW()),
(7, 'Vectors and Matrices', 'MATH201-M1', 'Linear algebra basics', 4, NULL, 0, NOW(), NOW()),
(8, 'Cell Structure', 'BIO101-M1', 'Introduction to cells', 5, NULL, 0, NOW(), NOW()),
(9, 'DNA and RNA', 'BIO201-M1', 'Molecular genetics', 6, NULL, 0, NOW(), NOW()),
(10, 'Shakespeare', 'ENG101-M1', 'Study of Shakespeare works', 7, NULL, 0, NOW(), NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);

SELECT 'Sample subjects and modules added successfully!' AS Status;
SELECT COUNT(*) AS total_subjects FROM subjects;
SELECT COUNT(*) AS total_modules FROM modules;
