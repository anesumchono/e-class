# File System Implementation Guide

## Overview
- **Assignments (Lecturer → Student)**: PDF only, view-only mode
- **Submissions (Student → Lecturer)**: Any format, downloadable

## File Types

### Assignments (View-Only)
- **Accepted**: PDF only
- **Students**: Can view in browser, cannot download
- **Lecturers**: Can view and download

### Submissions (Downloadable)
- **Accepted**: PDF, DOCX, DOC, TXT, JPG, PNG, ZIP
- **Students**: Upload any format
- **Lecturers**: Full download access

## Implementation Steps

### 1. Create Secure PDF Viewer
- Embedded PDF viewer with disabled toolbar
- Token-based authentication
- Watermark with student name/ID

### 2. Update Assignment Upload
- Restrict to PDF only for lecturers
- Validate file type on server
- Store in secure location

### 3. Update Student Submissions
- Accept multiple file formats
- No restrictions on download for lecturers
- Track submission timestamps

## Security Features
✓ Token-based access control
✓ User authentication required
✓ Watermarking (student info on viewed PDFs)
✓ Disabled right-click context menu
✓ Hidden download toolbar in PDF viewer
✓ Server-side file validation

## File Storage Structure
```
uploads/
├── assignments/          # Lecturer uploads (PDF only)
│   └── {assignment_id}_{filename}.pdf
└── submissions/          # Student uploads (any format)
    └── {submission_id}_{filename}.ext
```

## Next Steps
1. Create secure PDF viewer endpoint
2. Update assignment upload to accept PDF only
3. Add view-only PDF viewer for students
4. Keep download functionality for lecturers
5. Test with sample files
