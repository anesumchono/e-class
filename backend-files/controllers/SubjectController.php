<?php

namespace App\Http\Controllers;

use App\Models\Subject;
use Illuminate\Http\Request;

class SubjectController extends Controller
{
    public function index()
    {
        return Subject::with(['department'])->get();
    }

    public function byDepartment($departmentId)
    {
        return Subject::where('department_id', $departmentId)->get();
    }

    public function show(Subject $subject)
    {
        return $subject->load(['department', 'modules']);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:subjects',
            'department_id' => 'required|exists:departments,id',
        ]);

        return Subject::create($validated);
    }

    public function update(Request $request, Subject $subject)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string',
            'code' => 'sometimes|string|unique:subjects,code,' . $subject->id,
            'department_id' => 'sometimes|exists:departments,id',
        ]);

        $subject->update($validated);

        return $subject;
    }

    public function destroy(Subject $subject)
    {
        $subject->delete();
        return response()->json(['message' => 'Subject deleted successfully']);
    }
}
