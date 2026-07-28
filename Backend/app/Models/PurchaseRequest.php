<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PurchaseRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'request_number',
        'vendor_id',
        'requested_by',
        'status',
        'notes',
        'requested_date',
    ];

    protected $casts = [
        'requested_date' => 'date',
    ];
}

