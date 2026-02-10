# Staff Registration System Guide

## Overview

The system now has separate registration flows for Students and Staff (HOD/Lecturers/Librarians) with different required fields.

## Registration Fields

### Students (`/register`)
- Student Number
- Full Name
- Date of Birth
- Intake
- Email
- Department
- Password

### Staff (`/register/staff`)
- National ID Number
- EC Number
- Faculty
- Full Name
- Email
- Role (Lecturer/HOD/Librarian)
- Department (optional)
- Password

## Login Requirements

### Student Login
- **Student Number** (e.g., STU001)
- **Password**

### Staff Login
- **EC Number** (e.g., EC001, ec001, Ec001 - case insensitive)
- **Faculty** (e.g., Science, science, SCIENCE - case insensitive)
- **Password**

## Key Features

✅ **Case-Insensitive Login**: Staff can enter EC number and faculty in any case
✅ **Unique Constraints**: EC Number + Faculty combination must be unique
✅ **Automatic Detection**: Login form shows faculty field when EC number is entered
✅ **Separate Registration Pages**: Students and staff have dedicated registration forms
✅ **Smart Error Messages**: Specific messages for different error scenarios

## Database Schema

### New Fields in `users` Table:

```sql
id_number      VARCHAR(255)  UNIQUE NULL    -- National ID for staff
ec_number      VARCHAR(255)  NULL           -- EC number (not unique alone)
faculty        VARCHAR(255)  NULL           -- Faculty name
UNIQUE(ec_number, faculty)                  -- Combination must be unique
```

## How It Works

### Staff Registration Flow

```
Visit /register/staff
    ↓
Select Role (Lecturer/HOD/Librarian)
    ↓
Enter ID Number, EC Number, Faculty
    ↓
Enter Name, Email, Password
    ↓
Submit → Backend validates
    ↓
Check if EC + Faculty combination exists
    ↓
Store EC in UPPERCASE, Faculty in Title Case
    ↓
Create user with is_registered = true
    ↓
Redirect to login
```

### Staff Login Flow

```
Enter EC Number (any case)
    ↓
Faculty field appears automatically
    ↓
Enter Faculty (any case)
    ↓
Enter Password
    ↓
Backend searches case-insensitively
    ↓
If found → Check password → Login
    ↓
If not found → "Staff member not found"
```

## API Endpoints

### Register Staff

**POST** `/api/register`

**Request:**
```json
{
  "id_number": "63-123456A63",
  "ec_number": "EC001",
  "faculty": "Science",
  "name": "Dr. John Doe",
  "email": "john@college.edu",
  "role": "lecturer",
  "department": "Computer Science",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": 1,
    "id_number": "63-123456A63",
    "ec_number": "EC001",
    "faculty": "Science",
    "name": "Dr. John Doe",
    "role": "lecturer"
  },
  "token": "1|abc123...",
  "message": "Registration successful"
}
```

**Response (Duplicate):**
```json
{
  "message": "This EC Number and Faculty combination already exists"
}
```

### Staff Login

**POST** `/api/login`

**Request:**
```json
{
  "identifier": "ec001",
  "faculty": "science",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": 1,
    "ec_number": "EC001",
    "faculty": "Science",
    "name": "Dr. John Doe",
    "role": "lecturer"
  },
  "token": "1|abc123..."
}
```

**Response (Not Found):**
```json
{
  "message": "Staff member not found. Please check your EC number and faculty, or register first.",
  "error_type": "staff_not_found"
}
```

**Response (Faculty Missing):**
```json
{
  "message": "Faculty is required for staff login.",
  "error_type": "faculty_required"
}
```

## Frontend Pages

### 1. Login Page (`/`)

- Detects if user is student or staff based on identifier
- Shows faculty field automatically for staff
- Links to both student and staff registration
- Case-insensitive login for staff

### 2. Student Registration (`/register`)

- Student-specific fields
- Link back to login
- Green/gold theme

### 3. Staff Registration (`/register/staff`)

- Staff-specific fields
- Role selection (Lecturer/HOD/Librarian)
- ID Number, EC Number, Faculty required
- Link back to login
- Green/gold theme

## Setup Instructions

### 1. Run Migration

```bash
cd "C:\Users\hp\Desktop\e class"
php artisan migrate:fresh --seed
```

### 2. Start Servers

```bash
# Terminal 1
php artisan serve

# Terminal 2
npm run dev
```

### 3. Test Staff Registration

1. Open: `http://localhost:3000/register/staff`
2. Fill form:
   - Role: Lecturer
   - ID Number: `63-123456A63`
   - EC Number: `EC999`
   - Faculty: `Science`
   - Name: `Test Lecturer`
   - Email: `test@lecturer.com`
   - Password: `password123`
3. Submit and login with:
   - EC Number: `ec999` (any case)
   - Faculty: `science` (any case)
   - Password: `password123`

## Validation Rules

### ID Number
- Required for staff
- Must be unique
- Format: Any string

### EC Number
- Required for staff
- Not unique alone (combined with faculty)
- Stored in UPPERCASE
- Login is case-insensitive

### Faculty
- Required for staff
- Not unique alone (combined with EC number)
- Stored in Title Case
- Login is case-insensitive

## Case Sensitivity Examples

### Registration:
```
Input:  ec001, science
Stored: EC001, Science
```

### Login (All Valid):
```
ec001 + science     ✅
EC001 + Science     ✅
Ec001 + SCIENCE     ✅
EC001 + science     ✅
```

## Error Messages

| Scenario | Message | Link |
|----------|---------|------|
| Student not found | "Student not found. Please register first." | /register |
| Staff not found | "Staff member not found. Please check your EC number and faculty, or register first." | /register/staff |
| Faculty missing | "Faculty is required for staff login." | - |
| Duplicate EC+Faculty | "This EC Number and Faculty combination already exists" | - |
| Wrong password | "The provided password is incorrect." | - |

## Testing Scenarios

### Scenario 1: Staff Registration

1. Visit `/register/staff`
2. Fill all fields
3. Submit
4. Should redirect to login
5. Login with EC + Faculty (any case)
6. Should access dashboard

### Scenario 2: Case-Insensitive Login

1. Register with: EC001 + Science
2. Login with: ec001 + science ✅
3. Login with: EC001 + SCIENCE ✅
4. Login with: Ec001 + Science ✅

### Scenario 3: Duplicate Prevention

1. Register: EC001 + Science
2. Try to register again: EC001 + Science
3. Should see error: "This EC Number and Faculty combination already exists"

### Scenario 4: Different Faculty Same EC

1. Register: EC001 + Science ✅
2. Register: EC001 + Arts ✅ (Allowed - different faculty)

## Security Features

✅ **Password Hashing**: bcrypt
✅ **Email Uniqueness**: Enforced
✅ **ID Number Uniqueness**: Enforced
✅ **EC + Faculty Uniqueness**: Enforced
✅ **Case-Insensitive Search**: SQL LOWER() function
✅ **Token Authentication**: Laravel Sanctum

## Summary

✅ Students register at `/register`
✅ Staff register at `/register/staff`
✅ Staff login requires EC Number + Faculty
✅ Both are case-insensitive
✅ Unique constraints prevent duplicates
✅ Beautiful UI with college branding

---

**Ready to test? Run migrations and start both servers!** 🚀
