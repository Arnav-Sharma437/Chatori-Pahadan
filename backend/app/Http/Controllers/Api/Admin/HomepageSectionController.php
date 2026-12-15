<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\HomepageSection;
use Illuminate\Http\Request;

class HomepageSectionController extends Controller
{
    public function index(): array
    {
        return [
            'data' => HomepageSection::query()->orderBy('sort_order')->get(),
        ];
    }

    public function update(Request $request, HomepageSection $homepageSection): array
    {
        $data = $request->validate([
            'title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_visible' => ['sometimes', 'boolean'],
        ]);

        $homepageSection->update($data);

        return ['data' => $homepageSection->refresh()];
    }
}
