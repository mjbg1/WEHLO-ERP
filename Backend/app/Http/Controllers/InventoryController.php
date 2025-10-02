<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index()
    {
        return Inventory::all();
    }

    public function show($id)
    {
        $inventory = Inventory::find($id);
        if (!$inventory) {
            return response()->json(['message' => 'Inventory not found'], 404);
        }
        return $inventory;
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'item_name' => 'required|string|max:255',
            'sku' => 'required|string|max:255|unique:inventories',
            'barcode_upc' => 'nullable|string|max:255',
            'item_description' => 'nullable|string',
            'category' => 'required|string|max:255',
            'subcategory' => 'nullable|string|max:255',
            'quantity_on_hand' => 'required|integer',
            'unit_of_measure' => 'nullable|string|max:255',
            'reorder_level' => 'nullable|integer',
            'reorder_quantity' => 'nullable|integer',
            'maximum_stock_level' => 'nullable|integer',
            'reserved_quantity' => 'nullable|integer',
            'available_quantity' => 'nullable|integer',
            'unit_cost' => 'nullable|numeric',
            'unit_price' => 'nullable|numeric',
            'total_value' => 'nullable|numeric',
            'markup_percentage' => 'nullable|numeric',
            'currency' => 'nullable|string|max:10',
            'supplier_name' => 'nullable|string|max:255',
            'supplier_code' => 'nullable|string|max:255',
            'supplier_contact' => 'nullable|string|max:255',
            'alternative_suppliers' => 'nullable|array',
            'lead_time' => 'nullable|integer',
            'warehouse_location' => 'nullable|string|max:255',
            'bin_shelf_location' => 'nullable|string|max:255',
            'zone' => 'nullable|string|max:255',
            'storage_conditions' => 'nullable|string|max:255',
            'date_added' => 'nullable|date',
            'last_restocked' => 'nullable|date',
            'last_sold_used' => 'nullable|date',
            'expiry_date' => 'nullable|date',
            'manufacture_date' => 'nullable|date',
            'last_counted' => 'nullable|date',
            'status' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'stock_status' => 'nullable|string|max:255',
            'batch_lot_number' => 'nullable|string|max:255',
            'serial_numbers' => 'nullable|array',
            'weight' => 'nullable|numeric',
            'dimensions' => 'nullable|string|max:255',
            'package_type' => 'nullable|string|max:255',
            'hs_code' => 'nullable|string|max:255',
            'tax_category' => 'nullable|string|max:255',
            'warranty_period' => 'nullable|string|max:255',
            'notes_comments' => 'nullable|string',
            'last_purchase_order' => 'nullable|string|max:255',
            'last_sales_order' => 'nullable|string|max:255',
            'average_daily_usage' => 'nullable|numeric',
            'turnover_rate' => 'nullable|numeric',
            'days_in_stock' => 'nullable|integer',
            'product_images' => 'nullable|array',
            'specification_sheets' => 'nullable|string',
            'safety_data_sheets' => 'nullable|string',
            'certificates' => 'nullable|string',
        ]);

        $inventory = Inventory::create($validated);
        return response()->json($inventory, 201);
    }

    public function update(Request $request, $id)
    {
        $inventory = Inventory::find($id);
        if (!$inventory) {
            return response()->json(['message' => 'Inventory not found'], 404);
        }

        $validated = $request->validate([
            'item_name' => 'sometimes|required|string|max:255',
            'sku' => 'sometimes|required|string|max:255|unique:inventories,sku,' . $id,
            'barcode_upc' => 'nullable|string|max:255',
            'item_description' => 'nullable|string',
            'category' => 'sometimes|required|string|max:255',
            'subcategory' => 'nullable|string|max:255',
            'quantity_on_hand' => 'sometimes|required|integer',
            'unit_of_measure' => 'nullable|string|max:255',
            'reorder_level' => 'nullable|integer',
            'reorder_quantity' => 'nullable|integer',
            'maximum_stock_level' => 'nullable|integer',
            'reserved_quantity' => 'nullable|integer',
            'available_quantity' => 'nullable|integer',
            'unit_cost' => 'nullable|numeric',
            'unit_price' => 'nullable|numeric',
            'total_value' => 'nullable|numeric',
            'markup_percentage' => 'nullable|numeric',
            'currency' => 'nullable|string|max:10',
            'supplier_name' => 'nullable|string|max:255',
            'supplier_code' => 'nullable|string|max:255',
            'supplier_contact' => 'nullable|string|max:255',
            'alternative_suppliers' => 'nullable|array',
            'lead_time' => 'nullable|integer',
            'warehouse_location' => 'nullable|string|max:255',
            'bin_shelf_location' => 'nullable|string|max:255',
            'zone' => 'nullable|string|max:255',
            'storage_conditions' => 'nullable|string|max:255',
            'date_added' => 'nullable|date',
            'last_restocked' => 'nullable|date',
            'last_sold_used' => 'nullable|date',
            'expiry_date' => 'nullable|date',
            'manufacture_date' => 'nullable|date',
            'last_counted' => 'nullable|date',
            'status' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'stock_status' => 'nullable|string|max:255',
            'batch_lot_number' => 'nullable|string|max:255',
            'serial_numbers' => 'nullable|array',
            'weight' => 'nullable|numeric',
            'dimensions' => 'nullable|string|max:255',
            'package_type' => 'nullable|string|max:255',
            'hs_code' => 'nullable|string|max:255',
            'tax_category' => 'nullable|string|max:255',
            'warranty_period' => 'nullable|string|max:255',
            'notes_comments' => 'nullable|string',
            'last_purchase_order' => 'nullable|string|max:255',
            'last_sales_order' => 'nullable|string|max:255',
            'average_daily_usage' => 'nullable|numeric',
            'turnover_rate' => 'nullable|numeric',
            'days_in_stock' => 'nullable|integer',
            'product_images' => 'nullable|array',
            'specification_sheets' => 'nullable|string',
            'safety_data_sheets' => 'nullable|string',
            'certificates' => 'nullable|string',
        ]);

        $inventory->update($validated);
        return response()->json($inventory);
    }

    public function destroy($id)
    {
        $inventory = Inventory::find($id);
        if (!$inventory) {
            return response()->json(['message' => 'Inventory not found'], 404);
        }

        $inventory->delete();
        return response()->json(['message' => 'Inventory deleted']);
    }
}
