<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\SubjectController;
use App\Http\Controllers\ModuleController;
use App\Http\Controllers\ClassController;
use App\Http\Controllers\EnrollmentController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\AssignmentController;
use App\Http\Controllers\SubmissionController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\TestSubmissionController;
use App\Http\Controllers\LibraryResourceController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/check-student', [AuthController::class, 'checkStudent']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Users
    Route::apiResource('users', UserController::class);
    
    // Departments
    Route::apiResource('departments', DepartmentController::class);
    Route::get('/departments/{department}/subjects', [SubjectController::class, 'byDepartment']);
    
    // Subjects
    Route::apiResource('subjects', SubjectController::class);
    Route::get('/subjects/{subject}/modules', [ModuleController::class, 'bySubject']);
    
    // Modules
    Route::apiResource('modules', ModuleController::class);
    Route::get('/modules/active', [ModuleController::class, 'active']); // Get only active modules
    Route::post('/modules/{module}/activate', [ModuleController::class, 'activate']); // HOD activates module
    Route::post('/modules/{module}/deactivate', [ModuleController::class, 'deactivate']); // HOD deactivates module
    Route::post('/modules/{module}/assign-lecturer', [ModuleController::class, 'assignLecturer']); // HOD assigns lecturer
    Route::get('/lecturers/{lecturer}/modules', [ModuleController::class, 'byLecturer']); // Get lecturer's active modules
    
    // Classes
    Route::apiResource('classes', ClassController::class);
    Route::get('/lecturers/{lecturer}/classes', [ClassController::class, 'byLecturer']);
    Route::get('/students/{student}/classes', [ClassController::class, 'byStudent']);
    Route::get('/classes/{class}/students', [ClassController::class, 'students']); // Get enrolled students
    
    // Enrollments
    Route::get('/classes/{class}/enrollments', [EnrollmentController::class, 'byClass']);
    Route::post('/enrollments', [EnrollmentController::class, 'store']); // Enroll student
    Route::delete('/enrollments/{enrollment}', [EnrollmentController::class, 'destroy']); // Unenroll student
    
    // Notes
    Route::apiResource('notes', NoteController::class);
    Route::get('/classes/{class}/notes', [NoteController::class, 'byClass']);
    
    // Assignments
    Route::apiResource('assignments', AssignmentController::class);
    Route::get('/classes/{class}/assignments', [AssignmentController::class, 'byClass']);
    Route::get('/students/{student}/assignments', [AssignmentController::class, 'byStudent']); // Student's assignments
    
    // Assignment Submissions
    Route::get('/assignments/{assignment}/submissions', [SubmissionController::class, 'byAssignment']);
    Route::get('/students/{student}/submissions', [SubmissionController::class, 'byStudent']);
    Route::post('/submissions', [SubmissionController::class, 'store']); // Student submits assignment
    Route::get('/submissions/{submission}', [SubmissionController::class, 'show']);
    Route::put('/submissions/{submission}/grade', [SubmissionController::class, 'grade']); // Lecturer grades submission
    
    // Tests (Quizzes)
    Route::apiResource('tests', TestController::class);
    Route::get('/classes/{class}/tests', [TestController::class, 'byClass']);
    Route::get('/students/{student}/tests', [TestController::class, 'byStudent']); // Student's tests
    Route::get('/students/{student}/tests/available', [TestController::class, 'availableForStudent']); // Available tests for student
    
    // Test Submissions
    Route::get('/tests/{test}/submissions', [TestSubmissionController::class, 'byTest']);
    Route::post('/test-submissions', [TestSubmissionController::class, 'store']); // Student submits test
    Route::get('/test-submissions/{submission}', [TestSubmissionController::class, 'show']);
    Route::put('/test-submissions/{submission}/grade', [TestSubmissionController::class, 'grade']); // Manual grading if needed
    
    // Library Resources
    Route::apiResource('library-resources', LibraryResourceController::class);
    Route::get('/library-resources/search', [LibraryResourceController::class, 'search']);
});
