<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Listing;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ListingController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->get('status', 'all');
        $query = $request->user()->listings()->with('category', 'media');

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        $listings = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Seller/Listings/Index', [
            'listings' => $listings,
            'currentStatus' => $status,
        ]);
    }

    public function create()
    {
        return Inertia::render('Seller/Listings/Create', [
            'categories' => Category::whereNull('parent_id')->with('children')->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:120',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string|max:5000',
            'price' => 'required|numeric|min:0.01',
            'compare_at_price' => 'nullable|numeric|min:0',
            'condition' => 'required|in:new,used,refurbished',
            'quantity' => 'required|integer|min:0',
            'low_stock_threshold' => 'nullable|integer|min:0',
            'sku' => 'nullable|string|max:100',
            'is_negotiable' => 'boolean',
            'tags' => 'nullable|array|max:10',
            'tags.*' => 'string|max:50',
            'shipping_info' => 'nullable|string|max:255',
            'estimated_delivery' => 'nullable|string|max:100',
            'status' => 'in:draft,active',
            'images' => 'nullable|array|max:10',
            'images.*' => 'image|max:5120',
        ]);

        $slug = Str::slug($validated['title']);
        $originalSlug = $slug;
        $count = 1;
        while (Listing::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $count++;
        }

        $data = collect($validated)->except('images')->toArray();
        $data['slug'] = $slug;
        $data['status'] = $validated['status'] ?? 'draft';
        $data['low_stock_threshold'] = $validated['low_stock_threshold'] ?? 5;

        $listing = $request->user()->listings()->create($data);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('listings/' . $listing->id, 'public');
                $listing->media()->create([
                    'file_path' => $path,
                    'file_name' => $image->getClientOriginalName(),
                    'mime_type' => $image->getMimeType(),
                    'size' => $image->getSize(),
                    'sort_order' => $index,
                ]);
            }
        }

        return redirect()->route('seller.listings.index')
            ->with('success', 'Listing created successfully.');
    }

    public function edit(Listing $listing)
    {
        $this->authorize('update', $listing);

        return Inertia::render('Seller/Listings/Edit', [
            'listing' => $listing->load('media', 'category'),
            'categories' => Category::whereNull('parent_id')->with('children')->orderBy('sort_order')->get(),
        ]);
    }

    public function update(Request $request, Listing $listing)
    {
        $this->authorize('update', $listing);

        $validated = $request->validate([
            'title' => 'required|string|max:120',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string|max:5000',
            'price' => 'required|numeric|min:0.01',
            'compare_at_price' => 'nullable|numeric|min:0',
            'condition' => 'required|in:new,used,refurbished',
            'quantity' => 'required|integer|min:0',
            'low_stock_threshold' => 'nullable|integer|min:0',
            'sku' => 'nullable|string|max:100',
            'is_negotiable' => 'boolean',
            'tags' => 'nullable|array|max:10',
            'tags.*' => 'string|max:50',
            'shipping_info' => 'nullable|string|max:255',
            'estimated_delivery' => 'nullable|string|max:100',
            'images' => 'nullable|array|max:10',
            'images.*' => 'image|max:5120',
        ]);

        $data = collect($validated)->except('images')->toArray();
        $listing->update($data);

        if ($request->hasFile('images')) {
            $existingCount = $listing->media()->count();
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('listings/' . $listing->id, 'public');
                $listing->media()->create([
                    'file_path' => $path,
                    'file_name' => $image->getClientOriginalName(),
                    'mime_type' => $image->getMimeType(),
                    'size' => $image->getSize(),
                    'sort_order' => $existingCount + $index,
                ]);
            }
        }

        return redirect()->route('seller.listings.index')
            ->with('success', 'Listing updated successfully.');
    }

    public function updateStatus(Request $request, Listing $listing)
    {
        $this->authorize('update', $listing);

        $validated = $request->validate([
            'status' => 'required|in:active,paused,archived,draft',
        ]);

        $listing->update($validated);

        return back()->with('success', 'Listing status updated.');
    }

    public function duplicate(Listing $listing)
    {
        $this->authorize('update', $listing);

        $new = $listing->replicate(['slug', 'status']);
        $new->slug = Str::slug($listing->title) . '-copy-' . Str::random(5);
        $new->status = 'draft';
        $new->save();

        return redirect()->route('seller.listings.edit', $new)
            ->with('success', 'Listing duplicated as draft.');
    }

    public function destroy(Listing $listing)
    {
        $this->authorize('delete', $listing);

        $listing->delete();

        return redirect()->route('seller.listings.index')
            ->with('success', 'Listing deleted.');
    }

    public function deleteMedia(Listing $listing, \App\Models\Media $media)
    {
        $this->authorize('update', $listing);

        if ($media->mediable_id === $listing->id && $media->mediable_type === Listing::class) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($media->file_path);
            $media->delete();
        }

        return back()->with('success', 'Image removed.');
    }
}
