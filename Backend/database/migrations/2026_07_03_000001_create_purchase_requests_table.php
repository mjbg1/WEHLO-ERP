<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('purchase_requests', function (Blueprint $table) {
            $table->id();
            $table->string('request_number')->unique();

            $table->unsignedBigInteger('vendor_id');
            $table->string('requested_by')->nullable();
            $table->string('status')->default('pending');
            $table->text('notes')->nullable();
            $table->date('requested_date')->nullable();

            $table->timestamps();

            $table->foreign('vendor_id')->references('id')->on('vendors')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('purchase_requests');
    }
};

