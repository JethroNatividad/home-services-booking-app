<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('service provider sees reports for their own bookings only', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $otherProvider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    makeBooking($customer, makeService($provider, $category));
    makeBooking($customer, makeService($otherProvider, $category, ['name' => 'Roof repair']));

    $response = $this->actingAs($provider)->get('/reports');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('ServiceProvider/Reports')
        ->has('bookings', 1)
        ->where('bookings.0.service.user.id', $provider->id));
});

test('non-provider cannot view provider reports', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)
        ->get('/reports')
        ->assertForbidden();
});

test('admin sees all reports', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $customer = User::factory()->create();
    makeBooking($customer, makeService($provider, $category));
    makeBooking($customer, makeService($provider, $category, ['name' => 'Drain cleaning']));
    $admin = User::factory()->admin()->create();

    $response = $this->actingAs($admin)->get('/admin-reports');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Admin/Reports')
        ->has('bookings', 2)
        ->has('bookings.0.service.category'));
});

test('non-admin cannot view admin reports', function () {
    $provider = User::factory()->serviceProvider()->create();

    $this->actingAs($provider)
        ->get('/admin-reports')
        ->assertForbidden();
});
