<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Program extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'category',
        'image',
        'summary',
        'audience',
        'duration',
        'format',
        'outcomes',
        'curriculum',
        'delivery',
    ];

    protected function casts(): array
    {
        return [
            'outcomes' => 'array',
            'curriculum' => 'array',
            'delivery' => 'array',
        ];
    }
}
