<?php

use App\Models\Category;
use App\Models\User;

test('admin can create update and delete categories', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post('/categories', ['name' => 'Electrical', 'description' => 'Wiring'])
        ->assertSuccessful();

    $category = Category::firstOrFail();
    expect($category->name)->toBe('Electrical');

    $this->actingAs($admin)
        ->put("/categories/{$category->id}", ['name' => 'Electrical work', 'description' => 'Wiring'])
        ->assertSuccessful();

    expect($category->refresh()->name)->toBe('Electrical work');

    $this->actingAs($admin)
        ->delete("/categories/{$category->id}")
        ->assertSuccessful();

    expect(Category::find($category->id))->toBeNull();
});

test('non-admin cannot manage categories', function () {
    $customer = User::factory()->create();
    $category = makeCategory();

    $this->actingAs($customer)
        ->post('/categories', ['name' => 'Electrical', 'description' => 'Wiring'])
        ->assertForbidden();

    $this->actingAs($customer)
        ->put("/categories/{$category->id}", ['name' => 'Electrical work', 'description' => 'Wiring'])
        ->assertForbidden();

    $this->actingAs($customer)
        ->delete("/categories/{$category->id}")
        ->assertForbidden();

    expect($category->refresh()->name)->toBe('Plumbing')
        ->and(Category::count())->toBe(1);
});
