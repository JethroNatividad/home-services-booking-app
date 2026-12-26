<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        if ($user->role === 'service_provider') {
            return inertia('ServiceProvider/Dashboard', [
                'services' => Service::where('user_id', $user->id)
                    ->with(['user', 'category'])
                    ->get(),
                'categories' => Category::all(),
            ]);
        }

        if ($user->role === 'admin') {
            return inertia('Admin/Dashboard', [
                'services' => Service::with(['user', 'category'])->get(),
                'categories' => Category::all(),
            ]);
        }

        return inertia('Customer/Dashboard', [
            'services' => Service::with(['user', 'category'])->get(),
            'categories' => Category::all(),
        ]);
    }
}
