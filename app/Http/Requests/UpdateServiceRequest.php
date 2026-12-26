<?php

namespace App\Http\Requests;

use Illuminate\Support\Facades\Gate;

class UpdateServiceRequest extends ServiceRequest
{
    public function authorize(): bool
    {
        return Gate::allows('manage', $this->route('service'));
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return array_merge($this->serviceRules(), [
            'images' => 'nullable|array|min:1',
            'images.*' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);
    }
}
