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

        $data = $this->validatedData($request);
        $data = $this->applyImageUpload($request, $data);

        $result = Result::create([
            ...$data,
            'created_by' => $user->id,
        ]);

        return response()->json($result, 201);
    }

    public function update(Request $request, Result $result)
    {
        $this->ensureAdmin($request);

        $data = $this->validatedData($request, true);
        $data = $this->applyImageUpload($request, $data);

        $result->update($data);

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
            'slug' => [
                $isUpdate ? 'sometimes' : 'required',
                'string',
                'max:255',
                $isUpdate
                    ? 'unique:results,slug,' . $request->route('result')?->id
                    : 'unique:results,slug',
            ],
            'title' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:255'],
            'description' => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:5000'],
            'image' => 'nullable|string|max:255',
            'image_file' => [
                $isUpdate ? 'sometimes' : 'nullable',
                'nullable',
                'file',
                'image',
                'max:4096',
            ],
        ]);
    }

    private function applyImageUpload(Request $request, array $data): array
    {
        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('uploads/results', 'public');
            $data['image'] = '/storage/' . ltrim($path, '/');
        }

        unset($data['image_file']);
        return $data;
    }

    private function ensureAdmin(Request $request)
    {
        $user = $request->user();
        abort_if(! $user || $user->role !== 'admin', 403, 'Admin access required');

        return $user;
    }
}
