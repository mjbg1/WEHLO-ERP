<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\VendorController;
use App\Http\Controllers\PurchaseRequestController;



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

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::apiResource('inventories', InventoryController::class);
Route::apiResource('suppliers', SupplierController::class);

Route::get('/dashboard/procurement', [DashboardController::class, 'procurementOverview']);

Route::apiResource('vendors', VendorController::class);
Route::apiResource('purchase-requests', PurchaseRequestController::class);



