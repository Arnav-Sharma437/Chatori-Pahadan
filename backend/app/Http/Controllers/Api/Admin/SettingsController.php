<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\StoreSetting;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SettingsController extends Controller
{
    public function show(): array
    {
        $settings = StoreSetting::current();

        return [
            'data' => [
                ...$settings->publicPayload(),
                'payment_key' => $settings->payment_key,
                'payment_provider' => $settings->payment_provider,
                'payment_secret_set' => filled($settings->payment_secret),
                'payment_webhook_secret_set' => filled($settings->payment_webhook_secret),
            ],
        ];
    }

    public function update(Request $request): array
    {
        $settings = StoreSetting::current();
        $data = $request->validate([
            'store_name' => ['required', 'string', 'max:255'],
            'contact_email' => ['nullable', 'email', 'max:255'],
            'contact_phone' => ['nullable', 'string', 'max:30'],
            'contact_address' => ['nullable', 'string', 'max:500'],
            'currency' => ['required', Rule::in(['INR'])],
            'shipping_charge' => ['required', 'integer', 'min:0'],
            'free_shipping_threshold' => ['required', 'integer', 'min:0'],
            'tax_rate' => ['required', 'integer', 'min:0', 'max:100'],
            'tax_inclusive' => ['required', 'boolean'],
            'cod_enabled' => ['required', 'boolean'],
            'prepaid_enabled' => ['required', 'boolean'],
            'payment_provider' => ['nullable', 'string', 'max:50'],
            'payment_key' => ['nullable', 'string', 'max:255'],
            'payment_secret' => ['nullable', 'string', 'max:500'],
            'payment_webhook_secret' => ['nullable', 'string', 'max:500'],
            'delivery_note' => ['nullable', 'string', 'max:255'],
            'delivery_days' => ['nullable', 'string', 'max:80'],
            'logo_url' => ['nullable', 'string', 'max:2048'],
            'footer_logo_url' => ['nullable', 'string', 'max:2048'],
            'favicon_url' => ['nullable', 'string', 'max:2048'],
        ]);

        if ($data['prepaid_enabled'] && strtolower((string) $data['payment_provider']) !== 'razorpay') {
            abort(422, 'Prepaid checkout verifies Razorpay payments. Set the provider to razorpay.');
        }

        if ($data['prepaid_enabled'] && blank($data['payment_provider'])) {
            abort(422, 'Choose a payment provider before enabling prepaid checkout.');
        }

        if ($data['prepaid_enabled'] && blank($data['payment_key'])) {
            abort(422, 'Add the payment publishable key before enabling prepaid checkout.');
        }

        if ($data['prepaid_enabled'] && blank($data['payment_secret'] ?? null) && blank($settings->payment_secret)) {
            abort(422, 'Add the Razorpay key secret before enabling prepaid checkout.');
        }

        if (! $data['cod_enabled'] && ! $data['prepaid_enabled']) {
            abort(422, 'Enable cash on delivery or prepaid checkout.');
        }

        foreach (['payment_secret', 'payment_webhook_secret'] as $secret) {
            if (blank($data[$secret] ?? null)) {
                unset($data[$secret]);
            }
        }

        $settings->update($data);

        return $this->show();
    }
}
