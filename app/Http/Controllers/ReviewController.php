<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\ServiceRating;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Redirect;
use Inertia\Response;

class ReviewController extends Controller
{
    public function create(Booking $booking): Response
    {
        Gate::authorize('review', $booking);

        return inertia('Service/Review/Create', [
            'booking' => $booking->load('service'),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'rating' => 'required|numeric|min:1|max:5',
            'review' => 'required|string',
        ]);

        $booking = Booking::findOrFail($validated['booking_id']);
        Gate::authorize('review', $booking);

        ServiceRating::create([
            'booking_id' => $booking->id,
            'user_id' => $request->user()->id,
            'rating' => $validated['rating'],
            'review' => $validated['review'],
            'service_id' => $booking->service_id,
        ]);

        return Redirect::route('customer.bookings.index');
    }

    public function edit(ServiceRating $serviceRating)
    {
        Gate::authorize('manage', $serviceRating);

        return inertia('Service/Review/Edit', [
            'review' => $serviceRating->load('service'),
        ]);
    }

    public function update(Request $request, ServiceRating $serviceRating)
    {
        Gate::authorize('manage', $serviceRating);

        $validated = $request->validate([
            'rating' => 'required|numeric|min:1|max:5',
            'review' => 'required|string',
        ]);

        $serviceRating->update($validated);

        return Redirect::route('customer.bookings.index');
    }
}
