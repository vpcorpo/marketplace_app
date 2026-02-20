<?php

use App\Http\Controllers\BrowseController;
use App\Http\Controllers\Buyer\AddressController;
use App\Http\Controllers\Buyer\CartController;
use App\Http\Controllers\Buyer\CheckoutController;
use App\Http\Controllers\Buyer\OrderController as BuyerOrderController;
use App\Http\Controllers\Buyer\ReviewController as BuyerReviewController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Seller\AnalyticsController;
use App\Http\Controllers\Seller\DashboardController as SellerDashboardController;
use App\Http\Controllers\Seller\ListingController;
use App\Http\Controllers\Seller\OrderController as SellerOrderController;
use App\Http\Controllers\Seller\ProfileController as SellerProfileController;
use App\Http\Controllers\Seller\ReviewController as SellerReviewController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public routes
Route::get('/', function () {
    $featuredListings = \App\Models\Listing::active()
        ->with(['media', 'seller.sellerProfile'])
        ->latest()
        ->limit(12)
        ->get();

    $categories = \App\Models\Category::whereNull('parent_id')
        ->withCount(['listings' => fn ($q) => $q->where('status', 'active')])
        ->orderBy('sort_order')
        ->get();

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'featuredListings' => $featuredListings,
        'categories' => $categories,
    ]);
})->name('home');

// Browse (public)
Route::get('/browse', [BrowseController::class, 'index'])->name('browse');
Route::get('/listings/{listing}', [BrowseController::class, 'show'])->name('listings.show');
Route::get('/sellers/{sellerProfile}', [BrowseController::class, 'seller'])->name('sellers.show');

// Static pages
Route::get('/pricing', fn () => Inertia::render('Pricing'))->name('pricing');
Route::get('/resources', fn () => Inertia::render('Resources'))->name('resources');
Route::get('/about', fn () => Inertia::render('About'))->name('about');
Route::get('/terms', fn () => Inertia::render('Terms'))->name('terms');
Route::get('/privacy', fn () => Inertia::render('Privacy'))->name('privacy');

// Dashboard redirect based on role
Route::get('/dashboard', function () {
    $user = auth()->user();
    if ($user->isSeller()) {
        return redirect()->route('seller.dashboard');
    }
    return Inertia::render('Buyer/Dashboard', [
        'recentOrders' => $user->orders()->with('items.listing.media')->latest()->limit(5)->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

// Auth user routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.readAll');
    Route::get('/notifications/preferences', [NotificationController::class, 'preferences'])->name('notifications.preferences');
    Route::post('/notifications/preferences', [NotificationController::class, 'updatePreferences'])->name('notifications.preferences.update');
});

// Buyer routes
Route::middleware(['auth', 'verified', 'buyer'])->prefix('buyer')->name('buyer.')->group(function () {
    // Cart
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [CartController::class, 'add'])->name('cart.add');
    Route::patch('/cart/{item}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/{item}', [CartController::class, 'remove'])->name('cart.remove');

    // Checkout
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout');
    Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');

    // Orders
    Route::get('/orders', [BuyerOrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [BuyerOrderController::class, 'show'])->name('orders.show');
    Route::post('/orders/{order}/message', [BuyerOrderController::class, 'sendMessage'])->name('orders.message');

    // Reviews
    Route::post('/reviews', [BuyerReviewController::class, 'store'])->name('reviews.store');
    Route::patch('/reviews/{review}', [BuyerReviewController::class, 'update'])->name('reviews.update');
    Route::post('/reviews/{review}/report', [BuyerReviewController::class, 'report'])->name('reviews.report');

    // Addresses
    Route::post('/addresses', [AddressController::class, 'store'])->name('addresses.store');
    Route::patch('/addresses/{address}', [AddressController::class, 'update'])->name('addresses.update');
    Route::delete('/addresses/{address}', [AddressController::class, 'destroy'])->name('addresses.destroy');
});

// Seller routes
Route::middleware(['auth', 'verified', 'seller'])->prefix('seller')->name('seller.')->group(function () {
    Route::get('/dashboard', [SellerDashboardController::class, 'index'])->name('dashboard');

    // Listings
    Route::resource('listings', ListingController::class)->except(['show']);
    Route::patch('/listings/{listing}/status', [ListingController::class, 'updateStatus'])->name('listings.status');
    Route::post('/listings/{listing}/duplicate', [ListingController::class, 'duplicate'])->name('listings.duplicate');
    Route::delete('/listings/{listing}/media/{media}', [ListingController::class, 'deleteMedia'])->name('listings.media.destroy');

    // Orders
    Route::get('/orders', [SellerOrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{orderItem}', [SellerOrderController::class, 'show'])->name('orders.show');
    Route::post('/orders/{orderItem}/confirm', [SellerOrderController::class, 'confirm'])->name('orders.confirm');
    Route::post('/orders/{orderItem}/ship', [SellerOrderController::class, 'ship'])->name('orders.ship');
    Route::post('/orders/{orderItem}/deliver', [SellerOrderController::class, 'deliver'])->name('orders.deliver');
    Route::post('/orders/{orderItem}/message', [SellerOrderController::class, 'sendMessage'])->name('orders.message');

    // Seller Profile
    Route::get('/profile', [SellerProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [SellerProfileController::class, 'update'])->name('profile.update');

    // Reviews
    Route::get('/reviews', [SellerReviewController::class, 'index'])->name('reviews.index');
    Route::post('/reviews/{review}/respond', [SellerReviewController::class, 'respond'])->name('reviews.respond');

    // Analytics
    Route::get('/analytics', [AnalyticsController::class, 'index'])->name('analytics');
});

require __DIR__.'/auth.php';
