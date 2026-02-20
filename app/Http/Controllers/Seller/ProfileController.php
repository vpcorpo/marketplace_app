<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function edit(Request $request)
    {
        return Inertia::render('Seller/Profile/Edit', [
            'profile' => $request->user()->sellerProfile,
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'business_name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'country' => 'nullable|string|size:2',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:20',
            'return_policy' => 'nullable|string|max:2000',
            'shipping_policy' => 'nullable|string|max:2000',
            'logo' => 'nullable|image|max:2048',
            'banner' => 'nullable|image|max:4096',
        ]);

        $profile = $request->user()->sellerProfile;

        if ($request->hasFile('logo')) {
            if ($profile->logo_path) {
                Storage::disk('public')->delete($profile->logo_path);
            }
            $validated['logo_path'] = $request->file('logo')->store('sellers/logos', 'public');
        }
        unset($validated['logo']);

        if ($request->hasFile('banner')) {
            if ($profile->banner_path) {
                Storage::disk('public')->delete($profile->banner_path);
            }
            $validated['banner_path'] = $request->file('banner')->store('sellers/banners', 'public');
        }
        unset($validated['banner']);

        $profile->update($validated);

        return back()->with('success', 'Profile updated.');
    }
}
