<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\AssetController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::prefix('v1')->group(function () {
    // Categories
    Route::apiResource('categories', CategoryController::class);
    
    // Assets
    Route::apiResource('assets', AssetController::class);
    Route::post('assets/{asset}/assign', [AssetController::class, 'assign']);
    Route::post('assets/{asset}/unassign', [AssetController::class, 'unassign']);
    Route::get('assets/status/{status}', [AssetController::class, 'byStatus']);
    Route::get('assets/category/{category_id}', [AssetController::class, 'byCategory']);
    Route::get('assets/location/{location_id}', [AssetController::class, 'byLocation']);
    Route::get('assets/requiring-maintenance', [AssetController::class, 'requiringMaintenance']);
});
