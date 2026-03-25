<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    public function index(Request $request)
    {
        $this->ensureAdmin($request);

        return response()->json(
            User::query()
                ->latest()
                ->get(['id', 'role', 'first_name', 'last_name', 'email', 'country', 'programs_chosen', 'created_at', 'updated_at'])
        );
    }

    public function show(Request $request, User $user)
    {
        $this->ensureAdmin($request);

        return response()->json($user);
    }

    public function update(Request $request, User $user)
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'role' => 'sometimes|string|in:client,admin',
            'first_name' => 'sometimes|string|max:100',
            'last_name' => 'sometimes|string|max:100',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'country' => 'sometimes|string|max:100',
            'password' => 'nullable|string|min:8|confirmed',
            'programs_chosen' => 'sometimes|array',
            'programs_chosen.*' => 'string|max:150',
        ]);

        if (array_key_exists('password', $data) && empty($data['password'])) {
            unset($data['password']);
        }

        $user->update($data);
        $user->refresh();

        return response()->json($user);
    }

    public function destroy(Request $request, User $user)
    {
        $admin = $this->ensureAdmin($request);

        abort_if($admin && $user->id === $admin->id, 422, 'You cannot delete your own account');

        $user->delete();

        return response()->json(['message' => 'User deleted']);
    }

    private function ensureAdmin(Request $request): ?User
    {
        $user = $request->user();

        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');

        return $user;
    }
}
