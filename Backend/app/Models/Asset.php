<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Asset extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'asset_tag',
        'description',
        'category_id',
        'location_id',
        'serial_number',
        'model',
        'manufacturer',
        'purchase_price',
        'purchase_date',
        'warranty_expiry',
        'status',
        'condition',
        'assigned_to',
        'assigned_date',
        'notes',
    ];

    protected $casts = [
        'purchase_date' => 'date',
        'warranty_expiry' => 'date',
        'assigned_date' => 'date',
        'purchase_price' => 'decimal:2',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function assignedUser()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function maintenanceRecords()
    {
        return $this->hasMany(MaintenanceRecord::class);
    }

    public function history()
    {
        return $this->hasMany(AssetHistory::class);
    }

    public function scopeAvailable($query)
    {
        return $query->where('status', 'available');
    }

    public function scopeInUse($query)
    {
        return $query->where('status', 'in_use');
    }

    public function scopeUnderMaintenance($query)
    {
        return $query->where('status', 'maintenance');
    }

    public function isOverdueMaintenance()
    {
        return $this->maintenanceRecords()
            ->where('status', 'scheduled')
            ->where('scheduled_date', '<', now())
            ->exists();
    }

    public function isWarrantyExpired()
    {
        return $this->warranty_expiry && $this->warranty_expiry < now();
    }
}
