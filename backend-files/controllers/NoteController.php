<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    // Get notes by class
    public function byClass($classId)
    {
        return Note::where('class_id', $classId)
            ->orderBy('created_at', 'desc')
            ->get();
    }

    // Get single note
    public function show(Note $note)
    {
        return $note->load('class');
    }

    // Create note (Lecturer only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'class_id' => 'required|exists:classes,id',
            'title' => 'required|string',
            'content' => 'required|string',
            'file_url' => 'nullable|string',
        ]);

        return Note::create($validated);
    }

    // Update note (Lecturer only)
    public function update(Request $request, Note $note)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'content' => 'sometimes|string',
            'file_url' => 'nullable|string',
        ]);

        $note->update($validated);

        return $note;
    }

    // Delete note
    public function destroy(Note $note)
    {
        $note->delete();
        return response()->json(['message' => 'Note deleted successfully']);
    }
}
