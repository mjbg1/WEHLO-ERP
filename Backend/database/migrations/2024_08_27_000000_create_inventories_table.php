<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('inventories', function (Blueprint $table) {
            $table->id();

            // Core Identification
            $table->string('item_name');
            $table->string('sku')->unique();
            $table->string('barcode_upc')->nullable();
            $table->text('item_description')->nullable();
            $table->string('category');
            $table->string('subcategory')->nullable();

            // Quantity & Stock
            $table->integer('quantity_on_hand')->default(0);
            $table->string('unit_of_measure')->default('pcs');
            $table->integer('reorder_level')->default(0);
            $table->integer('reorder_quantity')->default(0);
            $table->integer('maximum_stock_level')->nullable();
            $table->integer('reserved_quantity')->default(0);
            $table->integer('available_quantity')->default(0); // Calculated

            // Pricing & Value
            $table->decimal('unit_cost', 10, 2)->default(0);
            $table->decimal('unit_price', 10, 2)->default(0);
            $table->decimal('total_value', 10, 2)->default(0); // Calculated
            $table->decimal('markup_percentage', 5, 2)->default(0);
            $table->string('currency')->default('USD');

            // Supplier Information
            $table->string('supplier_name')->nullable();
            $table->string('supplier_code')->nullable();
            $table->string('supplier_contact')->nullable();
            $table->json('alternative_suppliers')->nullable(); // Array of suppliers
            $table->integer('lead_time')->nullable(); // Days

            // Location & Storage
            $table->string('warehouse_location')->nullable();
            $table->string('bin_shelf_location')->nullable();
            $table->string('zone')->nullable();
            $table->string('storage_conditions')->nullable();

            // Dates & Tracking
            $table->date('date_added')->nullable();
            $table->date('last_restocked')->nullable();
            $table->date('last_sold_used')->nullable();
            $table->date('expiry_date')->nullable();
            $table->date('manufacture_date')->nullable();
            $table->date('last_counted')->nullable();

            // Status & Condition
            $table->string('status')->default('active'); // active, discontinued, on_order
            $table->string('condition')->default('new'); // new, used, refurbished, damaged
            $table->string('stock_status')->default('in_stock'); // in_stock, low_stock, out_of_stock, overstock

            // Additional Tracking
            $table->string('batch_lot_number')->nullable();
            $table->json('serial_numbers')->nullable(); // Array of serials
            $table->decimal('weight', 8, 2)->nullable();
            $table->string('dimensions')->nullable(); // LxWxH
            $table->string('package_type')->nullable();
            $table->string('hs_code')->nullable();
            $table->string('tax_category')->nullable();
            $table->string('warranty_period')->nullable();
            $table->text('notes_comments')->nullable();

            // Movement History
            $table->string('last_purchase_order')->nullable();
            $table->string('last_sales_order')->nullable();
            $table->decimal('average_daily_usage', 8, 2)->default(0);
            $table->decimal('turnover_rate', 5, 2)->default(0);
            $table->integer('days_in_stock')->default(0);

            // Images & Documents
            $table->json('product_images')->nullable(); // Array of image URLs
            $table->text('specification_sheets')->nullable();
            $table->text('safety_data_sheets')->nullable();
            $table->text('certificates')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventories');
    }
};
