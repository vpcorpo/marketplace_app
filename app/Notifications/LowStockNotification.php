<?php

namespace App\Notifications;

use App\Models\Listing;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class LowStockNotification extends Notification
{
    use Queueable;

    public function __construct(public Listing $listing) {}

    public function via($notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Low Stock Alert: ' . $this->listing->title)
            ->line("Your listing \"{$this->listing->title}\" is running low on stock.")
            ->line("Current quantity: {$this->listing->quantity}")
            ->action('Manage Listing', url('/seller/listings/' . $this->listing->slug . '/edit'))
            ->line('Consider restocking soon.');
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'low_stock',
            'listing_id' => $this->listing->id,
            'listing_title' => $this->listing->title,
            'quantity' => $this->listing->quantity,
            'message' => "Low stock alert: \"{$this->listing->title}\" ({$this->listing->quantity} remaining)",
        ];
    }
}
