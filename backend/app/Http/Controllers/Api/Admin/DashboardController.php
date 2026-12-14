<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke(): array
    {
        $sales = Order::query()->where('status', '!=', 'cancelled');

        $recent = Order::query()->latest()->limit(6)->get()->map(fn (Order $order) => [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'customer_name' => $order->customer_name,
            'status' => $order->status,
            'total' => $order->total,
            'created_at' => $order->created_at?->toISOString(),
        ])->values();

        $overview = Order::query()
            ->where('status', '!=', 'cancelled')
            ->where('created_at', '>=', now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(created_at) as day, SUM(total) as total')
            ->groupByRaw('DATE(created_at)')
            ->orderBy('day')
            ->get()
            ->map(fn ($row) => [
                'date' => (string) $row->day,
                'total' => (int) $row->total,
            ])
            ->values();

        $bestSellers = OrderItem::query()
            ->select('product_name', DB::raw('SUM(quantity) as units'), DB::raw('SUM(line_total) as revenue'))
            ->whereHas('order', fn ($query) => $query->where('status', '!=', 'cancelled'))
            ->groupBy('product_name')
            ->orderByDesc('units')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'name' => $row->product_name,
                'units' => (int) $row->units,
                'revenue' => (int) $row->revenue,
            ])
            ->values();

        return [
            'total_sales' => (int) $sales->sum('total'),
            'total_orders' => Order::query()->count(),
            'total_products' => Product::query()->count(),
            'total_customers' => User::query()->where('role', 'customer')->count(),
            'pending_orders' => Order::query()->where('status', 'pending')->count(),
            'recent_orders' => $recent,
            'sales_overview' => $overview,
            'best_sellers' => $bestSellers,
        ];
    }
}
