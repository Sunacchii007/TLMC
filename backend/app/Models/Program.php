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
        'is_upcoming',
        'upcoming_city',
        'upcoming_venue',
        'upcoming_starts_on',
        'upcoming_ends_on',
        'upcoming_fee_text',
    ];

    protected function casts(): array
    {
        return [
            'outcomes' => 'array',
            'curriculum' => 'array',
            'delivery' => 'array',
            'is_upcoming' => 'boolean',
            'upcoming_starts_on' => 'date',
            'upcoming_ends_on' => 'date',
        ];
    }
}
