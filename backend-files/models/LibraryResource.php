<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LibraryResource extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'type',
        'category',
        'available',
        'file_url',
    ];

    protected $casts = [
        'available' => 'boolean',
    ];
}
