-- Add is_active column to assignments table
ALTER TABLE assignments ADD COLUMN IF NOT EXISTS is_active TINYINT(1) DEFAULT 1 AFTER max_score;

-- Update existing assignments to be active
UPDATE assignments SET is_active = 1 WHERE is_active IS NULL;

-- Show the result
SELECT 'Column added successfully' as status;
