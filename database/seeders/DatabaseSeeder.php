<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'first_name' => 'Admin',
                'last_name' => 'User',
                'role' => 'admin',
                'completed' => true,
                'password' => 'password',
            ]
        );

        User::firstOrCreate(
            ['email' => 'customer@example.com'],
            [
                'first_name' => 'Sample',
                'last_name' => 'Customer',
                'role' => 'customer',
                'completed' => true,
                'password' => 'password',
            ]
        );

        $this->call([
            CategorySeeder::class,
            ServiceSeeder::class,
        ]);
    }
}
