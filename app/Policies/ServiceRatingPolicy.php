<?php

namespace App\Policies;

use App\Models\ServiceRating;
use App\Models\User;

class ServiceRatingPolicy
{
    public function manage(User $user, ServiceRating $serviceRating): bool
    {
        return $serviceRating->user_id === $user->id;
    }
}
