<?php

namespace App\Http\Controllers;

use App\Models\ClassEnrollment;
use Illuminate\Http\Request;

class EnrollmentController extends Controller
{
    // Get enrollments by class
    public function byClass($classId)
    {
        return ClassEnrollment::where('class_id', $classId)
            ->with('student')
            ->orderBy('enrolled_at', 'desc')
            ->get();
    }

    // Enroll student in class
    public function store(Request $request)
    {
        $validated = $request->validate([
            'class_id' => 'required|exists:classes,id',
            'student_id' => 'required|exists:users,id',
        ]);

        // Check if already enrolled
        $existing = ClassEnrollment::where('class_id', $validated['class_id'])
            ->where('student_id', $validated['student_id'])
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Student already enrolled in this class'
            ], 409);
        }

        $enrollment = ClassEnrollment::create($validated);

        return $enrollment->load(['class', 'student']);
    }

    // Unenroll student from class
    public function destroy(ClassEnrollment $enrollment)
    {
        $enrollment->delete();
        return response()->json(['message' => 'Student unenrolled successfully']);
    }
}
