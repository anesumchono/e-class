<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('test_submissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('test_id')->constrained()->onDelete('cascade');
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->json('answers'); // [{question_id: 1, answer: "answer"}]
            $table->timestamp('submitted_at')->useCurrent();
            $table->integer('score')->nullable();
            $table->timestamp('graded_at')->nullable();
            $table->timestamps();
            
            // One submission per student per test
            $table->unique(['test_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('test_submissions');
    }
};
