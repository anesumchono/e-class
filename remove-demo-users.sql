-- Remove demo/test users from database
-- Keep only real registered users

-- Delete demo lecturer (Dr PHISHER)
DELETE FROM users WHERE id = 1 AND ec_number = '7890' AND name = 'Dr PHISHER';

-- Delete demo HOD (Dr Munatsi)
DELETE FROM users WHERE id = 2 AND ec_number = '6800' AND name = 'Dr Munatsi';

-- Delete demo librarian (Dr Zhou)
DELETE FROM users WHERE id = 3 AND ec_number = '5700' AND name = 'Dr Zhou';

-- Keep:
-- ID 5: william jake (librarian) - Real registration
-- ID 6: DR Priest (student) - Real registration

SELECT 'Demo users removed successfully!' as message;

-- Show remaining users
SELECT 
    id,
    COALESCE(student_id, ec_number) as identifier,
    name,
    email,
    role,
    faculty,
    created_at
FROM users
ORDER BY id;
