<?php

namespace App\Http\Middleware;

use App\Models\User;
use App\Support\JwtService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class JwtAuthenticate
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (! $token) {
            return response()->json(['message' => 'Token not provided'], 401);
        }

        try {
            $payload = app(JwtService::class)->decode($token);
            $userId = $payload['sub'] ?? null;
            $user = $userId ? User::find($userId) : null;

            if (! $user) {
                return response()->json(['message' => 'Invalid token user'], 401);
            }

            $request->setUserResolver(fn () => $user);
        } catch (\Throwable $exception) {
            return response()->json(['message' => 'Invalid or expired token'], 401);
        }

        return $next($request);
    }
}
