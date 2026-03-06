# Module and Class Management Workflow

## Overview
Complete workflow for HOD → Lecturer → Student class management.

## Workflow Steps

### 1. HOD Creates Module and Assigns Lecturer
**Page**: `/dashboard/hod/modules`

**Actions**:
- Click "Add Module" button
- Fill in:
  - Module Name (e.g., "Introduction to Algorithms")
  - Module Code (e.g., "CS101-M1")
  - Subject (select from dropdown)
  - Lecturer (optional - can assign later)
  - Description (optional)
- Click "Add Module"
- Module is created and optionally assigned to lecturer

**API Endpoint**: `POST /api/index.php?action=create-module`

### 2. Lecturer Views Assigned Modules
**Page**: `/dashboard/lecturer/classes`

**What Lecturer Sees**:
- List of all modules assigned to them
- For each module:
  - Module name and code
  - Subject name
  - Number of classes created
  - "Create Class" button

### 3. Lecturer Creates Class
**Page**: `/dashboard/lecturer/classes`

**Actions**:
- Click "Create Class" for a module
- Fill in:
  - Class Name (e.g., "CS101 Morning Section")
  - Description (optional)
  - Schedule (e.g., "Mon/Wed 9:00-11:00")
  - Room (e.g., "Room 201")
  - Max Students (default: 50)
- Click "Create Class"
- System generates unique 6-character class code (e.g., "A3F9D2")

**API Endpoint**: `POST /api/index.php?action=classes`

### 4. Students Join Class
**Page**: `/dashboard/student/classes`

**Actions**:
- Click "Join Class" button
- Enter 6-character class code
- Click "Join"
- Student is enrolled in the class

**API Endpoint**: `POST /api/index.php?action=enroll-class`

## Database Tables Used

### modules
- id, name, code, subject_id, lecturer_id, description, is_active

### classes
- id, module_id, lecturer_id, name, description, schedule, room, max_students, class_code, is_active

### class_enrollments
- id, class_id, student_id, enrolled_at

## API Endpoints Added

1. **Create Module**
   ```
   POST /api/index.php?action=create-module
   Body: {name, code, subject_id, lecturer_id?, description?}
   ```

2. **Get Classes**
   ```
   GET /api/index.php?action=classes&lecturer_id=X
   ```

3. **Create Class**
   ```
   POST /api/index.php?action=classes
   Body: {module_id, lecturer_id, name, description?, schedule?, room?, max_students?}
   ```

4. **Enroll in Class**
   ```
   POST /api/index.php?action=enroll-class
   Body: {class_code, student_id} OR {class_id, student_id}
   ```

## Next Steps

I'm now updating the frontend pages:
1. HOD Modules page - Add "Create Module" functionality
2. Lecturer Classes page - Show assigned modules and create classes
3. Student Classes page - Join classes with code

This will create a complete end-to-end workflow!
