<?php

namespace App\Http\Controllers;

use App\Models\ClassModel;
use Illuminate\Http\Request;

class ClassController extends Controller
{
    // Get all classes
    public function index()
    {
        return ClassModel::with(['module', 'lecturer'])->get();
    }

    // Get classes by lecturer
    public function byLecturer($lecturerId)
    {
        return ClassModel::where('lecturer_id', $lecturerId)
            ->with(['module.subject', 'enrollments'])
            ->withCount('enrollments')
            ->get();
    }

    // Get classes by student (enrolled classes)
    public function byStudent($studentId)
    {
        return ClassModel::whereHas('enrollments', function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        })
        ->with(['module.subject', 'lecturer'])
        ->get();
    }

    // Get class with enrolled students
    public function show(ClassModel $class)
    {
        return $class->load([
            'module.subject',
            'lecturer',
            'enrollments.student',
            'notes',
            'assignments',
            'tests'
        ]);
    }

    // Create class (Lecturer only, must have active module)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:classes',
            'module_id' => 'required|exists:modules,id',
            'description' => 'nullable|string',
        ]);

        // Check if module is active
        $module = \App\Models\Module::find($validated['module_id']);
        if (!$module->is_active) {
            return response()->json([
                'message' => 'Cannot create class for inactive module'
            ], 403);
        }

        $validated['lecturer_id'] = $request->user()->id;

        return ClassModel::create($validated);
    }

    // Update class
    public function update(Request $request, ClassModel $class)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string',
            'code' => 'sometimes|string|unique:classes,code,' . $class->id,
            'description' => 'nullable|string',
        ]);

        $class->update($validated);

        return $class->load(['module', 'lecturer']);
    }

    // Delete class
    public function destroy(ClassModel $class)
    {
        $class->delete();
        return response()->json(['message' => 'Class deleted successfully']);
    }

    // Get students enrolled in a class
    public function students(ClassModel $class)
    {
        return $class->enrollments()
            ->with('student')
            ->get()
            ->pluck('student');
    }
}
