<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $this->removePlaceholderData();

        $providers = [
            [
                'first_name' => 'Juan', 'middle_name' => 'Santos', 'last_name' => 'Dela Cruz',
                'email' => 'juan.delacruz@provider.test',
                'contact_number' => '09171234501', 'address' => '123 San Jose Road, Canelar, Zamboanga City',
                'lat' => '6.9214', 'lng' => '122.0790',
            ],
            [
                'first_name' => 'Maria', 'middle_name' => 'Reyes', 'last_name' => 'Santos',
                'email' => 'maria.santos@provider.test',
                'contact_number' => '09171234502', 'address' => '45 R.T. Lim Blvd, Tetuan, Zamboanga City',
                'lat' => '6.9167', 'lng' => '122.0833',
            ],
            [
                'first_name' => 'Pedro', 'middle_name' => 'Garcia', 'last_name' => 'Reyes',
                'email' => 'pedro.reyes@provider.test',
                'contact_number' => '09171234503', 'address' => '78 Gov. Lim Ave, Tumaga, Zamboanga City',
                'lat' => '6.9333', 'lng' => '122.0667',
            ],
            [
                'first_name' => 'Ana', 'middle_name' => 'Lopez', 'last_name' => 'Garcia',
                'email' => 'ana.garcia@provider.test',
                'contact_number' => '09171234504', 'address' => '12 Putik Road, Putik, Zamboanga City',
                'lat' => '6.9333', 'lng' => '122.0833',
            ],
            [
                'first_name' => 'Jose', 'middle_name' => 'Mendoza', 'last_name' => 'Ramos',
                'email' => 'jose.ramos@provider.test',
                'contact_number' => '09171234505', 'address' => '56 Divisoria Street, Divisoria, Zamboanga City',
                'lat' => '6.9083', 'lng' => '122.0750',
            ],
            [
                'first_name' => 'Liza', 'middle_name' => 'Cruz', 'last_name' => 'Mendoza',
                'email' => 'liza.mendoza@provider.test',
                'contact_number' => '09171234506', 'address' => '90 Guiwan Road, Guiwan, Zamboanga City',
                'lat' => '6.9167', 'lng' => '122.0667',
            ],
            [
                'first_name' => 'Mark', 'middle_name' => 'Bautista', 'last_name' => 'Villanueva',
                'email' => 'mark.villanueva@provider.test',
                'contact_number' => '09171234507', 'address' => '34 San Roque Street, San Roque, Zamboanga City',
                'lat' => '6.9083', 'lng' => '122.0667',
            ],
            [
                'first_name' => 'Grace', 'middle_name' => 'Diaz', 'last_name' => 'Bautista',
                'email' => 'grace.bautista@provider.test',
                'contact_number' => '09171234508', 'address' => '21 Baliwasan Road, Baliwasan, Zamboanga City',
                'lat' => '6.9083', 'lng' => '122.0833',
            ],
            [
                'first_name' => 'Carlo', 'middle_name' => 'Ramos', 'last_name' => 'Aquino',
                'email' => 'carlo.aquino@provider.test',
                'contact_number' => '09171234509', 'address' => '67 Calarian Road, Calarian, Zamboanga City',
                'lat' => '6.9167', 'lng' => '122.0500',
            ],
            [
                'first_name' => 'Rhea', 'middle_name' => 'Castro', 'last_name' => 'Fernandez',
                'email' => 'rhea.fernandez@provider.test',
                'contact_number' => '09171234510', 'address' => '88 Pasonanca Road, Pasonanca, Zamboanga City',
                'lat' => '6.9500', 'lng' => '122.0500',
            ],
        ];

        $providerModels = [];
        foreach ($providers as $provider) {
            $providerModels[$provider['email']] = User::updateOrCreate(
                ['email' => $provider['email']],
                $provider + [
                    'role' => 'service_provider',
                    'completed' => true,
                    'status' => 'active',
                    'password' => 'password',
                ]
            );
        }

        $categories = Category::pluck('id', 'name');

        $services = [
            'juan.delacruz@provider.test' => [
                [
                    'name' => 'Leak Detection & Pipe Repair',
                    'category' => 'Plumbing',
                    'description' => 'Fast and reliable leak detection, pipe repair, and faucet replacement for kitchens and bathrooms. Includes a free inspection and upfront quote before any work starts.',
                    'price' => 650, 'initial_fare' => 150, 'fare_per_km' => 20,
                ],
                [
                    'name' => 'Bathroom Plumbing Installation',
                    'category' => 'Plumbing',
                    'description' => 'Complete plumbing installation for new bathrooms, including fixtures, drainage, and water supply lines. Clean workmanship guaranteed with a 30-day service warranty.',
                    'price' => 2500, 'initial_fare' => 200, 'fare_per_km' => 25,
                ],
            ],
            'maria.santos@provider.test' => [
                [
                    'name' => 'Deep House Cleaning',
                    'category' => 'Cleaning',
                    'description' => 'Thorough top-to-bottom cleaning of your home including kitchen, bathrooms, bedrooms, and living areas. Eco-friendly cleaning supplies provided by our trained team.',
                    'price' => 1200, 'initial_fare' => 100, 'fare_per_km' => 15,
                ],
                [
                    'name' => 'Sofa & Carpet Cleaning',
                    'category' => 'Cleaning',
                    'description' => 'Professional steam cleaning for sofas, mattresses, and carpets. Removes deep stains, dust mites, and odors to leave your furniture fresh and hygienic.',
                    'price' => 900, 'initial_fare' => 120, 'fare_per_km' => 15,
                ],
            ],
            'pedro.reyes@provider.test' => [
                [
                    'name' => 'House Wiring & Rewiring',
                    'category' => 'Electrical',
                    'description' => 'Safe and code-compliant electrical wiring and rewiring services for homes and small offices. Licensed electrician with emergency troubleshooting available.',
                    'price' => 1800, 'initial_fare' => 200, 'fare_per_km' => 25,
                ],
                [
                    'name' => 'Outlet & Switch Installation',
                    'category' => 'Electrical',
                    'description' => 'Installation and replacement of electrical outlets, switches, and light fixtures. Includes load checking and secure mounting for indoor and outdoor use.',
                    'price' => 450, 'initial_fare' => 120, 'fare_per_km' => 18,
                ],
            ],
            'ana.garcia@provider.test' => [
                [
                    'name' => 'Interior Wall Painting',
                    'category' => 'Painting',
                    'description' => 'Smooth, even interior painting with proper surface preparation and premium paint. We protect your furniture and clean up after every job.',
                    'price' => 1500, 'initial_fare' => 150, 'fare_per_km' => 18,
                ],
                [
                    'name' => 'Exterior House Painting',
                    'category' => 'Painting',
                    'description' => 'Weather-resistant exterior painting for walls, fences, and gates. Includes pressure washing, priming, and two finishing coats.',
                    'price' => 3500, 'initial_fare' => 250, 'fare_per_km' => 20,
                ],
            ],
            'jose.ramos@provider.test' => [
                [
                    'name' => 'AC Cleaning & Maintenance',
                    'category' => 'Air Conditioning',
                    'description' => 'Complete aircon cleaning, refrigerant check, and preventive maintenance for split and window-type units. Keeps your unit efficient and cools faster.',
                    'price' => 750, 'initial_fare' => 180, 'fare_per_km' => 22,
                ],
                [
                    'name' => 'AC Installation & Repair',
                    'category' => 'Air Conditioning',
                    'description' => 'Professional AC installation, relocation, and repair services. Includes bracket mounting, vacuum testing, and system diagnostics.',
                    'price' => 2200, 'initial_fare' => 250, 'fare_per_km' => 25,
                ],
            ],
            'liza.mendoza@provider.test' => [
                [
                    'name' => 'Lawn Mowing & Maintenance',
                    'category' => 'Gardening',
                    'description' => 'Regular lawn mowing, trimming, and cleanup to keep your yard neat and healthy. Price covers typical residential yards.',
                    'price' => 500, 'initial_fare' => 100, 'fare_per_km' => 15,
                ],
                [
                    'name' => 'Tree Trimming & Landscaping',
                    'category' => 'Gardening',
                    'description' => 'Tree and shrub trimming, garden bed maintenance, and basic landscaping. Experienced crew with proper tools and debris disposal.',
                    'price' => 1100, 'initial_fare' => 150, 'fare_per_km' => 18,
                ],
            ],
            'mark.villanueva@provider.test' => [
                [
                    'name' => 'Custom Cabinet Making',
                    'category' => 'Carpentry',
                    'description' => 'Custom-built cabinets, shelves, and closets measured to your space. Quality hardwood or laminate finishes with neat installation.',
                    'price' => 4000, 'initial_fare' => 300, 'fare_per_km' => 20,
                ],
                [
                    'name' => 'Door & Furniture Repair',
                    'category' => 'Carpentry',
                    'description' => 'Repair of squeaky doors, broken hinges, loose tables, chairs, and other wooden furniture. Quick on-site fixes with quality materials.',
                    'price' => 600, 'initial_fare' => 120, 'fare_per_km' => 18,
                ],
            ],
            'grace.bautista@provider.test' => [
                [
                    'name' => 'General Pest Control',
                    'category' => 'Pest Control',
                    'description' => 'Safe treatment for cockroaches, ants, mosquitoes, and rats in homes and apartments. Includes follow-up visit and pet-friendly options.',
                    'price' => 850, 'initial_fare' => 150, 'fare_per_km' => 20,
                ],
                [
                    'name' => 'Termite Treatment',
                    'category' => 'Pest Control',
                    'description' => 'Targeted termite inspection and treatment with soil and wood application. Protects furniture, doors, and structural wood.',
                    'price' => 2800, 'initial_fare' => 300, 'fare_per_km' => 25,
                ],
            ],
            'carlo.aquino@provider.test' => [
                [
                    'name' => 'Refrigerator Repair',
                    'category' => 'Appliance Repair',
                    'description' => 'Diagnosis and repair of refrigerators not cooling, leaking, or making unusual noise. Genuine replacement parts and same-day service available.',
                    'price' => 800, 'initial_fare' => 180, 'fare_per_km' => 20,
                ],
                [
                    'name' => 'Washing Machine Repair',
                    'category' => 'Appliance Repair',
                    'description' => 'Repair of top-load and front-load washing machines with drainage, spin, or control issues. Includes inspection and service warranty.',
                    'price' => 750, 'initial_fare' => 150, 'fare_per_km' => 20,
                ],
            ],
            'rhea.fernandez@provider.test' => [
                [
                    'name' => 'Local House Moving',
                    'category' => 'Moving',
                    'description' => 'Affordable local moving service with careful packing, loading, transport, and unloading. Crew and basic protective materials included.',
                    'price' => 3500, 'initial_fare' => 400, 'fare_per_km' => 35,
                ],
                [
                    'name' => 'Furniture Delivery & Hauling',
                    'category' => 'Moving',
                    'description' => 'Fast delivery and hauling of appliances, furniture, and bulky items. Ideal for store pickups or decluttering jobs.',
                    'price' => 1200, 'initial_fare' => 250, 'fare_per_km' => 30,
                ],
            ],
        ];

        foreach ($services as $email => $items) {
            $provider = $providerModels[$email];

            foreach ($items as $item) {
                if (! isset($categories[$item['category']])) {
                    continue;
                }

                $slug = Str::slug($item['name']);

                Service::updateOrCreate(
                    ['name' => $item['name'], 'user_id' => $provider->id],
                    [
                        'description' => $item['description'],
                        'price' => $item['price'],
                        'images' => ["https://picsum.photos/seed/{$slug}/800/600"],
                        'category_id' => $categories[$item['category']],
                        'initial_fare' => $item['initial_fare'],
                        'fare_per_km' => $item['fare_per_km'],
                    ]
                );
            }
        }
    }

    private function removePlaceholderData(): void
    {
        $placeholder = User::where('email', 'provider@example.com')->first();

        if ($placeholder) {
            Service::where('user_id', $placeholder->id)->delete();
            $placeholder->delete();
        }
    }
}
