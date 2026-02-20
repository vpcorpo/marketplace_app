<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Notifications\OrderPlacedBuyerNotification;
use App\Notifications\OrderPlacedSellerNotification;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function index(Request $request)
    {
        $cart = $request->user()->getOrCreateCart();
        $cart->load(['items.listing.media', 'items.listing.seller']);

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        // Validate stock
        foreach ($cart->items as $item) {
            if (!$item->listing->isActive() || $item->quantity > $item->listing->quantity) {
                return redirect()->route('cart.index')
                    ->with('error', "'{$item->listing->title}' is no longer available in the requested quantity.");
            }
        }

        $addresses = $request->user()->addresses;
        $defaultAddress = $request->user()->defaultAddress();

        return Inertia::render('Buyer/Checkout', [
            'cart' => $cart,
            'items' => $cart->items,
            'addresses' => $addresses,
            'defaultAddress' => $defaultAddress,
            'subtotal' => $cart->getTotal(),
            'stripeKey' => config('services.stripe.key'),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'address_id' => 'required|exists:addresses,id',
            'payment_method_id' => 'nullable|string',
            'notes' => 'nullable|string|max:500',
        ]);

        $user = $request->user();
        $cart = $user->getOrCreateCart();
        $cart->load('items.listing');

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $address = $user->addresses()->findOrFail($validated['address_id']);
        $subtotal = $cart->getTotal();
        $tax = round($subtotal * 0.10, 2); // 10% tax placeholder
        $total = $subtotal + $tax;

        // Create order
        $order = Order::create([
            'order_number' => Order::generateOrderNumber(),
            'buyer_id' => $user->id,
            'status' => 'pending',
            'subtotal' => $subtotal,
            'tax' => $tax,
            'total' => $total,
            'shipping_address' => $address->toSnapshotArray(),
            'payment_status' => 'paid', // Simplified for now
            'notes' => $validated['notes'] ?? null,
        ]);

        // Create order items and decrement stock
        $sellerIds = [];
        foreach ($cart->items as $item) {
            $order->items()->create([
                'listing_id' => $item->listing_id,
                'seller_id' => $item->listing->seller_id,
                'quantity' => $item->quantity,
                'unit_price' => $item->listing->price,
                'subtotal' => $item->listing->price * $item->quantity,
            ]);

            $item->listing->decrementStock($item->quantity);
            $sellerIds[] = $item->listing->seller_id;

            // Check low stock and notify seller
            if ($item->listing->fresh()->isLowStock()) {
                $item->listing->seller->notify(new \App\Notifications\LowStockNotification($item->listing->fresh()));
            }
        }

        // Clear cart
        $cart->items()->delete();

        // Notify buyer
        $user->notify(new OrderPlacedBuyerNotification($order));

        // Notify sellers
        foreach (array_unique($sellerIds) as $sellerId) {
            $seller = \App\Models\User::find($sellerId);
            if ($seller) {
                $seller->notify(new OrderPlacedSellerNotification($order));
            }
        }

        // Update seller revenue
        foreach ($order->items as $orderItem) {
            $profile = $orderItem->seller->sellerProfile;
            if ($profile) {
                $profile->increment('total_revenue', $orderItem->subtotal);
            }
        }

        return redirect()->route('buyer.orders.show', $order)
            ->with('success', 'Order placed successfully!');
    }
}
