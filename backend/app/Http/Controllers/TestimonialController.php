<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonials = Testimonial::query()
            ->with('client:id,first_name,last_name,email')
            ->latest()
            ->get();

        return response()->json($testimonials);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'description' => 'required|string|max:3000',
            'client_id' => 'nullable|integer|exists:users,id',
        ]);

        $user = $request->user();

        $testimonial = Testimonial::create([
            'client_id' => ($user->role === 'admin' && isset($data['client_id'])) ? $data['client_id'] : $user->id,
            'description' => $data['description'],
        ]);

        return response()->json($testimonial->load('client:id,first_name,last_name,email'), 201);
    }

    public function update(Request $request, Testimonial $testimonial)
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'description' => 'sometimes|string|max:3000',
            'client_id' => 'sometimes|integer|exists:users,id',
        ]);

        $testimonial->update($data);

        return response()->json($testimonial->load('client:id,first_name,last_name,email'));
    }

    public function destroy(Request $request, Testimonial $testimonial)
    {
        $this->ensureAdmin($request);
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted']);
    }

    private function ensureAdmin(Request $request): void
    {
        $user = $request->user();
        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');
    }
}
