<?php

use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Api\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\UploadController as AdminUploadController;
use App\Http\Controllers\Api\Admin\BannerController as AdminBannerController;
use App\Http\Controllers\Api\Admin\CouponController as AdminCouponController;
use App\Http\Controllers\Api\Admin\CustomerController as AdminCustomerController;
use App\Http\Controllers\Api\Admin\HomepageBlockController as AdminHomepageBlockController;
use App\Http\Controllers\Api\Admin\HomepageSectionController as AdminHomepageSectionController;
use App\Http\Controllers\Api\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Api\Admin\SettingsController as AdminSettingsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\StorefrontController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    DB::connection()->getPdo();

    return [
        'app' => config('app.name'),
        'database' => config('database.default'),
    ];
});

Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{category:slug}', [CategoryController::class, 'show']);
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{product:slug}', [ProductController::class, 'show']);
Route::get('/storefront', [StorefrontController::class, 'show']);
Route::post('/coupons/quote', [StorefrontController::class, 'quoteCoupon']);

Route::post('/carts', [CartController::class, 'store']);
Route::get('/carts/{cart:token}', [CartController::class, 'show']);
Route::post('/carts/{cart:token}/items', [CartController::class, 'storeItem']);
Route::patch('/carts/{cart:token}/items/{item}', [CartController::class, 'updateItem']);
Route::delete('/carts/{cart:token}/items/{item}', [CartController::class, 'destroyItem']);
Route::post('/carts/{cart:token}/coupon', [CartController::class, 'applyCoupon']);
Route::delete('/carts/{cart:token}/coupon', [CartController::class, 'removeCoupon']);

Route::post('/orders', [OrderController::class, 'store']);
Route::post('/payments/razorpay/verify', [PaymentController::class, 'verifyRazorpay']);

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::apiResource('addresses', AddressController::class)->except(['show']);
});

Route::post('/admin/login', [AdminAuthController::class, 'login']);

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('me', [AdminAuthController::class, 'me']);
    Route::post('logout', [AdminAuthController::class, 'logout']);
    Route::get('dashboard', AdminDashboardController::class);
    Route::post('uploads', AdminUploadController::class);
    Route::apiResource('categories', AdminCategoryController::class)->except(['show']);
    Route::post('products/{product}/duplicate', [AdminProductController::class, 'duplicate']);
    Route::apiResource('products', AdminProductController::class);
    Route::get('orders', [AdminOrderController::class, 'index']);
    Route::get('orders/{order}', [AdminOrderController::class, 'show']);
    Route::patch('orders/{order}', [AdminOrderController::class, 'update']);
    Route::get('customers', [AdminCustomerController::class, 'index']);
    Route::get('customers/{customer}', [AdminCustomerController::class, 'show']);
    Route::apiResource('coupons', AdminCouponController::class)->except(['show']);
    Route::apiResource('banners', AdminBannerController::class)->except(['show']);
    Route::get('homepage-sections', [AdminHomepageSectionController::class, 'index']);
    Route::patch('homepage-sections/{homepageSection}', [AdminHomepageSectionController::class, 'update']);
    Route::get('homepage-blocks', [AdminHomepageBlockController::class, 'index']);
    Route::post('homepage-blocks', [AdminHomepageBlockController::class, 'store']);
    Route::put('homepage-blocks/{homepageBlock}', [AdminHomepageBlockController::class, 'update']);
    Route::delete('homepage-blocks/{homepageBlock}', [AdminHomepageBlockController::class, 'destroy']);
    Route::get('settings', [AdminSettingsController::class, 'show']);
    Route::put('settings', [AdminSettingsController::class, 'update']);
});
