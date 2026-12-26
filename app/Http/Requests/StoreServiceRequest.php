<?php

namespace App\Http\Requests;

use App\Models\Service;
use Illuminate\Support\Facades\Gate;

class StoreServiceRequest extends ServiceRequest
{
    public function authorize(): bool
    {
        return Gate::allows('create', Service::class);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return array_merge($this->serviceRules(), [
            'images' => 'required|array|min:1',
            'images.*' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);
    }
}
