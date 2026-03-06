-- Reset Database for Fresh Start
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

-- Delete all users
DELETE FROM users;

-- Reset auto increment
ALTER TABLE users AUTO_INCREMENT = 1;

-- Delete all related data
DELETE FROM library_resources;
DELETE FROM modules;
DELETE FROM subjects;
DELETE FROM departments;
DELETE FROM classes;
DELETE FROM class_enrollments;
DELETE FROM notes;
DELETE FROM assignments;
DELETE FROM assignment_submissions;

-- Reset auto increments
ALTER TABLE library_resources AUTO_INCREMENT = 1;
ALTER TABLE modules AUTO_INCREMENT = 1;
ALTER TABLE subjects AUTO_INCREMENT = 1;
ALTER TABLE departments AUTO_INCREMENT = 1;
ALTER TABLE classes AUTO_INCREMENT = 1;
ALTER TABLE class_enrollments AUTO_INCREMENT = 1;
ALTER TABLE notes AUTO_INCREMENT = 1;
ALTER TABLE assignments AUTO_INCREMENT = 1;
ALTER TABLE assignment_submissions AUTO_INCREMENT = 1;

-- Add sample library resources (these are just reference materials)
INSERT INTO `library_resources` (`title`, `author`, `category`, `description`, `url`, `created_at`, `updated_at`) VALUES
('Introduction to Computer Science', 'Dr. John Smith', 'Computer Science', 'A comprehensive guide to computer science fundamentals covering algorithms, data structures, and programming concepts.', 'https://example.com/cs-intro.pdf', NOW(), NOW()),
('Advanced Mathematics for Teachers', 'Prof. Sarah Johnson', 'Mathematics', 'Advanced mathematical concepts and teaching methodologies for secondary education teachers.', 'https://example.com/advanced-math.pdf', NOW(), NOW()),
('Biology: The Science of Life', 'Dr. Michael Brown', 'Biology', 'Comprehensive biology textbook covering cellular biology, genetics, evolution, and ecology.', 'https://example.com/biology.pdf', NOW(), NOW()),
('English Literature Anthology', 'Various Authors', 'English', 'Collection of classic and contemporary literature for teaching English at secondary level.', 'https://example.com/literature.pdf', NOW(), NOW()),
('Physics Principles and Applications', 'Dr. Emily White', 'Physics', 'Fundamental physics principles with practical applications and experiments for classroom teaching.', 'https://example.com/physics.pdf', NOW(), NOW()),
('Chemistry for Educators', 'Prof. David Lee', 'Chemistry', 'Modern chemistry concepts and laboratory techniques for secondary school teachers.', 'https://example.com/chemistry.pdf', NOW(), NOW()),
('History of Zimbabwe', 'Dr. Grace Moyo', 'History', 'Comprehensive history of Zimbabwe from pre-colonial times to the present day.', 'https://example.com/zim-history.pdf', NOW(), NOW()),
('Geography and Environmental Studies', 'Prof. James Ncube', 'Geography', 'Physical and human geography with focus on environmental conservation and sustainability.', 'https://example.com/geography.pdf', NOW(), NOW());

-- Add sample subjects
INSERT INTO `subjects` (`name`, `code`, `department_id`, `created_at`, `updated_at`) VALUES
('Computer Science', 'CS101', 1, NOW(), NOW()),
('Mathematics', 'MATH101', 1, NOW(), NOW()),
('Biology', 'BIO101', 1, NOW(), NOW()),
('Chemistry', 'CHEM101', 1, NOW(), NOW()),
('Physics', 'PHY101', 1, NOW(), NOW()),
('English', 'ENG101', 1, NOW(), NOW());

-- Add sample modules
INSERT INTO `modules` (`name`, `code`, `description`, `subject_id`, `created_at`, `updated_at`) VALUES
('Introduction to Programming', 'CS101-M1', 'Basic programming concepts and syntax', 1, NOW(), NOW()),
('Data Structures', 'CS101-M2', 'Arrays, linked lists, stacks, queues, trees', 1, NOW(), NOW()),
('Calculus I', 'MATH101-M1', 'Limits, derivatives, and integrals', 2, NOW(), NOW()),
('Linear Algebra', 'MATH101-M2', 'Vectors, matrices, and linear transformations', 2, NOW(), NOW()),
('Cell Biology', 'BIO101-M1', 'Structure and function of cells', 3, NOW(), NOW()),
('Genetics', 'BIO101-M2', 'Heredity and variation', 3, NOW(), NOW());

SELECT 'Database has been reset! All users deleted. Ready for fresh registrations.' AS Status;
SELECT 'Library resources and sample subjects/modules have been added.' AS Info;
