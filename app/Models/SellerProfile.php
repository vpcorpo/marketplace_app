<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SellerProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'business_name',
        'slug',
        'description',
        'logo_path',
        'banner_path',
        'country',
        'contact_email',
        'contact_phone',
        'return_policy',
        'shipping_policy',
        'rating_avg',
        'rating_count',
        'total_revenue',
    ];

    protected function casts(): array
    {
        return [
            'rating_avg' => 'decimal:2',
            'rating_count' => 'integer',
            'total_revenue' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
