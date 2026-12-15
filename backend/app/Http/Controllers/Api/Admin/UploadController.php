<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class UploadController extends Controller
{
    public function __invoke(Request $request): array
    {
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
