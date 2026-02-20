<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->get('status', 'all');

        $query = $request->user()->orders()->with(['items.listing.media', 'items.seller']);

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        $orders = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Buyer/Orders/Index', [
            'orders' => $orders,
            'currentStatus' => $status,
        ]);
    }

    public function show(Order $order)
    {
        if ($order->buyer_id !== auth()->id()) {
            abort(403);
        }

        $order->load([
            'items.listing.media',
            'items.seller.sellerProfile',
            'items.review',
            'messages.sender',
        ]);

        return Inertia::render('Buyer/Orders/Show', [
            'order' => $order,
        ]);
    }

    public function sendMessage(Request $request, Order $order)
    {
        if ($order->buyer_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'body' => 'required|string|max:2000',
        ]);

        $order->messages()->create([
            'sender_id' => auth()->id(),
            'body' => $validated['body'],
        ]);

        return back()->with('success', 'Message sent.');
    }
}
