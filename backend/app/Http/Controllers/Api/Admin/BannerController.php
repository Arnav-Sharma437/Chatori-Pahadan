<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

class BannerController extends Controller
{
    public function index(): array
    {
        return [
            'data' => Banner::query()->orderBy('sort_order')->orderBy('id')->get(),
        ];
    }

    public function store(Request $request): JsonResource
    {
        return JsonResource::make(Banner::query()->create($this->validated($request)));
    }

    public function update(Request $request, Banner $banner): JsonResource
    {
        $banner->update($this->validated($request));

        return JsonResource::make($banner->refresh());
    }

    public function destroy(Banner $banner): Response
    {
        $banner->delete();

        return response()->noContent();
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'placement' => ['required', Rule::in(Banner::PLACEMENTS)],
            'heading' => ['nullable', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'cta_text' => ['nullable', 'string', 'max:80'],
            'cta_link' => ['nullable', 'string', 'max:255'],
            'desktop_image' => ['required', 'string', 'max:2048'],
            'mobile_image' => ['nullable', 'string', 'max:2048'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_visible' => ['sometimes', 'boolean'],
        ]);
    }
}
