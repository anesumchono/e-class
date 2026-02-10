<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'identifier' => 'required|string', // Can be student_id or ec_number
            'password' => 'required|string',
            'faculty' => 'nullable|string', // Required for staff login
        ]);

        $user = null;

        // Check if it's a student (student_id format)
        if (preg_match('/^STU\d+$/i', $request->identifier)) {
            $user = User::where('student_id', $request->identifier)
                ->where('role', 'student')
                ->first();
                
            if (!$user) {
                return response()->json([
                    'message' => 'Student not found. Please register first.',
                    'error_type' => 'student_not_found'
                ], 404);
            }
        } else {
            // Staff login (HOD, Lecturer, Librarian) - requires EC number + Faculty
            if (!$request->faculty) {
                return response()->json([
                    'message' => 'Faculty is required for staff login.',
                    'error_type' => 'faculty_required'
                ], 422);
            }

            // Case-insensitive search for EC number and Faculty
            $user = User::whereRaw('LOWER(ec_number) = ?', [strtolower($request->identifier)])
                ->whereRaw('LOWER(faculty) = ?', [strtolower($request->faculty)])
                ->whereIn('role', ['hod', 'lecturer', 'librarian'])
                ->first();

            if (!$user) {
                return response()->json([
                    'message' => 'Staff member not found. Please check your EC number and faculty, or register first.',
                    'error_type' => 'staff_not_found'
                ], 404);
            }
        }

        // Check if student has completed registration
        if ($user->role === 'student' && !$user->is_registered) {
            return response()->json([
                'message' => 'Please complete your registration first.',
                'error_type' => 'registration_incomplete',
                'user_id' => $user->id
            ], 403);
        }

        // Check password
        if (!Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'The provided password is incorrect.',
                'error_type' => 'invalid_password'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:hod,lecturer,student,librarian',
            
            // Student fields
            'student_id' => 'required_if:role,student|nullable|string|unique:users',
            'date_of_birth' => 'required_if:role,student|nullable|date',
            'intake' => 'required_if:role,student|nullable|string',
            'department' => 'nullable|string',
            
            // Staff fields
            'id_number' => 'required_unless:role,student|nullable|string|unique:users',
            'ec_number' => 'required_unless:role,student|nullable|string',
            'faculty' => 'required_unless:role,student|nullable|string',
        ]);

        // Validate role-specific requirements
        if ($request->role === 'student') {
            if (!$request->student_id) {
                return response()->json(['message' => 'Student ID is required for students'], 422);
            }
        } else {
            if (!$request->id_number || !$request->ec_number || !$request->faculty) {
                return response()->json(['message' => 'ID Number, EC Number, and Faculty are required for staff'], 422);
            }
            
            // Check if EC number + Faculty combination already exists (case-insensitive)
            $exists = User::whereRaw('LOWER(ec_number) = ?', [strtolower($request->ec_number)])
                ->whereRaw('LOWER(faculty) = ?', [strtolower($request->faculty)])
                ->exists();
                
            if ($exists) {
                return response()->json(['message' => 'This EC Number and Faculty combination already exists'], 422);
            }
        }

        $user = User::create([
            'student_id' => $request->student_id,
            'id_number' => $request->id_number,
            'ec_number' => $request->ec_number ? strtoupper($request->ec_number) : null, // Store in uppercase
            'faculty' => $request->faculty ? ucwords(strtolower($request->faculty)) : null, // Store in title case
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'department' => $request->department,
            'date_of_birth' => $request->date_of_birth,
            'intake' => $request->intake,
            'is_registered' => true,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
            'message' => 'Registration successful'
        ], 201);
    }

    // Check if student exists by student number
    public function checkStudent(Request $request)
    {
        $request->validate([
            'student_id' => 'required|string',
        ]);

        $student = User::where('student_id', $request->student_id)
            ->where('role', 'student')
            ->first();

        if (!$student) {
            return response()->json([
                'exists' => false,
                'message' => 'Student not found. Please register first.'
            ], 404);
        }

        if (!$student->is_registered) {
            return response()->json([
                'exists' => true,
                'registered' => false,
                'message' => 'Student found but registration incomplete.'
            ]);
        }

        return response()->json([
            'exists' => true,
            'registered' => true,
            'message' => 'Student found and registered.'
        ]);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }
}
