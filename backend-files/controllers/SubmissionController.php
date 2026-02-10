<?php

namespace App\Http\Controllers;

use App\Models\AssignmentSubmission;
use Illuminate\Http\Request;

class SubmissionController extends Controller
{
    // Get submissions by assignment
    public function byAssignment($assignmentId)
    {
        return AssignmentSubmission::where('assignment_id', $assignmentId)
            ->with(['student', 'assignment'])
            ->orderBy('submitted_at', 'desc')
            ->get();
    }

    // Get submissions by student
    public function byStudent($studentId)
    {
        return AssignmentSubmission::where('student_id', $studentId)
            ->with(['assignment.class.module'])
            ->orderBy('submitted_at', 'desc')
            ->get();
    }

    // Submit assignment (Student only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'assignment_id' => 'required|exists:assignments,id',
            'file_url' => 'required|string',
            'submission_text' => 'nullable|string',
        ]);

        $validated['student_id'] = $request->user()->id;
        $validated['submitted_at'] = now();

        // Check if already submitted
        $existing = AssignmentSubmission::where('assignment_id', $validated['assignment_id'])
            ->where('student_id', $validated['student_id'])
            ->first();

        if ($existing) {
            // Update existing submission
            $existing->update([
                'file_url' => $validated['file_url'],
                'submission_text' => $validated['submission_text'],
                'submitted_at' => now(),
            ]);
            return $existing;
        }

        return AssignmentSubmission::create($validated);
    }

    // Grade submission (Lecturer only)
    public function grade(Request $request, AssignmentSubmission $submission)
    {
        $validated = $request->validate([
            'grade' => 'required|integer|min:0',
            'feedback' => 'nullable|string',
        ]);

        $validated['graded_at'] = now();

        $submission->update($validated);

        return $submission->load(['student', 'assignment']);
    }

    // Get single submission
    public function show(AssignmentSubmission $submission)
    {
        return $submission->load(['student', 'assignment.class']);
    }
}
