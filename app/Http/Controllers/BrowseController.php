<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Listing;
use App\Models\SellerProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BrowseController extends Controller
{
    public function index(Request $request)
    {
        $query = Listing::active()->with(['category', 'media', 'seller.sellerProfile']);

        if ($search = $request->get('search')) {
            $query->search($search);
        }

        if ($categorySlug = $request->get('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $categorySlug));
        }

        if ($condition = $request->get('condition')) {
            $query->where('condition', $condition);
        }

        if ($minPrice = $request->get('min_price')) {
            $query->where('price', '>=', $minPrice);
        }

        if ($maxPrice = $request->get('max_price')) {
            $query->where('price', '<=', $maxPrice);
        }

        $sort = $request->get('sort', 'newest');
        $query = match ($sort) {
            'price_asc' => $query->orderBy('price', 'asc'),
            'price_desc' => $query->orderBy('price', 'desc'),
            'rating' => $query->orderByDesc(
                \App\Models\Review::selectRaw('AVG(rating)')
                    ->whereColumn('listing_id', 'listings.id')
                    ->where('status', 'published')
            ),
            default => $query->latest(),
        };

        $listings = $query->paginate(24)->withQueryString();
        $categories = Category::whereNull('parent_id')->with('children')->orderBy('sort_order')->get();

        return Inertia::render('Browse/Index', [
            'listings' => $listings,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category', 'condition', 'min_price', 'max_price', 'sort']),
        ]);
    }

    public function show(Listing $listing)
    {
        if (!$listing->isActive()) {
            abort(404);
        }

        $listing->load(['media', 'category', 'seller.sellerProfile']);

        $reviews = $listing->reviews()
            ->where('status', 'published')
            ->with('buyer')
            ->latest()
            ->paginate(10);

        $ratingDistribution = $listing->reviews()
            ->where('status', 'published')
            ->selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->pluck('count', 'rating')
            ->toArray();

        $avgRating = $listing->reviews()->where('status', 'published')->avg('rating');
        $reviewCount = $listing->reviews()->where('status', 'published')->count();

        $related = Listing::active()
            ->where('id', '!=', $listing->id)
            ->where('category_id', $listing->category_id)
            ->with('media')
            ->limit(8)
            ->inRandomOrder()
            ->get();

        return Inertia::render('Browse/Show', [
            'listing' => $listing,
            'reviews' => $reviews,
            'ratingDistribution' => $ratingDistribution,
            'avgRating' => round($avgRating ?? 0, 1),
            'reviewCount' => $reviewCount,
            'related' => $related,
        ]);
    }

    public function seller(SellerProfile $sellerProfile)
    {
        $sellerProfile->load('user');

        $listings = Listing::where('seller_id', $sellerProfile->user_id)
            ->active()
            ->with('media')
            ->latest()
            ->paginate(24);

        return Inertia::render('Browse/Seller', [
            'seller' => $sellerProfile,
            'listings' => $listings,
        ]);
    }
}
