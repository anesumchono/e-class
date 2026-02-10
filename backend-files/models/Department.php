<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Department extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'hod_id',
    ];

    // Relationships
    public function hod()
    {
        return $this->belongsTo(User::class, 'hod_id');
    }

    public function subjects()
    {
        return $this->hasMany(Subject::class);
    }
}
