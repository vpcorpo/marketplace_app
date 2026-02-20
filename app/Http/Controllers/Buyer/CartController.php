<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index(Request $request)
    {
        $cart = $request->user()->getOrCreateCart();
        $cart->load(['items.listing.media', 'items.listing.seller.sellerProfile']);

        return Inertia::render('Buyer/Cart', [
            'cart' => $cart,
            'items' => $cart->items,
        ]);
    }

    public function add(Request $request)
    {
        $validated = $request->validate([
            'listing_id' => 'required|exists:listings,id',
            'quantity' => 'integer|min:1|max:99',
        ]);

        $listing = Listing::findOrFail($validated['listing_id']);

        if (!$listing->isActive() || !$listing->isInStock()) {
            return back()->with('error', 'This item is not available.');
        }

        $quantity = $validated['quantity'] ?? 1;

        if ($quantity > $listing->quantity) {
            return back()->with('error', 'Not enough stock available.');
        }

        $cart = $request->user()->getOrCreateCart();

        $item = $cart->items()->where('listing_id', $listing->id)->first();

        if ($item) {
            $newQty = $item->quantity + $quantity;
            if ($newQty > $listing->quantity) {
                return back()->with('error', 'Not enough stock available.');
            }
            $item->update(['quantity' => $newQty]);
        } else {
            $cart->items()->create([
                'listing_id' => $listing->id,
                'quantity' => $quantity,
            ]);
        }

        return back()->with('success', 'Added to cart.');
    }

    public function update(Request $request, $itemId)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:99',
        ]);

        $cart = $request->user()->getOrCreateCart();
        $item = $cart->items()->findOrFail($itemId);

        if ($validated['quantity'] > $item->listing->quantity) {
            return back()->with('error', 'Not enough stock available.');
        }

        $item->update(['quantity' => $validated['quantity']]);

        return back()->with('success', 'Cart updated.');
    }

    public function remove(Request $request, $itemId)
    {
        $cart = $request->user()->getOrCreateCart();
        $cart->items()->where('id', $itemId)->delete();

        return back()->with('success', 'Item removed from cart.');
    }
}
