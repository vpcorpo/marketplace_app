<?php

namespace App\Notifications;

use App\Models\OrderItem;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderConfirmedNotification extends Notification
{
    use Queueable;

    public function __construct(public OrderItem $orderItem) {}

    public function via($notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Order Confirmed')
            ->line('Your order item has been confirmed by the seller.')
            ->action('View Order', url('/buyer/orders/' . $this->orderItem->order_id))
            ->line('The seller is preparing your item.');
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'order_confirmed',
            'order_id' => $this->orderItem->order_id,
            'message' => 'Your order has been confirmed by the seller.',
        ];
    }
}
