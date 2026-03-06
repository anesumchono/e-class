# Faculty-Based Module & Assignment System

## ✅ Completed Changes

### 1. Updated Module System
- ✅ Removed subjects - modules now belong directly to faculties
- ✅ HOD can only create modules for their faculty (Geography)
- ✅ HOD can only assign lecturers from their faculty
- ✅ Updated database: modules table now has `faculty` column instead of `subject_id`
- ✅ Updated API endpoint for creating modules

### 2. Faculty-Specific Access
- ✅ Geography HOD (Mr Rupi) sees only Geography lecturers
- ✅ Module creation form shows faculty context
- ✅ Lecturers filtered by faculty match

## 🔄 Next Implementation Steps

### 3. Assignment Management System
Need to create comprehensive assignment workflow:

#### Database Tables Needed:
```sql
-- Assignments table
CREATE TABLE assignments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    class_id INT NOT NULL,
    lecturer_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    file_path VARCHAR(500), -- Path to assignment document
    due_date DATETIME NOT NULL,
    max_score INT DEFAULT 100,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES classes(id),
    FOREIGN KEY (lecturer_id) REFERENCES users(id)
);

-- Assignment submissions table
CREATE TABLE assignment_submissions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    assignment_id INT NOT NULL,
    student_id INT NOT NULL,
    file_path VARCHAR(500), -- Path to student's submission
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    score INT NULL,
    feedback TEXT NULL,
    is_late BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assignment_id) REFERENCES assignments(id),
    FOREIGN KEY (student_id) REFERENCES users(id),
    UNIQUE KEY unique_submission (assignment_id, student_id)
);
```

#### API Endpoints Needed:
1. `POST /api/index.php?action=create-assignment` - Lecturer creates assignment
2. `GET /api/index.php?action=assignments&class_id=X` - Get assignments for class
3. `POST /api/index.php?action=submit-assignment` - Student submits assignment
4. `GET /api/index.php?action=submissions&assignment_id=X` - Lecturer views submissions

#### Frontend Pages Needed:

**Lecturer Assignment Management**:
- View classes and their assignments
- Create new assignment with file upload
- Set due date and time
- View student submissions
- Download student files
- Grade submissions

**Student Assignment Interface**:
- View assignments for enrolled classes
- Download assignment files (not viewable online)
- Submit assignment files
- See countdown timer (red when < 5 hours left)
- View submission status and grades

### 4. File Upload System
Need to implement:
- Secure file upload to server
- File download endpoints
- File type validation (PDF, DOC, DOCX, etc.)
- File storage organization by assignment/student

### 5. Timer System
- Real-time countdown for assignment due dates
- Color coding: red when < 5 hours remaining
- Automatic submission cutoff at due date

## Current Workflow Status

### ✅ Working Now:
1. **HOD (Mr Rupi - Geography)**:
   - Login and see real dashboard
   - View Geography lecturers (Mr Ndarupei, Mrs Sarah Dube)
   - Create modules for Geography faculty only
   - Assign Geography lecturers to modules

### 🔄 Next to Implement:
2. **Lecturer (Mr Ndarupei)**:
   - View assigned modules
   - Create classes for modules
   - Upload assignments with due dates
   - View and grade student submissions

3. **Student (David Murinye)**:
   - Join classes using codes
   - Download assignment files
   - Submit assignments
   - See countdown timers

## Testing the Current System

1. **Login as HOD (Mr Rupi)**:
   - EC: 6805, Faculty: Geography
   - Go to Modules page
   - Click "Add Module"
   - Create: "Physical Geography", Code: "GEO101"
   - Assign to Mr Ndarupei

2. **Verify**:
   - Module appears in dashboard
   - Only Geography lecturers shown in dropdown

Would you like me to continue implementing the assignment system with file uploads and timers?