<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $listings = $user->listings();

        $stats = [
            'active' => (clone $listings)->where('status', 'active')->count(),
            'draft' => (clone $listings)->where('status', 'draft')->count(),
            'paused' => (clone $listings)->where('status', 'paused')->count(),
            'sold_out' => (clone $listings)->where('status', 'sold_out')->count(),
            'archived' => (clone $listings)->where('status', 'archived')->count(),
        ];

        $recentOrders = \App\Models\OrderItem::where('seller_id', $user->id)
            ->with(['order.buyer', 'listing'])
            ->latest()
            ->limit(10)
            ->get();

        $profile = $user->sellerProfile;

        return Inertia::render('Seller/Dashboard', [
            'stats' => $stats,
            'recentOrders' => $recentOrders,
            'totalRevenue' => $profile ? $profile->total_revenue : 0,
            'ratingAvg' => $profile ? $profile->rating_avg : 0,
            'ratingCount' => $profile ? $profile->rating_count : 0,
        ]);
    }
}
