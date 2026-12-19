<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Plumbing', 'description' => 'Leak repairs, pipe installation, drain cleaning, and water heater services.'],
            ['name' => 'Electrical', 'description' => 'Wiring, outlet installation, lighting, panel upgrades, and electrical repairs.'],
            ['name' => 'Cleaning', 'description' => 'Deep cleaning, regular house cleaning, and post-construction cleanup.'],
            ['name' => 'Carpentry', 'description' => 'Furniture repair, cabinetry, framing, and custom woodwork.'],
            ['name' => 'Painting', 'description' => 'Interior and exterior painting, drywall finishing, and touch-ups.'],
            ['name' => 'Air Conditioning', 'description' => 'AC installation, maintenance, and repair services.'],
            ['name' => 'Gardening', 'description' => 'Lawn care, landscaping, tree trimming, and garden maintenance.'],
            ['name' => 'Pest Control', 'description' => 'Extermination, termite treatment, and preventative pest management.'],
            ['name' => 'Appliance Repair', 'description' => 'Repair and maintenance for household appliances.'],
            ['name' => 'Moving', 'description' => 'Local moving, hauling, and furniture delivery services.'],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['name' => $category['name']],
                ['description' => $category['description']]
            );
        }
    }
}
