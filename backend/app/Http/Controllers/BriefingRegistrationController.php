<?php

namespace App\Http\Controllers;

use App\Models\BriefingRegistration;
use App\Models\Program;
use App\Models\User;
use App\Support\JwtService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BriefingRegistrationController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'program_slug' => 'nullable|string|max:255',
            'seminar_title' => 'required|string|max:255',
            'city' => 'required|string|max:120',
            'starts_on' => 'required|date',
            'ends_on' => 'required|date|after_or_equal:starts_on',
            'fee_text' => 'required|string|max:120',
            'attendees_count' => 'required|integer|min:1|max:50',
        ]);

        $data['reference_code'] = $this->generateReferenceCode();
        $data['status'] = 'started';
        $data['terms_accepted'] = false;

        $user = $this->resolveOptionalUser($request);
        if ($user) {
            $data['user_id'] = $user->id;
        }

        $registration = BriefingRegistration::query()->create($data);

        return response()->json([
            'registration_id' => $registration->id,
            'reference_code' => $registration->reference_code,
            'data' => $registration,
        ], 201);
    }

    public function show(Request $request, BriefingRegistration $briefingRegistration)
    {
        $code = (string) ($request->query('code') ?? $request->query('reference_code') ?? '');
        $code = trim($code);

        abort_if($code === '' || $briefingRegistration->reference_code !== $code, 404);

        return response()->json($briefingRegistration);
    }

    public function complete(Request $request, BriefingRegistration $briefingRegistration)
    {
        $code = (string) $request->input('reference_code', '');
        $code = trim($code);
        abort_if($code === '' || $briefingRegistration->reference_code !== $code, 404);

        $data = $request->validate([
            'reference_code' => 'required|string',

            'attendees' => 'required|array',
            'attendees.*.prefix' => 'required|string|max:20',
            'attendees.*.first_name' => 'required|string|max:100',
            'attendees.*.last_name' => 'required|string|max:100',
            'attendees.*.position' => 'required|string|max:120',

            'billing_prefix' => 'required|string|max:20',
            'billing_first_name' => 'required|string|max:100',
            'billing_last_name' => 'required|string|max:100',
            'billing_address_1' => 'required|string|max:255',
            'billing_address_2' => 'nullable|string|max:255',
            'billing_email' => 'required|email|max:255',
            'billing_phone' => 'required|string|max:50',
            'billing_country' => 'required|string|max:100',
            'billing_city' => 'required|string|max:100',
            'billing_company' => 'required|string|max:255',
            'training_purchase_role' => 'required|string|max:120',
            'hear_about_us' => 'required|string|max:120',
            'main_responsibility' => 'required|string|max:120',

            'payment_method' => 'required|string|in:bank_transfer',
            'terms_accepted' => 'accepted',
            'captcha' => 'required|string|max:32',
        ]);

        $expected = (int) $briefingRegistration->attendees_count;
        abort_if(count($data['attendees']) !== $expected, 422, "Attendees must include exactly {$expected} individual(s)");

        $billing = [
            'prefix' => $data['billing_prefix'],
            'first_name' => $data['billing_first_name'],
            'last_name' => $data['billing_last_name'],
            'address_1' => $data['billing_address_1'],
            'address_2' => $data['billing_address_2'] ?? null,
            'email' => $data['billing_email'],
            'phone' => $data['billing_phone'],
            'country' => $data['billing_country'],
            'city' => $data['billing_city'],
            'company' => $data['billing_company'],
            'training_purchase_role' => $data['training_purchase_role'],
            'hear_about_us' => $data['hear_about_us'],
            'main_responsibility' => $data['main_responsibility'],
            'payment_method' => $data['payment_method'],
        ];

        $briefingRegistration->forceFill([
            'attendees' => $data['attendees'],
            'billing' => $billing,
            'terms_accepted' => true,
            'status' => 'completed',
            'completed_at' => now(),
        ])->save();

        $user = $this->resolveOptionalUser($request);
        if ($user) {
            if (! $briefingRegistration->user_id) {
                $briefingRegistration->forceFill(['user_id' => $user->id])->save();
            }

            $this->addProgramToUserProgramsChosen($user, $briefingRegistration);
        }

        return response()->json([
            'message' => 'Registration completed',
            'data' => $briefingRegistration,
        ]);
    }

    private function resolveOptionalUser(Request $request): ?User
    {
        // The briefing endpoints are public, but if a valid Bearer token is sent,
        // associate the registration with that user.
        $token = $request->bearerToken();

        if (! $token) {
            return null;
        }

        try {
            $payload = app(JwtService::class)->decode($token);
            $userId = $payload['sub'] ?? null;
            $user = $userId ? User::find($userId) : null;

            return $user ?: null;
        } catch (\Throwable $exception) {
            // Ignore invalid tokens for public endpoints.
            return null;
        }
    }

    private function addProgramToUserProgramsChosen(User $user, BriefingRegistration $registration): void
    {
        $label = null;

        if ($registration->program_slug) {
            $program = Program::query()->where('slug', $registration->program_slug)->first();
            $label = $program?->title ?: $registration->program_slug;
        }

        $label = $label ?: $registration->seminar_title;

        $existing = is_array($user->programs_chosen) ? $user->programs_chosen : [];
        $existing = array_values(array_filter($existing, fn ($v) => is_string($v) && trim($v) !== ''));

        if (! in_array($label, $existing, true)) {
            $existing[] = $label;
            $user->forceFill(['programs_chosen' => $existing])->save();
        }
    }

    private function generateReferenceCode(): string
    {
        // Short human-friendly reference code (uppercase, no symbols).
        for ($i = 0; $i < 5; $i++) {
            $code = Str::upper(Str::random(8));

            $exists = BriefingRegistration::query()
                ->where('reference_code', $code)
                ->exists();

            if (! $exists) {
                return $code;
            }
        }

        // Extremely unlikely fallback.
        return Str::upper(Str::random(12));
    }
}
