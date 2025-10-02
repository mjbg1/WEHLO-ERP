<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventory extends Model
{
    use HasFactory;

    protected $fillable = [
        'item_name',
        'sku',
        'barcode_upc',
        'item_description',
        'category',
        'subcategory',
        'quantity_on_hand',
        'unit_of_measure',
        'reorder_level',
        'reorder_quantity',
        'maximum_stock_level',
        'reserved_quantity',
        'available_quantity',
        'unit_cost',
        'unit_price',
        'total_value',
        'markup_percentage',
        'currency',
        'supplier_name',
        'supplier_code',
        'supplier_contact',
        'alternative_suppliers',
        'lead_time',
        'warehouse_location',
        'bin_shelf_location',
        'zone',
        'storage_conditions',
        'date_added',
        'last_restocked',
        'last_sold_used',
        'expiry_date',
        'manufacture_date',
        'last_counted',
        'status',
        'condition',
        'stock_status',
        'batch_lot_number',
        'serial_numbers',
        'weight',
        'dimensions',
        'package_type',
        'hs_code',
        'tax_category',
        'warranty_period',
        'notes_comments',
        'last_purchase_order',
        'last_sales_order',
        'average_daily_usage',
        'turnover_rate',
        'days_in_stock',
        'product_images',
        'specification_sheets',
        'safety_data_sheets',
        'certificates'
    ];

    protected $casts = [
        'date_added' => 'date',
        'last_restocked' => 'date',
        'last_sold_used' => 'date',
        'expiry_date' => 'date',
        'manufacture_date' => 'date',
        'last_counted' => 'date',
        'quantity_on_hand' => 'integer',
        'reorder_level' => 'integer',
        'reorder_quantity' => 'integer',
        'maximum_stock_level' => 'integer',
        'reserved_quantity' => 'integer',
        'available_quantity' => 'integer',
        'unit_cost' => 'decimal:2',
        'unit_price' => 'decimal:2',
        'total_value' => 'decimal:2',
        'markup_percentage' => 'decimal:2',
        'lead_time' => 'integer',
        'average_daily_usage' => 'decimal:2',
        'turnover_rate' => 'decimal:2',
        'days_in_stock' => 'integer',
        'weight' => 'decimal:2',
        'alternative_suppliers' => 'array',
        'serial_numbers' => 'array',
        'product_images' => 'array'
    ];
}
