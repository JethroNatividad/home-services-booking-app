<?php

namespace App\Policies;

use App\Models\Booking;
use App\Models\User;

class BookingPolicy
{
    public function approve(User $user, Booking $booking): bool
    {
        return ($this->isProvider($user, $booking) && $booking->status === 'pending')
            || ($this->isOtherViewer($user, $booking) && $booking->status === 'rescheduled');
    }

    public function reject(User $user, Booking $booking): bool
    {
        return $this->isProvider($user, $booking)
            && $booking->status === 'pending';
    }

    public function complete(User $user, Booking $booking): bool
    {
        return $this->isProvider($user, $booking)
            && $booking->status === 'active';
    }

    public function cancel(User $user, Booking $booking): bool
    {
        if ($this->isProvider($user, $booking)) {
            return $booking->status === 'active';
        }

        return $this->isOtherViewer($user, $booking)
            && in_array($booking->status, ['pending', 'active'], true);
    }

    public function reschedule(User $user, Booking $booking): bool
    {
        if (! in_array($booking->status, ['pending', 'rescheduled'], true)) {
            return false;
        }

        return $this->isProvider($user, $booking)
            || $this->isOtherViewer($user, $booking);
    }

    public function review(User $user, Booking $booking): bool
    {
        return $this->isOtherViewer($user, $booking)
            && $booking->status === 'completed'
            && ! $booking->rating()->exists();
    }

    private function isProvider(User $user, Booking $booking): bool
    {
        return $user->role !== 'admin'
            && $booking->service()->value('user_id') === $user->id;
    }

    private function isOtherViewer(User $user, Booking $booking): bool
    {
        return $user->role === 'admin' || $booking->user_id === $user->id;
    }
}
