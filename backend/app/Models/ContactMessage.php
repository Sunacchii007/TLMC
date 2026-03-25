<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'company',
        'budget',
        'country',
        'details',
        'marketing_opt_in',
        'is_read',
        'read_at',
    ];

    protected function casts(): array
    {
        return [
            'marketing_opt_in' => 'boolean',
            'is_read' => 'boolean',
            'read_at' => 'datetime',
        ];
    }
}
