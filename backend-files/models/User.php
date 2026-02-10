<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'student_id',
        'id_number',
        'ec_number',
        'faculty',
        'name',
        'email',
        'password',
        'role',
        'department',
        'avatar',
        'date_of_birth',
        'intake',
        'is_registered',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // Relationships
    public function hodDepartment()
    {
        return $this->hasOne(Department::class, 'hod_id');
    }

    public function modules()
    {
        return $this->hasMany(Module::class, 'lecturer_id');
    }

    public function classes()
    {
        return $this->hasMany(ClassModel::class, 'lecturer_id');
    }

    public function enrollments()
    {
        return $this->hasMany(ClassEnrollment::class, 'student_id');
    }

    public function submissions()
    {
        return $this->hasMany(AssignmentSubmission::class, 'student_id');
    }

    public function testSubmissions()
    {
        return $this->hasMany(TestSubmission::class, 'student_id');
    }
}
