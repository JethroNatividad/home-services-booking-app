<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

abstract class ServiceRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    protected function serviceRules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'category_id' => 'required|exists:categories,id',
            'fare_per_km' => 'required|numeric',
            'initial_fare' => 'required|numeric',
        ];
    }
}
