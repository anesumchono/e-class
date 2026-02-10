<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Add new fields for staff
            $table->string('id_number')->nullable()->unique()->after('student_id');
            $table->string('faculty')->nullable()->after('ec_number');
            
            // Drop the unique constraint from ec_number if it exists
            // We'll add a composite unique constraint instead
        });
        
        // Drop unique constraint from ec_number
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['ec_number']);
        });
        
        // Add composite unique constraint for ec_number + faculty
        Schema::table('users', function (Blueprint $table) {
            $table->unique(['ec_number', 'faculty'], 'ec_faculty_unique');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Drop composite unique constraint
            $table->dropUnique('ec_faculty_unique');
            
            // Re-add unique constraint to ec_number
            $table->unique('ec_number');
            
            // Drop new columns
            $table->dropColumn(['id_number', 'faculty']);
        });
    }
};
