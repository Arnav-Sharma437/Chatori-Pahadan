<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Services\RazorpayGateway;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function __construct(private readonly RazorpayGateway $razorpay) {}

    public function verifyRazorpay(Request $request): OrderResource
    {
        $data = $request->validate([
            'order_number' => ['required', 'string'],
            'razorpay_order_id' => ['required', 'string'],
            'razorpay_payment_id' => ['required', 'string'],
            'razorpay_signature' => ['required', 'string'],
        ]);

        $order = DB::transaction(function () use ($data) {
            $order = Order::query()
                ->where('order_number', $data['order_number'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($order->payment_method !== 'prepaid') {
                abort(422, 'This order is not a prepaid order.');
            }

            if ($order->payment_status === 'paid') {
                return $order;
            }

            $this->razorpay->assertCaptured(
                $order,
                $data['razorpay_payment_id'],
                $data['razorpay_order_id'],
                $data['razorpay_signature'],
            );

            $order->update(['payment_status' => 'paid']);
            $order->events()->create([
                'status' => $order->status,
                'note' => 'Razorpay captured payment '.$data['razorpay_payment_id'].'.',
            ]);

            return $order;
        });

        return new OrderResource($order->load(['items', 'events']));
    }
}
