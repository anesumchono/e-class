<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('student_id')->nullable()->unique(); // For students only
            $table->string('id_number')->nullable()->unique(); // National ID for staff
            $table->string('ec_number')->nullable(); // For lecturers, HODs, librarians (not unique, combined with faculty)
            $table->string('faculty')->nullable(); // Faculty/Department for staff
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->enum('role', ['hod', 'lecturer', 'student', 'librarian']);
            $table->string('department')->nullable();
            $table->string('avatar')->nullable();
            
            // Student-specific fields
            $table->date('date_of_birth')->nullable(); // Student's date of birth
            $table->string('intake')->nullable(); // e.g., "2024 Intake", "January 2024"
            $table->boolean('is_registered')->default(false); // Track if student completed registration
            
            $table->rememberToken();
            $table->timestamps();
            
            // Unique constraint for EC Number + Faculty combination
            $table->unique(['ec_number', 'faculty'], 'ec_faculty_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
