<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — Version 1 (Phase 1 MVP)
|--------------------------------------------------------------------------
|
| All Phase 1 endpoints live under /api/v1.
| When Phase 2/3/4 introduces breaking changes, create /api/v2 routes.
|
*/

Route::prefix('v1')->group(function () {

    Route::get('/test', function () {
        return response()->json([
            'message' => 'Backend is connected!',
            'db' => 'MySQL: ' . config('database.connections.mysql.database'),
            'time' => now()->toDateTimeString(),
        ]);
    });

    // Auth endpoints (Piece 2)
    // Route::post('/register', [AuthController::class, 'register']);
    // Route::post('/login', [AuthController::class, 'login']);
    // Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

    // Protected routes (require auth)
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', function (Request $request) {
            return $request->user();
        });
    });

});
