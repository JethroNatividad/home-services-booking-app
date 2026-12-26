<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Response;

class BookingController extends Controller
{
    public function customerIndex(Request $request): Response
    {
        $bookings = Booking::where('user_id', $request->user()->id)
            ->with(['user', 'service.user', 'service.category', 'service.ratings', 'rating'])
            ->orderBy('updated_at', 'desc')
            ->get();

        return inertia('Customer/Bookings', [
            'bookings' => $bookings,
        ]);
    }

    public function serviceProviderIndex(Request $request): Response
    {
        $bookings = Booking::whereHas('service', function ($query) use ($request) {
            $query->where('user_id', $request->user()->id);
        })->with(['user', 'service.user', 'service.category', 'service.ratings', 'rating'])
            ->orderBy('updated_at', 'desc')
            ->get();

        return inertia('ServiceProvider/Bookings', [
            'bookings' => $bookings,
        ]);
    }

    public function adminIndex(): Response
    {
        $bookings = Booking::with(['user', 'service.user', 'service.category', 'service.ratings', 'rating'])
            ->orderBy('updated_at', 'desc')
            ->get();

        return inertia('Admin/Bookings', [
            'bookings' => $bookings,
        ]);
    }

    public function cancel(Booking $booking)
    {
        Gate::authorize('cancel', $booking);

        $booking->update(['status' => 'canceled']);
    }

    public function approve(Booking $booking)
    {
        Gate::authorize('approve', $booking);

        $booking->update(['status' => 'active']);
    }

    public function reject(Booking $booking)
    {
        Gate::authorize('reject', $booking);

        $booking->update(['status' => 'rejected']);
    }

    public function complete(Booking $booking)
    {
        Gate::authorize('complete', $booking);

        $booking->update(['status' => 'completed']);
    }

    public function reschedule(Booking $booking, Request $request)
    {
        Gate::authorize('reschedule', $booking);

        $validated = $request->validate([
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
        ]);

        $datetime = Carbon::parse($validated['date'])->setTimeFromTimeString($validated['time']);

        $booking->update([
            'datetime' => $datetime,
            'status' => $request->user()->role === 'service_provider' ? 'rescheduled' : 'pending',
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => 'required|exists:services,id',
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'distance' => 'required|numeric',
            'fare' => 'required|numeric',
        ]);

        $datetime = Carbon::parse($validated['date'])
            ->setTimeFromTimeString($validated['time'])
            ->addDay();

        Booking::create([
            'service_id' => $validated['service_id'],
            'user_id' => $request->user()->id,
            'datetime' => $datetime,
            'distance' => $validated['distance'],
            'fare' => $validated['fare'],
        ]);
    }
}
