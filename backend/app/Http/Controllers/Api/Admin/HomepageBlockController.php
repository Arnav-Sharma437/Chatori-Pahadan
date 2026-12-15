<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\HomepageBlock;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class HomepageBlockController extends Controller
{
    public function index(): array
    {
        return [
            'data' => HomepageBlock::query()->orderBy('sort_order')->orderBy('id')->get(),
        ];
    }

    public function store(Request $request): array
    {
        $block = HomepageBlock::query()->create($this->validated($request));

        return ['data' => $block];
    }

    public function update(Request $request, HomepageBlock $homepageBlock): array
    {
        $homepageBlock->update($this->validated($request));

        return ['data' => $homepageBlock->refresh()];
    }

    public function destroy(HomepageBlock $homepageBlock): Response
    {
        $homepageBlock->delete();

        return response()->noContent();
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'string', 'max:2048'],
            'cta_text' => ['nullable', 'string', 'max:80'],
            'cta_link' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_visible' => ['sometimes', 'boolean'],
        ]);
    }
}
