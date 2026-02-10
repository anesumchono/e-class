<?php

namespace App\Http\Controllers;

use App\Models\Module;
use Illuminate\Http\Request;

class ModuleController extends Controller
{
    // Get all modules
    public function index()
    {
        return Module::with(['subject', 'lecturer'])->get();
    }

    // Get modules by subject
    public function bySubject($subjectId)
    {
        return Module::where('subject_id', $subjectId)
            ->with(['lecturer'])
            ->get();
    }

    // Get active modules only (for lecturers)
    public function active()
    {
        return Module::where('is_active', true)
            ->with(['subject', 'lecturer'])
            ->get();
    }

    // Get modules assigned to a specific lecturer (only active ones)
    public function byLecturer($lecturerId)
    {
        return Module::where('lecturer_id', $lecturerId)
            ->where('is_active', true)
            ->with(['subject'])
            ->get();
    }

    // Create module (HOD only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:modules',
            'description' => 'nullable|string',
            'subject_id' => 'required|exists:subjects,id',
            'lecturer_id' => 'nullable|exists:users,id',
        ]);

        $validated['is_active'] = false; // Starts inactive

        return Module::create($validated);
    }

    // Activate module (HOD only)
    public function activate(Request $request, Module $module)
    {
        $module->update([
            'is_active' => true,
            'activated_at' => now(),
            'activated_by' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Module activated successfully',
            'module' => $module->load(['subject', 'lecturer'])
        ]);
    }

    // Deactivate module (HOD only)
    public function deactivate(Module $module)
    {
        $module->update([
            'is_active' => false,
            'activated_at' => null,
        ]);

        return response()->json([
            'message' => 'Module deactivated successfully',
            'module' => $module
        ]);
    }

    // Assign lecturer to module (HOD only)
    public function assignLecturer(Request $request, Module $module)
    {
        $validated = $request->validate([
            'lecturer_id' => 'nullable|exists:users,id',
        ]);

        // If lecturer_id is empty string or null, unassign
        $lecturerId = empty($validated['lecturer_id']) ? null : $validated['lecturer_id'];
        
        $module->update(['lecturer_id' => $lecturerId]);

        return response()->json([
            'message' => $lecturerId ? 'Lecturer assigned successfully' : 'Lecturer unassigned successfully',
            'module' => $module->load('lecturer')
        ]);
    }

    // Show single module
    public function show(Module $module)
    {
        return $module->load(['subject', 'lecturer', 'classes']);
    }

    // Update module (HOD only)
    public function update(Request $request, Module $module)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string',
            'code' => 'sometimes|string|unique:modules,code,' . $module->id,
            'description' => 'nullable|string',
            'subject_id' => 'sometimes|exists:subjects,id',
            'lecturer_id' => 'nullable|exists:users,id',
        ]);

        $module->update($validated);

        return $module->load(['subject', 'lecturer']);
    }

    // Delete module (HOD only)
    public function destroy(Module $module)
    {
        $module->delete();
        return response()->json(['message' => 'Module deleted successfully']);
    }
}
