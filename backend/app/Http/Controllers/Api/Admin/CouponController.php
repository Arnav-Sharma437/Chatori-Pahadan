<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\CouponResource;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

class CouponController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return CouponResource::collection(Coupon::query()->orderBy('code')->get());
    }

    public function store(Request $request): CouponResource
    {
        $coupon = Coupon::create($this->validated($request));

        return new CouponResource($coupon);
    }

    public function update(Request $request, Coupon $coupon): CouponResource
    {
        $coupon->update($this->validated($request, $coupon));

        return new CouponResource($coupon->refresh());
    }

    public function destroy(Coupon $coupon): Response
    {
        $coupon->delete();

        return response()->noContent();
    }

    private function validated(Request $request, ?Coupon $coupon = null): array
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:50', Rule::unique('coupons', 'code')->ignore($coupon)],
            'type' => ['required', Rule::in(['percent', 'fixed'])],
            'value' => ['required', 'integer', 'min:1', 'max:100000'],
            'min_subtotal' => ['sometimes', 'integer', 'min:0'],
            'starts_at' => ['nullable', 'date'],
            'expires_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'usage_limit' => ['nullable', 'integer', 'min:1'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        if (($data['type'] ?? null) === 'percent' && $data['value'] > 100) {
            abort(422, 'A percentage discount cannot be more than 100.');
        }

        $data['code'] = strtoupper($data['code']);
        $data['starts_at'] = empty($data['starts_at']) ? null : Carbon::parse($data['starts_at'])->startOfDay();
        $data['expires_at'] = empty($data['expires_at']) ? null : Carbon::parse($data['expires_at'])->endOfDay();

        return $data;
    }
}
