<?php

use App\Models\Service;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('service provider can create a service with uploaded images', function () {
    Storage::fake('public');
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();

    $response = $this->actingAs($provider)->post('/services', [
        'name' => 'Pipe repair',
        'description' => 'Repair leaking pipes',
        'price' => 650,
        'images' => [UploadedFile::fake()->create('pipe.jpg', 100, 'image/jpeg')],
        'category_id' => $category->id,
        'fare_per_km' => 25,
        'initial_fare' => 100,
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));

    $service = Service::firstOrFail();
    expect($service->user_id)->toBe($provider->id)
        ->and($service->images)->toHaveCount(1)
        ->and($service->images[0])->toStartWith('/storage/services/');

    Storage::disk('public')->assertExists(
        str_replace('/storage/', '', $service->images[0])
    );
});

test('customers cannot create services', function () {
    $customer = User::factory()->create();
    $category = makeCategory();

    $this->actingAs($customer)->get('/services/create')->assertForbidden();
    $this->actingAs($customer)->post('/services', [
        'name' => 'Pipe repair',
        'description' => 'Repair leaking pipes',
        'price' => 650,
        'images' => [UploadedFile::fake()->create('pipe.jpg', 100, 'image/jpeg')],
        'category_id' => $category->id,
        'fare_per_km' => 25,
        'initial_fare' => 100,
    ])->assertForbidden();

    expect(Service::count())->toBe(0);
});

test('owner can update a service and keep images when none are uploaded', function () {
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    $service = makeService($provider, $category, ['images' => ['/storage/services/old.jpg']]);

    $response = $this->actingAs($provider)->post("/services/{$service->id}", [
        'name' => 'Updated name',
        'description' => 'Updated description',
        'price' => 700,
        'category_id' => $category->id,
        'fare_per_km' => 30,
        'initial_fare' => 120,
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));

    $service->refresh();
    expect($service->name)->toBe('Updated name')
        ->and($service->images)->toBe(['/storage/services/old.jpg']);
});

test('owner can replace images when uploading new ones', function () {
    Storage::fake('public');
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    $service = makeService($provider, $category, ['images' => ['/storage/services/old.jpg']]);

    $response = $this->actingAs($provider)->post("/services/{$service->id}", [
        'name' => $service->name,
        'description' => $service->description,
        'price' => $service->price,
        'category_id' => $category->id,
        'fare_per_km' => $service->fare_per_km,
        'initial_fare' => $service->initial_fare,
        'images' => [UploadedFile::fake()->create('new.jpg', 100, 'image/jpeg')],
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));

    $service->refresh();
    expect($service->images)->toHaveCount(1)
        ->and($service->images[0])->not->toBe('/storage/services/old.jpg')
        ->and($service->images[0])->toStartWith('/storage/services/');
});

test('provider cannot manage another providers service', function () {
    $owner = User::factory()->serviceProvider()->create();
    $other = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    $service = makeService($owner, $category);

    $this->actingAs($other)->get("/services/{$service->id}/edit")->assertForbidden();
    $this->actingAs($other)->post("/services/{$service->id}", [
        'name' => 'Hijacked',
        'description' => 'Hijacked',
        'price' => 1,
        'category_id' => $category->id,
        'fare_per_km' => 1,
        'initial_fare' => 1,
    ])->assertForbidden();
    $this->actingAs($other)->delete("/services/{$service->id}")->assertForbidden();

    expect($service->refresh()->name)->toBe($service->name);
});

test('admin can manage any service', function () {
    $owner = User::factory()->serviceProvider()->create();
    $admin = User::factory()->admin()->create();
    $category = makeCategory();
    $service = makeService($owner, $category);

    $this->actingAs($admin)->get("/services/{$service->id}/edit")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Service/Edit')
            ->where('service.id', $service->id));

    $this->actingAs($admin)->post("/services/{$service->id}", [
        'name' => 'Admin edited',
        'description' => $service->description,
        'price' => $service->price,
        'category_id' => $category->id,
        'fare_per_km' => $service->fare_per_km,
        'initial_fare' => $service->initial_fare,
    ])->assertRedirect(route('dashboard', absolute: false));

    expect($service->refresh()->name)->toBe('Admin edited');

    $this->actingAs($admin)->delete("/services/{$service->id}")
        ->assertRedirect(route('dashboard', absolute: false));

    expect(Service::find($service->id))->toBeNull();
});

test('service detail page renders ratings', function () {
    $provider = User::factory()->serviceProvider()->create();
    $category = makeCategory();
    $service = makeService($provider, $category);

    $this->actingAs(User::factory()->create())
        ->get("/services/{$service->id}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Service/Show')
            ->where('service.id', $service->id));
});

test('service index returns all services to admin and own services to providers', function () {
    $category = makeCategory();
    $provider = User::factory()->serviceProvider()->create();
    $otherProvider = User::factory()->serviceProvider()->create();
    makeService($provider, $category);
    makeService($otherProvider, $category, ['name' => 'Roof repair']);

    $this->actingAs($provider)->getJson('/services')
        ->assertOk()
        ->assertJsonCount(1);

    $this->actingAs(User::factory()->admin()->create())->getJson('/services')
        ->assertOk()
        ->assertJsonCount(2);
});

test('service creation validates required attributes', function () {
    $provider = User::factory()->serviceProvider()->create();

    $this->actingAs($provider)
        ->from('/services/create')
        ->post('/services', [])
        ->assertSessionHasErrors([
            'name',
            'description',
            'price',
            'images',
            'category_id',
            'fare_per_km',
            'initial_fare',
        ]);

    expect(Service::count())->toBe(0);
});
