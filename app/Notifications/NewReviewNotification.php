<?php

namespace App\Notifications;

use App\Models\Review;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewReviewNotification extends Notification
{
    use Queueable;

    public function __construct(public Review $review) {}

    public function via($notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New Review on Your Listing')
            ->line("You received a {$this->review->rating}-star review on \"{$this->review->listing->title}\".")
            ->action('View Reviews', url('/seller/reviews'))
            ->line('You can respond to this review from your dashboard.');
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'new_review',
            'review_id' => $this->review->id,
            'listing_id' => $this->review->listing_id,
            'rating' => $this->review->rating,
            'message' => "New {$this->review->rating}-star review on \"{$this->review->listing->title}\"",
        ];
    }
}
