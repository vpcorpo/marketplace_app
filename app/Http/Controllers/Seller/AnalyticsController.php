<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AnalyticsController extends Controller
{
    public function index(Request $request)
    {
        $sellerId = $request->user()->id;
        $days = $request->get('days', 30);
        $startDate = now()->subDays($days);

        $revenueByDay = OrderItem::where('seller_id', $sellerId)
            ->where('status', 'delivered')
            ->where('created_at', '>=', $startDate)
            ->selectRaw('DATE(created_at) as date, SUM(subtotal) as revenue')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $totalRevenue = OrderItem::where('seller_id', $sellerId)
            ->where('status', 'delivered')
            ->sum('subtotal');

        $totalOrders = OrderItem::where('seller_id', $sellerId)->count();

        $ordersByStatus = OrderItem::where('seller_id', $sellerId)
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        $topListings = OrderItem::where('seller_id', $sellerId)
            ->where('status', 'delivered')
            ->selectRaw('listing_id, SUM(subtotal) as total_revenue, SUM(quantity) as total_sold')
            ->groupBy('listing_id')
            ->orderByDesc('total_revenue')
            ->limit(10)
            ->with('listing')
            ->get();

        $profile = $request->user()->sellerProfile;

        return Inertia::render('Seller/Analytics', [
            'revenueByDay' => $revenueByDay,
            'totalRevenue' => $totalRevenue,
            'totalOrders' => $totalOrders,
            'ordersByStatus' => $ordersByStatus,
            'topListings' => $topListings,
            'ratingAvg' => $profile->rating_avg ?? 0,
            'ratingCount' => $profile->rating_count ?? 0,
            'days' => $days,
        ]);
    }
}
