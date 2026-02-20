<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Notifications\OrderShippedNotification;
use App\Notifications\OrderConfirmedNotification;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->get('status', 'all');

        $query = OrderItem::where('seller_id', $request->user()->id)
            ->with(['order.buyer', 'listing.media']);

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        $orderItems = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Seller/Orders/Index', [
            'orderItems' => $orderItems,
            'currentStatus' => $status,
        ]);
    }

    public function show(OrderItem $orderItem)
    {
        if ($orderItem->seller_id !== auth()->id()) {
            abort(403);
        }

        $orderItem->load(['order.buyer', 'order.messages.sender', 'listing.media']);

        return Inertia::render('Seller/Orders/Show', [
            'orderItem' => $orderItem,
        ]);
    }

    public function confirm(OrderItem $orderItem)
    {
        if ($orderItem->seller_id !== auth()->id()) {
            abort(403);
        }

        $orderItem->update([
            'status' => 'confirmed',
            'confirmed_at' => now(),
        ]);

        $this->updateOrderStatus($orderItem->order);

        $orderItem->order->buyer->notify(new OrderConfirmedNotification($orderItem));

        return back()->with('success', 'Order confirmed.');
    }

    public function ship(Request $request, OrderItem $orderItem)
    {
        if ($orderItem->seller_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'tracking_number' => 'required|string|max:100',
            'carrier' => 'required|string|max:100',
        ]);

        $orderItem->update([
            'status' => 'shipped',
            'shipped_at' => now(),
            'tracking_number' => $validated['tracking_number'],
            'carrier' => $validated['carrier'],
        ]);

        $this->updateOrderStatus($orderItem->order);

        $orderItem->order->buyer->notify(new OrderShippedNotification($orderItem));

        return back()->with('success', 'Order marked as shipped.');
    }

    public function deliver(OrderItem $orderItem)
    {
        if ($orderItem->seller_id !== auth()->id()) {
            abort(403);
        }

        $orderItem->update([
            'status' => 'delivered',
            'delivered_at' => now(),
        ]);

        $this->updateOrderStatus($orderItem->order);

        return back()->with('success', 'Order marked as delivered.');
    }

    public function sendMessage(Request $request, OrderItem $orderItem)
    {
        if ($orderItem->seller_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'body' => 'required|string|max:2000',
        ]);

        $orderItem->order->messages()->create([
            'sender_id' => auth()->id(),
            'body' => $validated['body'],
        ]);

        return back()->with('success', 'Message sent.');
    }

    private function updateOrderStatus($order): void
    {
        $order->load('items');
        $statuses = $order->items->pluck('status')->unique();

        if ($statuses->count() === 1) {
            $status = $statuses->first();
            $timestamps = match($status) {
                'confirmed' => ['confirmed_at' => now()],
                'shipped' => ['shipped_at' => now()],
                'delivered' => ['delivered_at' => now()],
                default => [],
            };
            $order->update(['status' => $status, ...$timestamps]);
        } elseif ($statuses->contains('shipped') || $statuses->contains('confirmed')) {
            $order->update(['status' => 'confirmed']);
        }
    }
}
