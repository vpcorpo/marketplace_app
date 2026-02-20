<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\Review;
use App\Notifications\NewReviewNotification;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_item_id' => 'required|exists:order_items,id',
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'nullable|string|max:80',
            'body' => 'nullable|string|max:1000',
        ]);

        $orderItem = OrderItem::findOrFail($validated['order_item_id']);
        $order = $orderItem->order;

        // Verify ownership
        if ($order->buyer_id !== $request->user()->id) {
            abort(403);
        }

        // Must be delivered
        if ($orderItem->status !== 'delivered') {
            return back()->with('error', 'You can only review delivered items.');
        }

        // 90-day window
        if ($orderItem->delivered_at && $orderItem->delivered_at->diffInDays(now()) > 90) {
            return back()->with('error', 'The review window has closed (90 days after delivery).');
        }

        // One review per order item
        if (Review::where('buyer_id', $request->user()->id)->where('order_item_id', $orderItem->id)->exists()) {
            return back()->with('error', 'You have already reviewed this item.');
        }

        $review = Review::create([
            'listing_id' => $orderItem->listing_id,
            'buyer_id' => $request->user()->id,
            'order_item_id' => $orderItem->id,
            'rating' => $validated['rating'],
            'title' => $validated['title'],
            'body' => $validated['body'],
            'status' => 'published',
        ]);

        // Update listing rating
        $this->recalculateListingRating($orderItem->listing_id);

        // Notify seller
        $orderItem->seller->notify(new NewReviewNotification($review));

        return back()->with('success', 'Review submitted.');
    }

    public function update(Request $request, Review $review)
    {
        if ($review->buyer_id !== $request->user()->id) {
            abort(403);
        }

        // 14-day edit window
        if ($review->created_at->diffInDays(now()) > 14) {
            return back()->with('error', 'The edit window has closed (14 days after submission).');
        }

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'nullable|string|max:80',
            'body' => 'nullable|string|max:1000',
        ]);

        $review->update($validated);

        $this->recalculateListingRating($review->listing_id);

        return back()->with('success', 'Review updated.');
    }

    public function report(Request $request, Review $review)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $review->reports()->create([
            'reporter_id' => $request->user()->id,
            'reason' => $validated['reason'],
        ]);

        return back()->with('success', 'Review reported. Thank you.');
    }

    private function recalculateListingRating(int $listingId): void
    {
        $listing = \App\Models\Listing::find($listingId);
        if (!$listing) return;

        $stats = Review::where('listing_id', $listingId)
            ->where('status', 'published')
            ->selectRaw('AVG(rating) as avg_rating, COUNT(*) as count')
            ->first();

        // Update seller profile rating
        $profile = $listing->seller->sellerProfile;
        if ($profile) {
            $allReviews = Review::whereHas('listing', fn ($q) => $q->where('seller_id', $listing->seller_id))
                ->where('status', 'published');

            $profile->update([
                'rating_avg' => round($allReviews->avg('rating') ?? 0, 2),
                'rating_count' => $allReviews->count(),
            ]);
        }
    }
}
