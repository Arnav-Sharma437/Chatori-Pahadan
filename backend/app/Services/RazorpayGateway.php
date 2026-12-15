<?php

namespace App\Services;

use App\Models\Order;
use App\Models\StoreSetting;
use Illuminate\Support\Facades\Http;

class RazorpayGateway
{
    public function createOrder(Order $order, StoreSetting $settings): array
    {
        $secret = $settings->payment_secret;
        $key = $settings->payment_key;

        if (blank($key) || blank($secret)) {
            abort(422, 'Razorpay is not configured.');
        }

        $amount = $order->total * 100;
        $response = Http::withBasicAuth($key, $secret)
            ->acceptJson()
            ->post('https://api.razorpay.com/v1/orders', [
                'amount' => $amount,
                'currency' => 'INR',
                'receipt' => $order->order_number,
                'payment_capture' => 1,
            ]);

        if (! $response->successful() || blank($response->json('id'))) {
            abort(422, 'Razorpay did not accept this order. Payment was not collected.');
        }

        return [
            'key' => $key,
            'order_id' => $response->json('id'),
            'amount' => $amount,
            'currency' => 'INR',
        ];
    }

    public function assertCaptured(Order $order, string $paymentId, string $razorpayOrderId, string $signature): void
    {
        $settings = StoreSetting::current();
        $secret = $settings->payment_secret;

        if (blank($secret) || blank($settings->payment_key)) {
            abort(422, 'Razorpay is not configured.');
        }

        $expected = hash_hmac('sha256', $razorpayOrderId.'|'.$paymentId, $secret);

        if (! hash_equals($expected, $signature)) {
            abort(422, 'The Razorpay signature does not match this order.');
        }

        if ($order->payment_reference !== $razorpayOrderId) {
            abort(422, 'This payment does not belong to the order.');
        }

        $payment = Http::withBasicAuth($settings->payment_key, $secret)
            ->acceptJson()
            ->get('https://api.razorpay.com/v1/payments/'.$paymentId);

        if (! $payment->successful()) {
            abort(422, 'Razorpay could not confirm this payment.');
        }

        $status = $payment->json('status');
        $amount = (int) $payment->json('amount');
        $remoteOrder = $payment->json('order_id');

        if ($remoteOrder !== $razorpayOrderId || $amount !== $order->total * 100) {
            abort(422, 'The Razorpay payment does not match this order.');
        }

        if ($status === 'authorized') {
            $captured = Http::withBasicAuth($settings->payment_key, $secret)
                ->acceptJson()
                ->post('https://api.razorpay.com/v1/payments/'.$paymentId.'/capture', [
                    'amount' => $amount,
                    'currency' => 'INR',
                ]);

            if (! $captured->successful() || $captured->json('status') !== 'captured') {
                abort(422, 'Razorpay did not capture this payment.');
            }

            return;
        }

        if ($status !== 'captured') {
            abort(422, 'Razorpay has not captured this payment.');
        }
    }
}
