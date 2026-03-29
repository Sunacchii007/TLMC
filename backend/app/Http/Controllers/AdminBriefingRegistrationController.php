<?php

namespace App\Http\Controllers;

use App\Models\BriefingRegistration;
use App\Models\User;
use Illuminate\Http\Request;

class AdminBriefingRegistrationController extends Controller
{
    public function index(Request $request)
    {
        $this->ensureAdmin($request);

        $limit = (int) $request->query('limit', 200);
        $limit = max(1, min(500, $limit));

        $items = BriefingRegistration::query()
            ->with(['user:id,role,first_name,last_name,email,country'])
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get();

        return response()->json($items);
    }

    public function show(Request $request, BriefingRegistration $briefingRegistration)
    {
        $this->ensureAdmin($request);

        $briefingRegistration->load(['user:id,role,first_name,last_name,email,country']);

        return response()->json($briefingRegistration);
    }

    private function ensureAdmin(Request $request): ?User
    {
        $user = $request->user();
        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');
        return $user;
    }
}
