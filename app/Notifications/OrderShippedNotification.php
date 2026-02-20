<?php

namespace App\Notifications;

use App\Models\OrderItem;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderShippedNotification extends Notification
{
    use Queueable;

    public function __construct(public OrderItem $orderItem) {}

    public function via($notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable): MailMessage
    {
        $mail = (new MailMessage)
            ->subject('Your Order Has Shipped!')
            ->line('Your order has been shipped.');

        if ($this->orderItem->tracking_number) {
            $mail->line('Tracking: ' . $this->orderItem->carrier . ' - ' . $this->orderItem->tracking_number);
        }

        return $mail
            ->action('View Order', url('/buyer/orders/' . $this->orderItem->order_id))
            ->line('Your item is on its way!');
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'order_shipped',
            'order_id' => $this->orderItem->order_id,
            'tracking_number' => $this->orderItem->tracking_number,
            'carrier' => $this->orderItem->carrier,
            'message' => 'Your order has been shipped!',
        ];
    }
}
