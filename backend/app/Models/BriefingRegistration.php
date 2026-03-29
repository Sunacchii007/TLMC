<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BriefingRegistration extends Model
{
    protected $fillable = [
        'reference_code',
        'user_id',
        'program_slug',
        'seminar_title',
        'city',
        'starts_on',
        'ends_on',
        'fee_text',
        'attendees_count',
        'status',
        'attendees',
        'billing',
        'terms_accepted',
        'completed_at',
    ];

    protected $hidden = [
        'user_id',
    ];

    protected function casts(): array
    {
        return [
            'starts_on' => 'date',
            'ends_on' => 'date',
            'attendees_count' => 'integer',
            'attendees' => 'array',
            'billing' => 'array',
            'terms_accepted' => 'boolean',
            'completed_at' => 'datetime',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
