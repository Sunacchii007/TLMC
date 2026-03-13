<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use Notifiable;

    protected $fillable = [
        'role',
        'first_name',
        'last_name',
        'email',
        'country',
        'password',
        'programs_chosen',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'programs_chosen' => 'array',
        ];
    }

    public function testimonials()
    {
        return $this->hasMany(Testimonial::class, 'client_id');
    }

    public function results()
    {
        return $this->hasMany(Result::class, 'created_by');
    }
}
