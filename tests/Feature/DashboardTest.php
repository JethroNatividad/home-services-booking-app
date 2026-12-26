<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('customer dashboard lists every service', function () {
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    makeService($provider, $category);
    makeService($provider, $category, ['name' => 'Drain cleaning']);
    $customer = User::factory()->create();

    $response = $this->actingAs($customer)->get('/dashboard');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Customer/Dashboard')
        ->has('services', 2)
        ->has('categories', 1));
});

test('service provider dashboard lists only their own services', function () {
    $provider = User::factory()->serviceProvider()->create();
    $otherProvider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    makeService($provider, $category);
    makeService($otherProvider, $category, ['name' => 'Roof repair']);

    $response = $this->actingAs($provider)->get('/dashboard');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('ServiceProvider/Dashboard')
        ->has('services', 1)
        ->where('services.0.user_id', $provider->id));
});

test('admin dashboard lists every service', function () {
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    makeService($provider, $category);
    makeService($provider, $category, ['name' => 'Drain cleaning']);
    $admin = User::factory()->admin()->create();

    $response = $this->actingAs($admin)->get('/dashboard');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Admin/Dashboard')
        ->has('services', 2)
        ->has('categories', 1));
});

test('incomplete users are redirected to setup', function () {
    $user = User::factory()->incomplete()->create();

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertRedirect(route('complete-setup', absolute: false));
});
