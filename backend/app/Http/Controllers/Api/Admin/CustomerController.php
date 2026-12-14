<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CustomerController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $customers = User::query()
            ->where('role', 'customer')
            ->withCount('orders')
            ->latest()
            ->paginate(20);

        return UserResource::collection($customers);
    }

    public function show(User $customer): UserResource
    {
        abort_unless($customer->role === 'customer', 404);
        $customer->loadCount('orders');

        return new UserResource($customer);
    }
}
