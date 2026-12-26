<?php

use App\Models\Booking;
use App\Models\ServiceRating;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('customer can review their completed booking', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'completed']);

    $this->actingAs($customer)->get("/reviews/create/{$booking->id}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Service/Review/Create')
            ->where('booking.id', $booking->id));

    $this->actingAs($customer)->post('/reviews', [
        'booking_id' => $booking->id,
        'rating' => 5,
        'review' => 'Great work',
    ])->assertRedirect(route('customer.bookings.index', absolute: false));

    $rating = ServiceRating::firstOrFail();
    expect($rating->booking_id)->toBe($booking->id)
        ->and($rating->user_id)->toBe($customer->id)
        ->and($rating->service_id)->toBe($booking->service_id)
        ->and($rating->rating)->toBe(5);
});

test('customers cannot review bookings that are not theirs or not completed', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $stranger = User::factory()->create();
    $service = makeService($provider, $category);
    $pendingBooking = makeBooking($customer, $service);
    $completedBooking = makeBooking($customer, $service, ['status' => 'completed']);

    $this->actingAs($customer)->get("/reviews/create/{$pendingBooking->id}")->assertForbidden();
    $this->actingAs($stranger)->get("/reviews/create/{$completedBooking->id}")->assertForbidden();
    $this->actingAs($stranger)->post('/reviews', [
        'booking_id' => $completedBooking->id,
        'rating' => 5,
        'review' => 'Not mine',
    ])->assertForbidden();

    expect(ServiceRating::count())->toBe(0);
});

test('a booking can only be reviewed once', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'completed']);
    ServiceRating::create([
        'booking_id' => $booking->id,
        'user_id' => $customer->id,
        'service_id' => $booking->service_id,
        'rating' => 4,
        'review' => 'Good',
    ]);

    $this->actingAs($customer)->get("/reviews/create/{$booking->id}")->assertForbidden();
    $this->actingAs($customer)->post('/reviews', [
        'booking_id' => $booking->id,
        'rating' => 5,
        'review' => 'Second review',
    ])->assertForbidden();

    expect(ServiceRating::count())->toBe(1);
});

test('review owner can edit and update their review', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'completed']);
    $rating = ServiceRating::create([
        'booking_id' => $booking->id,
        'user_id' => $customer->id,
        'service_id' => $booking->service_id,
        'rating' => 3,
        'review' => 'Okay',
    ]);

    $this->actingAs($customer)->get("/reviews/{$rating->id}/edit")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Service/Review/Edit')
            ->where('review.id', $rating->id));

    $this->actingAs($customer)->put("/reviews/{$rating->id}", [
        'rating' => 5,
        'review' => 'Much better',
    ])->assertRedirect(route('customer.bookings.index', absolute: false));

    expect($rating->refresh()->rating)->toBe(5)
        ->and($rating->review)->toBe('Much better');
});

test('other users cannot edit or update a review', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $stranger = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'completed']);
    $rating = ServiceRating::create([
        'booking_id' => $booking->id,
        'user_id' => $customer->id,
        'service_id' => $booking->service_id,
        'rating' => 3,
        'review' => 'Okay',
    ]);

    $this->actingAs($stranger)->get("/reviews/{$rating->id}/edit")->assertForbidden();
    $this->actingAs($stranger)->put("/reviews/{$rating->id}", [
        'rating' => 1,
        'review' => 'Changed',
    ])->assertForbidden();

    expect($rating->refresh()->rating)->toBe(3)
        ->and($rating->review)->toBe('Okay');
});
