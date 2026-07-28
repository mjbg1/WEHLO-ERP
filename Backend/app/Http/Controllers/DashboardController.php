<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Quick dashboard overview for the frontend.
     *
     * Returns procurement-focused metrics (no financial management fields).
     */
    public function procurementOverview(Request $request)
    {
        // Inventory aggregates
        $inventoryCount = Inventory::count();
        $lowStockCount = Inventory::whereRaw('quantity_on_hand <= COALESCE(reorder_level, 0)')->count();

        // Pending procurement signals (best-effort based on available columns)
        // If your dataset uses different semantics, adjust these rules.
        $activeStockCount = Inventory::where('status', 'active')->count();
        $inStockCount = Inventory::where('stock_status', 'in_stock')->count();

        // Suppliers aggregates
        $supplierCount = Supplier::count();
        $activeSupplierCount = Supplier::where('status', 'active')->count();

        // Top-low-stock items (useful for procurement requests)
        $topLowStock = Inventory::
            select([
                'id',
                'item_name',
                'sku',
                'category',
                'quantity_on_hand',
                'reorder_level',
                'available_quantity',
                'stock_status',
            ])
            ->orderBy(DB::raw('COALESCE(reorder_level, 0) - quantity_on_hand'), 'desc')
            ->limit(10)
            ->get();

        // Recent inventory additions (for "procurement request" context)
        $recentInventories = Inventory::select(['id', 'item_name', 'sku', 'category', 'quantity_on_hand', 'date_added', 'status'])
            ->orderByDesc('created_at')
            ->limit(10)
            ->get();

        return response()->json([
            'counts' => [
                'inventoryCount' => (int) $inventoryCount,
                'lowStockCount' => (int) $lowStockCount,
                'activeStockCount' => (int) $activeStockCount,
                'inStockCount' => (int) $inStockCount,
                'supplierCount' => (int) $supplierCount,
                'activeSupplierCount' => (int) $activeSupplierCount,
            ],
            'topLowStock' => $topLowStock,
            'recentInventories' => $recentInventories,
        ]);
    }
}

