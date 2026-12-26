<?php

use App\Models\Booking;
use App\Models\User;
use Carbon\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

test('customer booking index only lists their bookings', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $service = makeService($provider, $category);
    $customer = User::factory()->create();
    $otherCustomer = User::factory()->create();
    makeBooking($customer, $service);
    makeBooking($otherCustomer, $service);

    $response = $this->actingAs($customer)->get('/customer-bookings');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Customer/Bookings')
        ->has('bookings', 1)
        ->where('bookings.0.user_id', $customer->id));
});

test('booking index pages require the matching role', function () {
    $customer = User::factory()->create();
    $provider = User::factory()->serviceProvider()->create();
    $admin = User::factory()->admin()->create();

    $this->actingAs($provider)->get('/customer-bookings')->assertForbidden();
    $this->actingAs($admin)->get('/customer-bookings')->assertForbidden();
    $this->actingAs($customer)->get('/service-provider-bookings')->assertForbidden();
    $this->actingAs($admin)->get('/service-provider-bookings')->assertForbidden();
    $this->actingAs($customer)->get('/admin-bookings')->assertForbidden();
    $this->actingAs($provider)->get('/admin-bookings')->assertForbidden();
});

test('service provider booking index lists bookings for their own services', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $otherProvider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    makeBooking($customer, makeService($provider, $category));
    makeBooking($customer, makeService($otherProvider, $category, ['name' => 'Roof repair']));

    $response = $this->actingAs($provider)->get('/service-provider-bookings');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('ServiceProvider/Bookings')
        ->has('bookings', 1));
});

test('admin booking index lists all bookings', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    makeBooking($customer, makeService($provider, $category));
    makeBooking($customer, makeService($provider, $category, ['name' => 'Drain cleaning']));

    $response = $this->actingAs(User::factory()->admin()->create())->get('/admin-bookings');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Admin/Bookings')
        ->has('bookings', 2));
});

test('provider can approve a pending booking', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $booking = makeBooking(User::factory()->create(), makeService($provider, $category));

    $this->actingAs($provider)
        ->post("/bookings/{$booking->id}/approve")
        ->assertSuccessful();

    expect($booking->refresh()->status)->toBe('active');
});

test('provider can reject a pending booking', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $booking = makeBooking(User::factory()->create(), makeService($provider, $category));

    $this->actingAs($provider)
        ->post("/bookings/{$booking->id}/reject")
        ->assertSuccessful();

    expect($booking->refresh()->status)->toBe('rejected');
});

test('provider can complete an active booking and cancel it', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $service = makeService($provider, $category);
    $activeBooking = makeBooking($customer, $service, ['status' => 'active']);
    $activeBookingToCancel = makeBooking($customer, $service, ['status' => 'active']);

    $this->actingAs($provider)->post("/bookings/{$activeBooking->id}/complete")->assertSuccessful();
    $this->actingAs($provider)->post("/bookings/{$activeBookingToCancel->id}/cancel")->assertSuccessful();

    expect($activeBooking->refresh()->status)->toBe('completed')
        ->and($activeBookingToCancel->refresh()->status)->toBe('canceled');
});

test('customer can approve a rescheduled booking but provider cannot', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'rescheduled']);

    $this->actingAs($provider)->post("/bookings/{$booking->id}/approve")->assertForbidden();
    expect($booking->refresh()->status)->toBe('rescheduled');

    $this->actingAs($customer)->post("/bookings/{$booking->id}/approve")->assertSuccessful();
    expect($booking->refresh()->status)->toBe('active');
});

test('customer can cancel pending and active bookings', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $service = makeService($provider, $category);
    $pending = makeBooking($customer, $service);
    $active = makeBooking($customer, $service, ['status' => 'active']);

    $this->actingAs($customer)->post("/bookings/{$pending->id}/cancel")->assertSuccessful();
    $this->actingAs($customer)->post("/bookings/{$active->id}/cancel")->assertSuccessful();

    expect($pending->refresh()->status)->toBe('canceled')
        ->and($active->refresh()->status)->toBe('canceled');
});

test('provider cannot cancel a pending booking', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $booking = makeBooking(User::factory()->create(), makeService($provider, $category));

    $this->actingAs($provider)->post("/bookings/{$booking->id}/cancel")->assertForbidden();

    expect($booking->refresh()->status)->toBe('pending');
});

test('unrelated users cannot change a booking', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $owner = User::factory()->create();
    $stranger = User::factory()->create();
    $booking = makeBooking($owner, makeService($provider, $category));

    $this->actingAs($stranger)->post("/bookings/{$booking->id}/cancel")->assertForbidden();
    $this->actingAs($stranger)->post("/bookings/{$booking->id}/approve")->assertForbidden();
    $this->actingAs($stranger)->post("/bookings/{$booking->id}/reject")->assertForbidden();
    $this->actingAs($stranger)->post("/bookings/{$booking->id}/complete")->assertForbidden();
    $this->actingAs($stranger)->post("/bookings/{$booking->id}/reschedule", [
        'date' => '2027-01-10',
        'time' => '14:30',
    ])->assertForbidden();

    expect($booking->refresh()->status)->toBe('pending');
});

test('provider and customer can reschedule pending or rescheduled bookings', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $service = makeService($provider, $category);
    $pending = makeBooking($customer, $service);
    $rescheduled = makeBooking($customer, $service, ['status' => 'rescheduled']);

    $this->actingAs($provider)->post("/bookings/{$pending->id}/reschedule", [
        'date' => '2027-01-10',
        'time' => '14:30',
    ])->assertSuccessful();
    $this->actingAs($customer)->post("/bookings/{$rescheduled->id}/reschedule", [
        'date' => '2027-01-11',
        'time' => '09:15',
    ])->assertSuccessful();

    expect($pending->refresh()->status)->toBe('rescheduled')
        ->and(Carbon::parse($pending->datetime)->format('Y-m-d H:i'))->toBe('2027-01-10 14:30')
        ->and($rescheduled->refresh()->status)->toBe('pending')
        ->and(Carbon::parse($rescheduled->datetime)->format('Y-m-d H:i'))->toBe('2027-01-11 09:15');
});

test('active bookings cannot be rescheduled', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $booking = makeBooking($customer, makeService($provider, $category), ['status' => 'active']);

    $this->actingAs($provider)->post("/bookings/{$booking->id}/reschedule", [
        'date' => '2027-01-10',
        'time' => '14:30',
    ])->assertForbidden();
    $this->actingAs($customer)->post("/bookings/{$booking->id}/reschedule", [
        'date' => '2027-01-10',
        'time' => '14:30',
    ])->assertForbidden();

    expect($booking->refresh()->status)->toBe('active');
});

test('customer can create a booking for the next day', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    $service = makeService($provider, $category);

    $this->actingAs($customer)->post('/bookings', [
        'service_id' => $service->id,
        'date' => '2027-01-10',
        'time' => '14:30',
        'distance' => 5,
        'fare' => 250,
    ])->assertSuccessful();

    $booking = Booking::firstOrFail();
    expect($booking->user_id)->toBe($customer->id)
        ->and($booking->service_id)->toBe($service->id)
        ->and($booking->status)->toBe('pending')
        ->and(Carbon::parse($booking->datetime)->format('Y-m-d H:i'))->toBe('2027-01-11 14:30');
});
