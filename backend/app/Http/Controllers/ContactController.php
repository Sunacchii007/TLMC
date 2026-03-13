<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Handle contact form submission
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'message' => 'required|string',
        ]);

        // TODO: Save to database or send email
        // Mail::send('emails.contact', $validated, ...);

        return response()->json([
            'message' => 'Message received successfully',
            'data' => $validated,
        ], 201);
    }
}
