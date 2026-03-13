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

        $program = Program::create($this->validatedData($request));

        return response()->json($program, 201);
    }

    public function update(Request $request, Program $program)
    {
        $this->ensureAdmin($request);

        $program->update($this->validatedData($request, true));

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
        ]);
    }

    private function ensureAdmin(Request $request): void
    {
        $user = $request->user();

        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');
    }
}
