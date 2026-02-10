<?php

namespace App\Http\Controllers;

use App\Models\TestSubmission;
use App\Models\Test;
use Illuminate\Http\Request;

class TestSubmissionController extends Controller
{
    // Get submissions by test
    public function byTest($testId)
    {
        return TestSubmission::where('test_id', $testId)
            ->with(['student', 'test'])
            ->orderBy('submitted_at', 'desc')
            ->get();
    }

    // Submit test (Student only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'test_id' => 'required|exists:tests,id',
            'answers' => 'required|array',
            'answers.*.question_id' => 'required|exists:test_questions,id',
            'answers.*.answer' => 'required|string',
        ]);

        $test = Test::with('questions')->find($validated['test_id']);
        
        // Check if test is still open
        $now = now();
        if ($now < $test->start_time || $now > $test->end_time) {
            return response()->json([
                'message' => 'Test is not available at this time'
            ], 403);
        }

        // Check if already submitted
        $existing = TestSubmission::where('test_id', $validated['test_id'])
            ->where('student_id', $request->user()->id)
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'You have already submitted this test'
            ], 403);
        }

        // Auto-grade the test
        $score = 0;
        foreach ($validated['answers'] as $answer) {
            $question = $test->questions->firstWhere('id', $answer['question_id']);
            if ($question && strtolower(trim($answer['answer'])) === strtolower(trim($question->correct_answer))) {
                $score += $question->marks;
            }
        }

        $submission = TestSubmission::create([
            'test_id' => $validated['test_id'],
            'student_id' => $request->user()->id,
            'answers' => json_encode($validated['answers']),
            'submitted_at' => now(),
            'score' => $score,
            'graded_at' => now(),
        ]);

        return $submission->load(['test', 'student']);
    }

    // Get single submission
    public function show(TestSubmission $submission)
    {
        return $submission->load(['test.questions', 'student']);
    }

    // Manual grading (for short answer questions)
    public function grade(Request $request, TestSubmission $submission)
    {
        $validated = $request->validate([
            'score' => 'required|integer|min:0',
        ]);

        $validated['graded_at'] = now();

        $submission->update($validated);

        return $submission->load(['test', 'student']);
    }
}
