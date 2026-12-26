<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Response;

class ReportController extends Controller
{
    public function provider(Request $request): Response
    {
        return inertia('ServiceProvider/Reports', [
            'bookings' => Booking::whereHas('service', function ($query) use ($request) {
                $query->where('user_id', $request->user()->id);
            })->with(['user', 'service.user'])->orderBy('updated_at', 'desc')->get(),
        ]);
    }

    public function admin(): Response
    {
        return inertia('Admin/Reports', [
            'bookings' => Booking::with(['service.user', 'user', 'rating'])->orderBy('updated_at', 'desc')->get(),
        ]);
    }
}
