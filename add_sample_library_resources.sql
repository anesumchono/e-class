-- Add Sample Library Resources
-- Run this in phpMyAdmin SQL tab for database: e_classroom_db

INSERT INTO `library_resources` (`title`, `author`, `category`, `description`, `url`, `created_at`, `updated_at`) VALUES
('Introduction to Computer Science', 'Dr. John Smith', 'Computer Science', 'A comprehensive guide to computer science fundamentals covering algorithms, data structures, and programming concepts.', 'https://example.com/cs-intro.pdf', NOW(), NOW()),
('Advanced Mathematics for Teachers', 'Prof. Sarah Johnson', 'Mathematics', 'Advanced mathematical concepts and teaching methodologies for secondary education teachers.', 'https://example.com/advanced-math.pdf', NOW(), NOW()),
('Biology: The Science of Life', 'Dr. Michael Brown', 'Biology', 'Comprehensive biology textbook covering cellular biology, genetics, evolution, and ecology.', 'https://example.com/biology.pdf', NOW(), NOW()),
('English Literature Anthology', 'Various Authors', 'English', 'Collection of classic and contemporary literature for teaching English at secondary level.', 'https://example.com/literature.pdf', NOW(), NOW()),
('Physics Principles and Applications', 'Dr. Emily White', 'Physics', 'Fundamental physics principles with practical applications and experiments for classroom teaching.', 'https://example.com/physics.pdf', NOW(), NOW()),
('Chemistry for Educators', 'Prof. David Lee', 'Chemistry', 'Modern chemistry concepts and laboratory techniques for secondary school teachers.', 'https://example.com/chemistry.pdf', NOW(), NOW()),
('History of Zimbabwe', 'Dr. Grace Moyo', 'History', 'Comprehensive history of Zimbabwe from pre-colonial times to the present day.', 'https://example.com/zim-history.pdf', NOW(), NOW()),
('Geography and Environmental Studies', 'Prof. James Ncube', 'Geography', 'Physical and human geography with focus on environmental conservation and sustainability.', 'https://example.com/geography.pdf', NOW(), NOW());

SELECT 'Sample library resources added successfully!' AS Status;
SELECT COUNT(*) AS total_resources FROM library_resources;
