<?php

namespace App\Http\Controllers;

use App\Models\Program;
use App\Models\Result;
use App\Models\Testimonial;
use App\Models\User;

class DashboardController extends Controller
{
    public function overview()
    {
        return response()->json([
            'stats' => [
                'users' => User::count(),
                'programs' => Program::count(),
                'testimonials' => Testimonial::count(),
                'results' => Result::count(),
            ],
            'latest' => [
                'users' => User::query()->latest()->take(5)->get(['id', 'first_name', 'last_name', 'email', 'role', 'created_at']),
                'results' => Result::query()->latest()->take(5)->get(['id', 'title', 'image', 'created_at']),
            ],
        ]);
    }
}
