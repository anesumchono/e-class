<?php

namespace App\Http\Controllers;

use App\Models\Test;
use Illuminate\Http\Request;

class TestController extends Controller
{
    // Get tests by class
    public function byClass($classId)
    {
        return Test::where('class_id', $classId)
            ->with(['questions'])
            ->withCount(['submissions', 'questions'])
            ->orderBy('start_time', 'desc')
            ->get();
    }

    // Get single test with questions
    public function show(Test $test)
    {
        return $test->load(['class', 'questions', 'submissions.student']);
    }

    // Create test with questions (Lecturer only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'class_id' => 'required|exists:classes,id',
            'title' => 'required|string',
            'description' => 'required|string',
            'duration' => 'required|integer|min:1', // minutes
            'total_marks' => 'required|integer|min:1',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
            'questions' => 'required|array|min:1',
            'questions.*.question' => 'required|string',
            'questions.*.type' => 'required|in:multiple_choice,true_false,short_answer',
            'questions.*.options' => 'nullable|array',
            'questions.*.correct_answer' => 'required|string',
            'questions.*.marks' => 'required|integer|min:1',
        ]);

        $questions = $validated['questions'];
        unset($validated['questions']);

        $test = Test::create($validated);

        // Create questions
        foreach ($questions as $index => $questionData) {
            $questionData['order'] = $index + 1;
            $test->questions()->create($questionData);
        }

        return $test->load('questions');
    }

    // Update test (Lecturer only)
    public function update(Request $request, Test $test)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'description' => 'sometimes|string',
            'duration' => 'sometimes|integer|min:1',
            'total_marks' => 'sometimes|integer|min:1',
            'start_time' => 'sometimes|date',
            'end_time' => 'sometimes|date|after:start_time',
        ]);

        $test->update($validated);

        return $test->load('questions');
    }

    // Delete test
    public function destroy(Test $test)
    {
        $test->delete();
        return response()->json(['message' => 'Test deleted successfully']);
    }

    // Get tests for a student (in their enrolled classes)
    public function byStudent($studentId)
    {
        return Test::whereHas('class.enrollments', function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        })
        ->with(['class.module', 'submissions' => function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        }])
        ->orderBy('start_time', 'asc')
        ->get();
    }

    // Get available tests for student (not yet submitted, within time window)
    public function availableForStudent($studentId)
    {
        $now = now();
        
        return Test::whereHas('class.enrollments', function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        })
        ->whereDoesntHave('submissions', function($query) use ($studentId) {
            $query->where('student_id', $studentId);
        })
        ->where('start_time', '<=', $now)
        ->where('end_time', '>=', $now)
        ->with(['class.module', 'questions'])
        ->get();
    }
}
