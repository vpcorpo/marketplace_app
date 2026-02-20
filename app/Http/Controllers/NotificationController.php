<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $notifications = $request->user()
            ->notifications()
            ->paginate(20);

        return Inertia::render('Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }

    public function markAsRead(Request $request, $id)
    {
        $notification = $request->user()->notifications()->findOrFail($id);
        $notification->markAsRead();

        return back();
    }

    public function markAllRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();

        return back()->with('success', 'All notifications marked as read.');
    }

    public function preferences(Request $request)
    {
        $preferences = $request->user()->notificationPreferences;

        return Inertia::render('Notifications/Preferences', [
            'preferences' => $preferences,
        ]);
    }

    public function updatePreferences(Request $request)
    {
        $validated = $request->validate([
            'preferences' => 'required|array',
            'preferences.*.notification_type' => 'required|string',
            'preferences.*.email_enabled' => 'required|boolean',
            'preferences.*.in_app_enabled' => 'required|boolean',
        ]);

        foreach ($validated['preferences'] as $pref) {
            $request->user()->notificationPreferences()->updateOrCreate(
                ['notification_type' => $pref['notification_type']],
                [
                    'email_enabled' => $pref['email_enabled'],
                    'in_app_enabled' => $pref['in_app_enabled'],
                ]
            );
        }

        return back()->with('success', 'Preferences updated.');
    }
}
