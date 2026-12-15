<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StoreSetting extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'shipping_charge' => 'integer',
            'free_shipping_threshold' => 'integer',
            'tax_rate' => 'integer',
            'tax_inclusive' => 'boolean',
            'cod_enabled' => 'boolean',
            'prepaid_enabled' => 'boolean',
            'payment_secret' => 'encrypted',
            'payment_webhook_secret' => 'encrypted',
        ];
    }

    public static function current(): self
    {
        return static::query()->first() ?? static::query()->create([
            'store_name' => 'HimSwad',
            'contact_email' => 'connect@himswad.in',
            'contact_address' => 'Palampur & Kangra Valley, Himachal Pradesh 176061',
            'currency' => 'INR',
            'shipping_charge' => 0,
            'free_shipping_threshold' => 1200,
            'tax_rate' => 0,
            'tax_inclusive' => true,
            'cod_enabled' => true,
            'prepaid_enabled' => false,
            'delivery_days' => '3–5 days',
        ]);
    }

    public function publicPayload(): array
    {
        return [
            'store_name' => $this->store_name,
            'contact_email' => $this->contact_email,
            'contact_phone' => $this->contact_phone,
            'contact_address' => $this->contact_address,
            'currency' => $this->currency,
            'shipping_charge' => $this->shipping_charge,
            'free_shipping_threshold' => $this->free_shipping_threshold,
            'tax_rate' => $this->tax_rate,
            'tax_inclusive' => $this->tax_inclusive,
            'cod_enabled' => $this->cod_enabled,
            'prepaid_enabled' => $this->prepaid_enabled,
            'payment_provider' => $this->prepaid_enabled ? $this->payment_provider : null,
            'payment_key' => $this->prepaid_enabled ? $this->payment_key : null,
            'delivery_note' => $this->delivery_note,
            'delivery_days' => $this->delivery_days,
            'logo_url' => $this->logo_url,
            'footer_logo_url' => $this->footer_logo_url,
            'favicon_url' => $this->favicon_url,
        ];
    }
}
