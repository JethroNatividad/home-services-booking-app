<?php

/*
|--------------------------------------------------------------------------
| Test Case
|--------------------------------------------------------------------------
|
| The closure you provide to your test functions is always bound to a specific PHPUnit test
| case class. By default, that class is "PHPUnit\Framework\TestCase". Of course, you may
| need to change it using the "pest()" function to bind a different classes or traits.
|
*/

pest()->extend(Tests\TestCase::class)
    ->use(Illuminate\Foundation\Testing\RefreshDatabase::class)
    ->in('Feature');

/*
|--------------------------------------------------------------------------
| Expectations
|--------------------------------------------------------------------------
|
| When you're writing tests, you often need to check that values meet certain conditions. The
| "expect()" function gives you access to a set of "expectations" methods that you can use
| to assert different things. Of course, you may extend the Expectation API at any time.
|
*/

expect()->extend('toBeOne', function () {
    return $this->toBe(1);
});

/*
|--------------------------------------------------------------------------
| Functions
|--------------------------------------------------------------------------
|
| While Pest is very powerful out-of-the-box, you may have some testing code specific to your
| project that you don't want to repeat in every file. Here you can also expose helpers as
| global functions to help you to reduce the number of lines of code in your test files.
|
*/

function something()
{
    // ..
}

function makeCategory(array $attributes = []): \App\Models\Category
{
    return \App\Models\Category::create(array_merge([
        'name' => 'Plumbing',
        'description' => 'Plumbing services',
    ], $attributes));
}

function makeService(\App\Models\User $provider, \App\Models\Category $category, array $attributes = []): \App\Models\Service
{
    return \App\Models\Service::create(array_merge([
        'user_id' => $provider->id,
        'name' => 'Leak repair',
        'description' => 'Fix leaking pipes',
        'price' => 500,
        'images' => [],
        'category_id' => $category->id,
        'fare_per_km' => 20,
        'initial_fare' => 150,
    ], $attributes));
}

function makeBooking(\App\Models\User $customer, \App\Models\Service $service, array $attributes = []): \App\Models\Booking
{
    return \App\Models\Booking::create(array_merge([
        'user_id' => $customer->id,
        'service_id' => $service->id,
        'datetime' => now()->addDay(),
        'status' => 'pending',
        'distance' => 5,
        'fare' => 250,
    ], $attributes));
}
