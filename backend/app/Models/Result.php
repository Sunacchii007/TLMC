<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Result extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'description',
        'image',
        'created_by',
    ];

    public function admin()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}

