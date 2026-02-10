<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    public function index()
    {
        return Department::with(['hod'])->get();
    }

    public function show(Department $department)
    {
        return $department->load(['hod', 'subjects']);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'hod_id' => 'required|exists:users,id',
        ]);

        return Department::create($validated);
    }

    public function update(Request $request, Department $department)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string',
            'hod_id' => 'sometimes|exists:users,id',
        ]);

        $department->update($validated);

        return $department;
    }

    public function destroy(Department $department)
    {
        $department->delete();
        return response()->json(['message' => 'Department deleted successfully']);
    }
}
