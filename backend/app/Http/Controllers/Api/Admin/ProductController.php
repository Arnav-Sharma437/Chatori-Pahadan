<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\ProductCatalog;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class ProductController extends Controller
{
    public function __construct(private readonly ProductCatalog $catalog) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $products = Product::query()
            ->with(['category', 'variants', 'images'])
            ->filtered($request)
            ->paginate($request->integer('per_page', 20));

        return ProductResource::collection($products);
    }

    public function store(Request $request): ProductResource
    {
        $product = $this->catalog->sync($request->validate($this->catalog->rules()));

        return new ProductResource($product);
    }

    public function show(Product $product): ProductResource
    {
        $product->load(['category', 'variants', 'images', 'reviews']);

        return new ProductResource($product);
    }

    public function update(Request $request, Product $product): ProductResource
    {
        $product = $this->catalog->sync(
            $request->validate($this->catalog->rules($product)),
            $product
        );

        return new ProductResource($product);
    }

    public function destroy(Product $product): Response
    {
        $product->delete();

        return response()->noContent();
    }
}
