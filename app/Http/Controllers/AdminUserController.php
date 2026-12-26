<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function index(Request $request): Response
    {
        return inertia('Admin/Users/Users', [
            'users' => User::where('id', '!=', $request->user()->id)->get(),
        ]);
    }

    public function ban(User $user)
    {
        $user->update(['status' => 'banned']);
    }

    public function unban(User $user)
    {
        $user->update(['status' => 'active']);
    }
}
