<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function index(Request $request): Response
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Unauthorized action.');
        }

        return inertia('Admin/Users/Users', [
            'users' => User::where('id', '!=', Auth::id())->get(),
        ]);
    }

    public function ban(User $user, Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Unauthorized action.');
        }

        $user->update(['status' => 'banned']);
    }

    public function unban(User $user, Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Unauthorized action.');
        }

        $user->update(['status' => 'active']);
    }
}
