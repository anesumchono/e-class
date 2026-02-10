<?php

namespace App\Http\Controllers;

use App\Models\Assignment;
use Illuminate\Http\Request;

class AssignmentController extends Controller
{
    // Get assignments by class
    public function byClass($classId)
    {
        return Assignment::where('class_id', $classId)
            ->with(['submissions'])
            ->withCount('submissions')
            ->orderBy('due_date', 'desc')
            ->get();
    }

    // Get single assignment with submissions
    public function show(Assignment $assignment)
    {
        return $assignment->load(['class', 'submissions.student']);
    }

    // Create assignment (Lecturer only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'class_id' => 'required|exists:classes,id',
            'title' => 'required|string',
            'description' => 'required|string',
            'due_date' => 'required|date',
            'total_marks' => 'required|integer|min:1',
            'file_url' => 'nullable|string',
        ]);

        return Assignment::create($validated);
    }

    // Update assignment (Lecturer only)
    public function update(Request $request, Assignment $assignment)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'description' => 'sometimes|string',
            'due_date' => 'sometimes|date',
            'total_marks' => 'sometimes|integer|min:1',
            'file_url' => 'nullable|string',
        ]);

        $assignment->update($validated);

        return $assignment;
    }

    // Delete assignment
    public function destroy(Assignment $assignment)
    {
        $assignment->delete();
        return response()->json(['message' => 'Assignment deleted successfully']);
    }

    // Get assignments for a student (in their enrolled classes)
    public function byStudent($studentId)
    {
        return Assignment::whereHas('class.enrollments', function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        })
        ->with(['class.module', 'submissions' => function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        }])
        ->orderBy('due_date', 'asc')
        ->get();
    }
}
