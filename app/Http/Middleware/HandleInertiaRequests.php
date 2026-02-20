<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? $user->only(['id', 'name', 'email', 'role', 'phone', 'avatar_path', 'email_verified_at']) : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'cart_count' => function () use ($user) {
                if (!$user || !$user->isBuyer()) {
                    return 0;
                }
                $cart = $user->cart;
                return $cart ? $cart->items()->sum('quantity') : 0;
            },
            'unread_notifications' => function () use ($user) {
                if (!$user) {
                    return 0;
                }
                return $user->unreadNotifications()->count();
            },
        ];
    }
}
