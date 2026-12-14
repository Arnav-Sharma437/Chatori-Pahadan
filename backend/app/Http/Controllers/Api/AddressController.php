<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AddressResource;
use App\Models\Address;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class AddressController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        return AddressResource::collection(
            $request->user()->addresses()->latest()->get()
        );
    }

    public function store(Request $request): AddressResource
    {
        $address = $request->user()->addresses()->create($this->validated($request));
        $this->keepSingleDefault($request, $address);

        return new AddressResource($address->refresh());
    }

    public function update(Request $request, Address $address): AddressResource
    {
        abort_unless($address->user_id === $request->user()->id, 404);
        $address->update($this->validated($request));
        $this->keepSingleDefault($request, $address);

        return new AddressResource($address->refresh());
    }

    public function destroy(Request $request, Address $address): Response
    {
        abort_unless($address->user_id === $request->user()->id, 404);
        $address->delete();

        return response()->noContent();
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'line1' => ['required', 'string', 'max:255'],
            'line2' => ['nullable', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:255'],
            'state' => ['required', 'string', 'max:255'],
            'postal_code' => ['required', 'string', 'max:20'],
            'is_default' => ['sometimes', 'boolean'],
        ]);
    }

    private function keepSingleDefault(Request $request, Address $address): void
    {
        if (! $address->is_default) {
            return;
        }

        $request->user()->addresses()
            ->whereKeyNot($address->id)
            ->update(['is_default' => false]);
    }
}
