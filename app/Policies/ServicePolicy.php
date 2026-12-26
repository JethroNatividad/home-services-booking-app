<?php

namespace App\Policies;

use App\Models\Service;
use App\Models\User;

class ServicePolicy
{
    public function create(User $user): bool
    {
        return in_array($user->role, ['service_provider', 'admin'], true);
    }

    public function manage(User $user, Service $service): bool
    {
        return $user->role === 'admin' || $service->user_id === $user->id;
    }
}
