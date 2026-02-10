<?php

namespace App\Http\Controllers;

use App\Models\LibraryResource;
use Illuminate\Http\Request;

class LibraryResourceController extends Controller
{
    public function index()
    {
        return LibraryResource::all();
    }

    public function show(LibraryResource $libraryResource)
    {
        return $libraryResource;
    }

    public function search(Request $request)
    {
        $query = $request->input('q');
        
        return LibraryResource::where('title', 'like', "%{$query}%")
            ->orWhere('author', 'like', "%{$query}%")
            ->orWhere('category', 'like', "%{$query}%")
            ->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'author' => 'required|string',
            'type' => 'required|in:book,journal,thesis,other',
            'category' => 'required|string',
            'available' => 'boolean',
            'file_url' => 'nullable|string',
        ]);

        return LibraryResource::create($validated);
    }

    public function update(Request $request, LibraryResource $libraryResource)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'author' => 'sometimes|string',
            'type' => 'sometimes|in:book,journal,thesis,other',
            'category' => 'sometimes|string',
            'available' => 'boolean',
            'file_url' => 'nullable|string',
        ]);

        $libraryResource->update($validated);

        return $libraryResource;
    }

    public function destroy(LibraryResource $libraryResource)
    {
        $libraryResource->delete();
        return response()->json(['message' => 'Resource deleted successfully']);
    }
}
