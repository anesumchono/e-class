-- Update modules table to use faculty instead of subject_id
ALTER TABLE modules 
DROP COLUMN subject_id,
ADD COLUMN faculty VARCHAR(100) NOT NULL AFTER code;

-- Update existing modules to have faculty (if any exist)
-- You can run this after the ALTER statement
-- UPDATE modules SET faculty = 'Geography' WHERE id > 0;