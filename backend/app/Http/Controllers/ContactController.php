<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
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
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'budget' => 'required|string|max:80',
            'country' => 'required|string|max:120',
            'details' => 'required|string|min:10|max:10000',
            'marketing_opt_in' => 'sometimes|boolean',
        ]);

        $message = ContactMessage::create([
            ...$validated,
            'marketing_opt_in' => (bool) ($validated['marketing_opt_in'] ?? false),
            'is_read' => false,
            'read_at' => null,
        ]);

        return response()->json([
            'message' => 'Message received successfully',
            'data' => $message,
        ], 201);
    }
}
