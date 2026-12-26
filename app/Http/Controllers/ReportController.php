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
            'bookings' => Booking::forProvider($request->user()->id)
                ->withDetails()
                ->orderedByRecent()
                ->get(),
        ]);
    }

    public function admin(): Response
    {
        return inertia('Admin/Reports', [
            'bookings' => Booking::withDetails()
                ->orderedByRecent()
                ->get(),
        ]);
    }
}
