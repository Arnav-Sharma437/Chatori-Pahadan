<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class UploadController extends Controller
{
    public function __invoke(Request $request): array
    {
        if ($request->hasFile('video')) {
            $data = $request->validate([
                'video' => ['required', 'file', 'mimes:mp4,webm,mov', 'max:20480'],
                'folder' => ['sometimes', 'in:products,banners,branding'],
            ]);
            $file = $data['video'];
            $extension = strtolower($file->getClientOriginalExtension() ?: 'mp4');
            if (! in_array($extension, ['mp4', 'webm', 'mov'], true)) {
                abort(422, 'Upload an MP4, WEBM, or MOV video.');
            }
            $name = Str::uuid()->toString().'.'.$extension;
            $folder = $data['folder'] ?? 'products';
            $path = $file->storeAs($folder, $name, 'public');

            return [
                'url' => asset('storage/'.$path),
            ];
        }

        $data = $request->validate([
            'image' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,gif,ico', 'max:4096'],
            'folder' => ['sometimes', 'in:products,banners,branding'],
        ]);

        $file = $data['image'];
        $extension = strtolower($file->getClientOriginalExtension() ?: 'bin');
        if (! in_array($extension, ['jpg', 'jpeg', 'png', 'webp', 'gif', 'ico'], true)) {
            abort(422, 'Upload a JPG, PNG, WEBP, GIF, or ICO image.');
        }

        $name = Str::uuid()->toString().'.'.$extension;
        $folder = $data['folder'] ?? 'products';
        $path = $file->storeAs($folder, $name, 'public');

        return [
            'url' => asset('storage/'.$path),
        ];
    }
}
