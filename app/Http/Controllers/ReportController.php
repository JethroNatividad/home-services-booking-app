<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Response;

class ReportController extends Controller
{
    public function provider(Request $request): Response
    {
        if ($request->user()->role !== 'service_provider') {
            abort(403, 'Unauthorized action.');
        }

        return inertia('ServiceProvider/Reports', [
            'bookings' => Booking::whereHas('service', function ($query) use ($request) {
                $query->where('user_id', $request->user()->id);
            })->with(['user', 'service.user'])->orderBy('updated_at', 'desc')->get(),
        ]);
    }

    public function admin(Request $request): Response
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Unauthorized action.');
        }

        return inertia('Admin/Reports', [
            'bookings' => Booking::with(['service.user', 'user', 'rating'])->orderBy('updated_at', 'desc')->get(),
        ]);
    }
}
