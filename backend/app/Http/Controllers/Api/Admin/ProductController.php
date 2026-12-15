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
            ->with(['category', 'variants', 'images']);

        $search = $request->string('q')->trim()->toString();
        if ($search !== '') {
            $products->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $products->where('status', $request->string('status')->toString());
        }

        if ($request->filled('category')) {
            $category = $request->string('category')->toString();
            $products->whereHas('category', fn ($query) => $query->where('slug', $category));
        }

        if ($request->boolean('featured')) {
            $products->where('is_featured', true);
        }

        $products = match ($request->string('sort')->toString()) {
            'name' => $products->orderBy('name'),
            'stock' => $products->orderBy('stock_quantity'),
            'oldest' => $products->orderBy('id'),
            default => $products->latest(),
        };

        return ProductResource::collection(
            $products->paginate($request->integer('per_page', 12))->withQueryString()
        );
    }

    public function duplicate(Product $product): ProductResource
    {
        return new ProductResource($this->catalog->duplicate($product));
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
