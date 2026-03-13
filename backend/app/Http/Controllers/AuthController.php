<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\JwtService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'role' => 'nullable|string|in:client,admin',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email|unique:users,email',
            'country' => 'required|string|max:100',
            'password' => 'required|string|min:8|confirmed',
            'programs_chosen' => 'nullable|array',
            'programs_chosen.*' => 'string|max:150',
        ]);

        $user = User::create([
            'role' => $data['role'] ?? 'client',
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'email' => $data['email'],
            'country' => $data['country'],
            'password' => $data['password'],
            'programs_chosen' => $data['programs_chosen'] ?? [],
        ]);

        $token = app(JwtService::class)->encode($this->payload($user));

        return response()->json($this->tokenResponse($token, $user), 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = app(JwtService::class)->encode($this->payload($user));

        return response()->json($this->tokenResponse($token, $user));
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    public function updateMe(Request $request)
    {
        $user = $request->user();

        $data = $request->validate([
            'first_name' => 'sometimes|string|max:100',
            'last_name' => 'sometimes|string|max:100',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'country' => 'sometimes|string|max:100',
            'password' => 'nullable|string|min:8|confirmed',
            'programs_chosen' => 'sometimes|array',
            'programs_chosen.*' => 'string|max:150',
        ]);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        $user->update($data);
        $user->refresh();

        $token = app(JwtService::class)->encode($this->payload($user));

        return response()->json($this->tokenResponse($token, $user));
    }

    public function logout()
    {
        return response()->json(['message' => 'Logged out successfully']);
    }

    public function refresh(Request $request)
    {
        $token = app(JwtService::class)->encode($this->payload($request->user()));

        return response()->json($this->tokenResponse($token));
    }

    private function tokenResponse(string $token, ?User $user = null): array
    {
        return [
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => 3600,
            'user' => $user,
        ];
    }

    private function payload(User $user): array
    {
        $now = time();

        return [
            'iss' => config('app.url', 'laravel-api'),
            'sub' => $user->id,
            'email' => $user->email,
            'role' => $user->role,
            'iat' => $now,
            'exp' => $now + 3600,
        ];
    }
}
