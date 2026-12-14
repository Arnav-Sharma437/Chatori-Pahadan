<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CustomerController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $search = $request->string('q')->trim()->toString();

        $customers = User::query()
            ->where('role', 'customer')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->withCount('orders')
            ->withSum('orders', 'total')
            ->latest()
            ->paginate(20);

        return UserResource::collection($customers);
    }

    public function show(User $customer): UserResource
    {
        abort_unless($customer->role === 'customer', 404);
        $customer->loadCount('orders');
        $customer->load(['addresses', 'orders' => fn ($query) => $query->latest()]);
        $customer->setAttribute('orders_total', (int) $customer->orders()->sum('total'));

        return new UserResource($customer);
    }
}
