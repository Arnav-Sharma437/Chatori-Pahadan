<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProductController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $products = Product::query()
            ->visible()
            ->with(['category', 'variants', 'images'])
            ->filtered($request)
            ->paginate($request->integer('per_page', 12))
            ->withQueryString();

        return ProductResource::collection($products);
    }

    public function show(Product $product): ProductResource
    {
        abort_unless(
            $product->status === 'active' && $product->category?->is_active,
            404
        );

        $product->load(['category', 'variants', 'images', 'reviews']);

        return new ProductResource($product);
    }
}
