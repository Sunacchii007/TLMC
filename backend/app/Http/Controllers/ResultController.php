<?php

namespace App\Http\Controllers;

use App\Models\Result;
use Illuminate\Http\Request;

class ResultController extends Controller
{
    public function index()
    {
        return response()->json(Result::query()->latest()->get());
    }

    public function show(Result $result)
    {
        return response()->json($result);
    }

    public function store(Request $request)
    {
        $user = $this->ensureAdmin($request);

        $result = Result::create([
            ...$this->validatedData($request),
            'created_by' => $user->id,
        ]);

        return response()->json($result, 201);
    }

    public function update(Request $request, Result $result)
    {
        $this->ensureAdmin($request);
        $result->update($this->validatedData($request, true));

        return response()->json($result);
    }

    public function destroy(Request $request, Result $result)
    {
        $this->ensureAdmin($request);
        $result->delete();

        return response()->json(['message' => 'Result deleted']);
    }

    private function validatedData(Request $request, bool $isUpdate = false): array
    {
        return $request->validate([
            'title' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:255'],
            'description' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:5000'],
            'image' => 'nullable|string|max:255',
        ]);
    }

    private function ensureAdmin(Request $request)
    {
        $user = $request->user();
        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');

        return $user;
    }
}
