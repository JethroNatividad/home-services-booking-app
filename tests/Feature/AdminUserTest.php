<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('admin can list other users', function () {
    $admin = User::factory()->admin()->create();
    User::factory()->count(2)->create();

    $response = $this->actingAs($admin)->get('/manage-users');

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Admin/Users/Users')
        ->has('users', 2));

    $userIds = collect($response->viewData('page')['props']['users'])->pluck('id');
    expect($userIds)->not->toContain($admin->id);
});

test('non-admin cannot list users', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)
        ->get('/manage-users')
        ->assertForbidden();
});

test('admin can ban and unban a user', function () {
    $admin = User::factory()->admin()->create();
    $user = User::factory()->create();

    $this->actingAs($admin)
        ->post("/manage-users/{$user->id}/ban")
        ->assertSuccessful();

    expect($user->refresh()->status)->toBe('banned');

    $this->actingAs($admin)
        ->post("/manage-users/{$user->id}/unban")
        ->assertSuccessful();

    expect($user->refresh()->status)->toBe('active');
});

test('non-admin cannot ban or unban users', function () {
    $customer = User::factory()->create();
    $user = User::factory()->create();

    $this->actingAs($customer)
        ->post("/manage-users/{$user->id}/ban")
        ->assertForbidden();

    expect($user->refresh()->status)->toBe('active');

    $this->actingAs($customer)
        ->post("/manage-users/{$user->id}/unban")
        ->assertForbidden();
});
