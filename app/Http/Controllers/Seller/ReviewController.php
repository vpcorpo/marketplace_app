<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function index(Request $request)
    {
        $reviews = Review::whereHas('listing', fn ($q) => $q->where('seller_id', $request->user()->id))
            ->with(['listing', 'buyer'])
            ->latest()
            ->paginate(20);

        return Inertia::render('Seller/Reviews/Index', [
            'reviews' => $reviews,
        ]);
    }

    public function respond(Request $request, Review $review)
    {
        $listing = $review->listing;
        if ($listing->seller_id !== $request->user()->id) {
            abort(403);
        }

        if ($review->seller_response) {
            return back()->with('error', 'You have already responded to this review.');
        }

        $validated = $request->validate([
            'seller_response' => 'required|string|max:1000',
        ]);

        $review->update([
            'seller_response' => $validated['seller_response'],
            'seller_responded_at' => now(),
        ]);

        return back()->with('success', 'Response posted.');
    }
}
