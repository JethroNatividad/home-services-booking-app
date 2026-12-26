<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Redirect;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index()
    {
        if (Auth::user()->role === 'admin') {
            $services = Service::all();
        } else {
            $services = Service::where('user_id', Auth::id())->get();
        }

        return response()->json($services);
    }

    public function create(): Response
    {
        Gate::authorize('create', Service::class);

        return inertia('Service/Create', [
            'categories' => Category::all(),
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Service::class);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'images' => 'required|array|min:1',
            'images.*' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'category_id' => 'required|exists:categories,id',
            'fare_per_km' => 'required|numeric',
            'initial_fare' => 'required|numeric',
        ]);

        $validated['user_id'] = Auth::id();
        $validated['images'] = $this->storeImages($request->file('images', []));

        Service::create($validated);

        return Redirect::route('dashboard');
    }

    public function show(Service $service): Response
    {
        return inertia('Service/Show', [
            'service' => $service->load(['user', 'category', 'ratings.user']),
        ]);
    }

    public function edit(Service $service)
    {
        Gate::authorize('manage', $service);

        return inertia('Service/Edit', [
            'service' => $service->load('category'),
            'categories' => Category::all(),
        ]);
    }

    public function update(Request $request, Service $service)
    {
        Gate::authorize('manage', $service);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'images' => 'nullable|array|min:1',
            'images.*' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'category_id' => 'required|exists:categories,id',
            'fare_per_km' => 'required|numeric',
            'initial_fare' => 'required|numeric',
        ]);

        $validated['images'] = $request->hasFile('images')
            ? $this->storeImages($request->file('images'))
            : ($service->images ?? []);

        $service->update($validated);

        return Redirect::route('dashboard');
    }

    public function destroy(Service $service)
    {
        Gate::authorize('manage', $service);

        $service->delete();

        return Redirect::route('dashboard');
    }

    /**
     * @param  array<int, \Illuminate\Http\UploadedFile>  $images
     * @return array<int, string>
     */
    private function storeImages(array $images): array
    {
        return collect($images)
            ->map(fn ($image) => '/storage/'.$image->store('services', 'public'))
            ->all();
    }
}
