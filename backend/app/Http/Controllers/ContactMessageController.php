<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Http\Request;

class ContactMessageController extends Controller
{
    public function index(Request $request)
    {
        $this->ensureAdmin($request);

        $query = ContactMessage::query()->latest();

        $unread = $request->boolean('unread');
        if ($unread) {
            $query->where('is_read', false);
        }

        $limit = (int) $request->query('limit', 0);
        if ($limit > 0) {
            $limit = max(1, min($limit, 50));
            $query->limit($limit);
        }

        return response()->json($query->get());
    }

    public function show(Request $request, ContactMessage $contactMessage)
    {
        $this->ensureAdmin($request);
        return response()->json($contactMessage);
    }

    public function unreadCount(Request $request)
    {
        $this->ensureAdmin($request);

        return response()->json([
            'unread' => ContactMessage::query()->where('is_read', false)->count(),
        ]);
    }

    public function markRead(Request $request, ContactMessage $contactMessage)
    {
        $this->ensureAdmin($request);

        if (! $contactMessage->is_read) {
            $contactMessage->forceFill([
                'is_read' => true,
                'read_at' => now(),
            ])->save();
        }

        return response()->json($contactMessage);
    }

    public function markUnread(Request $request, ContactMessage $contactMessage)
    {
        $this->ensureAdmin($request);

        if ($contactMessage->is_read) {
            $contactMessage->forceFill([
                'is_read' => false,
                'read_at' => null,
            ])->save();
        }

        return response()->json($contactMessage);
    }

    public function destroy(Request $request, ContactMessage $contactMessage)
    {
        $this->ensureAdmin($request);

        $contactMessage->delete();

        return response()->json(['message' => 'Message deleted']);
    }

    private function ensureAdmin(Request $request): ?User
    {
        $user = $request->user();

        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');

        return $user;
    }
}
