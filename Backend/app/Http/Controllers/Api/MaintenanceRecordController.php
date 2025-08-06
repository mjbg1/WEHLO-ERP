<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MaintenanceRecord;
use App\Models\Asset;
use App\Models\AssetHistory;
use Illuminate\Http\Request;

class MaintenanceRecordController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $records = MaintenanceRecord::with(['asset', 'user'])->get();
        return response()->json($records);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'asset_id' => 'required|exists:assets,id',
            'user_id' => 'required|exists:users,id',
            'type' => 'required|in:preventive,corrective,emergency',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'scheduled_date' => 'nullable|date',
            'completed_date' => 'nullable|date',
            'cost' => 'nullable|numeric|min:0',
            'status' => 'required|in:scheduled,in_progress,completed,cancelled',
            'notes' => 'nullable|string',
        ]);

        $record = MaintenanceRecord::create($validated);
        
        // Log the maintenance record creation
        AssetHistory::create([
            'asset_id' => $record->asset_id,
            'user_id' => auth()->id(),
            'action' => 'maintenance_scheduled',
            'description' => 'Maintenance scheduled: ' . $record->title,
            'new_values' => $record->toArray(),
        ]);

        return response()->json($record->load(['asset', 'user']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(MaintenanceRecord $maintenanceRecord)
    {
        $maintenanceRecord->load(['asset', 'user']);
        return response()->json($maintenanceRecord);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, MaintenanceRecord $maintenanceRecord)
    {
        $validated = $request->validate([
            'asset_id' => 'required|exists:assets,id',
            'user_id' => 'required|exists:users,id',
            'type' => 'required|in:preventive,corrective,emergency',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'scheduled_date' => 'nullable|date',
            'completed_date' => 'nullable|date',
            'cost' => 'nullable|numeric|min:0',
            'status' => 'required|in:scheduled,in_progress,completed,cancelled',
            'notes' => 'nullable|string',
        ]);

        $oldValues = $maintenanceRecord->toArray();
        $maintenanceRecord->update($validated);
        
        // Log the maintenance record update
        AssetHistory::create([
            'asset_id' => $maintenanceRecord->asset_id,
            'user_id' => auth()->id(),
            'action' => 'maintenance_updated',
            'description' => 'Maintenance updated: ' . $maintenanceRecord->title,
            'old_values' => $oldValues,
            'new_values' => $maintenanceRecord->toArray(),
        ]);

        return response()->json($maintenanceRecord->load(['asset', 'user']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(MaintenanceRecord $maintenanceRecord)
    {
        // Log the maintenance record deletion
        AssetHistory::create([
            'asset_id' => $maintenanceRecord->asset_id,
            'user_id' => auth()->id(),
            'action' => 'maintenance_deleted',
            'description' => 'Maintenance deleted: ' . $maintenanceRecord->title,
            'old_values' => $maintenanceRecord->toArray(),
        ]);

        $maintenanceRecord->delete();
        return response()->json(null, 204);
    }

    /**
     * Get maintenance records for a specific asset.
     */
    public function byAsset(Request $request)
    {
        $assetId = $request->query('asset_id');
        $records = MaintenanceRecord::where('asset_id', $assetId)->with(['asset', 'user'])->get();
        return response()->json($records);
    }

    /**
     * Get overdue maintenance records.
     */
    public function overdue()
    {
        $records = MaintenanceRecord::where('status', 'scheduled')
            ->where('scheduled_date', '<', now())
            ->with(['asset', 'user'])
            ->get();
        
        return response()->json($records);
    }

    /**
     * Complete maintenance record.
     */
    public function complete(Request $request, MaintenanceRecord $maintenanceRecord)
    {
        $validated = $request->validate([
            'completed_date' => 'required|date',
            'cost' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $maintenanceRecord->update([
            'completed_date' => $validated['completed_date'],
            'cost' => $validated['cost'] ?? $maintenanceRecord->cost,
            'status' => 'completed',
            'notes' => $validated['notes'] ?? $maintenanceRecord->notes,
        ]);

        // Log the maintenance completion
        AssetHistory::create([
            'asset_id' => $maintenanceRecord->asset_id,
            'user_id' => auth()->id(),
            'action' => 'maintenance_completed',
            'description' => 'Maintenance completed: ' . $maintenanceRecord->title,
            'new_values' => $maintenanceRecord->toArray(),
        ]);

        return response()->json($maintenanceRecord->load(['asset', 'user']));
    }
}
