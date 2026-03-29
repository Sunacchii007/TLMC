<?php

namespace App\Http\Controllers;

use App\Models\Program;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    public function index()
    {
        return response()->json(Program::query()->latest()->get());
    }

    public function show(Program $program)
    {
        return response()->json($program);
    }

    public function store(Request $request)
    {
        $this->ensureAdmin($request);

        $data = $this->validatedData($request);
        $data = $this->applyImageUpload($request, $data);

        $program = Program::create($data);

        return response()->json($program, 201);
    }

    public function update(Request $request, Program $program)
    {
        $this->ensureAdmin($request);

        $data = $this->validatedData($request, true);
        $data = $this->applyImageUpload($request, $data);

        $program->update($data);

        return response()->json($program);
    }

    public function destroy(Request $request, Program $program)
    {
        $this->ensureAdmin($request);
        $program->delete();

        return response()->json(['message' => 'Program deleted']);
    }

    private function validatedData(Request $request, bool $isUpdate = false): array
    {
        $baseSlugRule = $isUpdate
            ? 'sometimes|string|max:180|unique:programs,slug,' . $request->route('program')->id
            : 'required|string|max:180|unique:programs,slug';

        return $request->validate([
            'slug' => $baseSlugRule,
            'title' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:255'],
            'category' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:120'],
            'image' => 'nullable|string|max:255',
            'image_file' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'nullable',
                'file',
                'image',
                'max:4096',
            ],
            'summary' => 'nullable|string',
            'audience' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:100',
            'format' => 'nullable|string|max:120',
            'outcomes' => 'nullable|array',
            'outcomes.*' => 'string',
            'curriculum' => 'nullable|array',
            'curriculum.*' => 'string',
            'delivery' => 'nullable|array',
            'delivery.*' => 'string',

            'is_upcoming' => [$isUpdate ? 'sometimes' : 'nullable', 'boolean'],
            'upcoming_city' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'required_if:is_upcoming,1',
                'string',
                'max:120',
            ],
            'upcoming_venue' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'required_if:is_upcoming,1',
                'string',
                'max:255',
            ],
            'upcoming_starts_on' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'required_if:is_upcoming,1',
                'date',
            ],
            'upcoming_ends_on' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'required_if:is_upcoming,1',
                'date',
                'after_or_equal:upcoming_starts_on',
            ],
            'upcoming_fee_text' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'required_if:is_upcoming,1',
                'string',
                'max:120',
            ],
        ]);
    }

    private function applyImageUpload(Request $request, array $data): array
    {
        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('uploads/programs', 'public');
            $data['image'] = '/storage/' . ltrim($path, '/');
        }

        unset($data['image_file']);
        return $data;
    }

    private function ensureAdmin(Request $request): void
    {
        $user = $request->user();

        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');
    }
}
