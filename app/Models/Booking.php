<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'service_id', 'datetime', 'status', 'distance', 'fare'];

    public function scopeWithDetails(Builder $query): void
    {
        $query->with(['user', 'service.user', 'service.category', 'service.ratings', 'rating']);
    }

    public function scopeOrderedByRecent(Builder $query): void
    {
        $query->orderBy('updated_at', 'desc');
    }

    public function scopeForProvider(Builder $query, int $providerId): void
    {
        $query->whereHas('service', function (Builder $query) use ($providerId) {
            $query->where('user_id', $providerId);
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function rating()
    {
        return $this->hasOne(ServiceRating::class);
    }
}
