<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use App\Models\AssetHistory;
use App\Models\Category;
use App\Models\Location;
use Illuminate\Http\Request;

class AssetController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $assets = Asset::with(['category', 'location', 'assignedUser'])->get();
        return response()->json($assets);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'asset_tag' => 'required|string|max:255|unique:assets',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'location_id' => 'required|exists:locations,id',
            'serial_number' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'manufacturer' => 'nullable|string|max:255',
            'purchase_price' => 'nullable|numeric|min:0',
            'purchase_date' => 'nullable|date',
            'warranty_expiry' => 'nullable|date',
            'status' => 'required|in:available,in_use,maintenance,retired,damaged',
            'condition' => 'required|in:excellent,good,fair,poor,damaged',
            'assigned_to' => 'nullable|exists:users,id',
            'assigned_date' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        $asset = Asset::create($validated);
        
        // Log the creation
        AssetHistory::create([
            'asset_id' => $asset->id,
            'user_id' => auth()->id(),
            'action' => 'created',
            'description' => 'Asset created',
            'new_values' => $asset->toArray(),
        ]);

        return response()->json($asset->load(['category', 'location', 'assignedUser']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Asset $asset)
    {
        $asset->load(['category', 'location', 'assignedUser', 'maintenanceRecords', 'history']);
        return response()->json($asset);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Asset $asset)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'asset_tag' => 'required|string|max:255|unique:assets,asset_tag,' . $asset->id,
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'location_id' => 'required|exists:locations,id',
            'serial_number' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'manufacturer' => 'nullable|string|max:255',
            'purchase_price' => 'nullable|numeric|min:0',
            'purchase_date' => 'nullable|date',
            'warranty_expiry' => 'nullable|date',
            'status' => 'required|in:available,in_use,maintenance,retired,damaged',
            'condition' => 'required|in:excellent,good,fair,poor,damaged',
            'assigned_to' => 'nullable|exists:users,id',
            'assigned_date' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        $oldValues = $asset->toArray();
        $asset->update($validated);
        
        // Log the update
        AssetHistory::create([
            'asset_id' => $asset->id,
            'user_id' => auth()->id(),
            'action' => 'updated',
            'description' => 'Asset updated',
            'old_values' => $oldValues,
            'new_values' => $asset->toArray(),
        ]);

        return response()->json($asset->load(['category', 'location', 'assignedUser']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Asset $asset)
    {
        // Log the deletion
        AssetHistory::create([
            'asset_id' => $asset->id,
            'user_id' => auth()->id(),
            'action' => 'deleted',
            'description' => 'Asset deleted',
            'old_values' => $asset->toArray(),
        ]);

        $asset->delete();
        return response()->json(null, 204);
    }

    /**
     * Assign asset to user.
     */
    public function assign(Request $request, Asset $asset)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'assigned_date' => 'required|date',
        ]);

        $oldValues = $asset->toArray();
        $asset->update([
            'assigned_to' => $validated['user_id'],
            'assigned_date' => $validated['assigned_date'],
            'status' => 'in_use',
        ]);

        // Log the assignment
        AssetHistory::create([
            'asset_id' => $asset->id,
            'user_id' => auth()->id(),
            'action' => 'assigned',
            'description' => 'Asset assigned to user',
            'old_values' => $oldValues,
            'new_values' => $asset->toArray(),
        ]);

        return response()->json($asset->load(['assignedUser']));
    }

    /**
     * Unassign asset from user.
     */
    public function unassign(Asset $asset)
    {
        $oldValues = $asset->toArray();
        $asset->update([
            'assigned_to' => null,
            'assigned_date' => null,
            'status' => 'available',
        ]);

        // Log the unassignment
        AssetHistory::create([
            'asset_id' => $asset->id,
            'user_id' => auth()->id(),
            'action' => 'unassigned',
            'description' => 'Asset unassigned from user',
            'old_values' => $oldValues,
            'new_values' => $asset->toArray(),
        ]);

        return response()->json($asset);
    }

    /**
     * Get assets by status.
     */
    public function byStatus(Request $request)
    {
        $status = $request->query('status');
        $assets = Asset::where('status', $status)->with(['category', 'location', 'assignedUser'])->get();
        return response()->json($assets);
    }

    /**
     * Get assets by category.
     */
    public function byCategory(Request $request)
    {
        $categoryId = $request->query('category_id');
        $assets = Asset::where('category_id', $categoryId)->with(['category', 'location', 'assignedUser'])->get();
        return response()->json($assets);
    }

    /**
     * Get assets by location.
     */
    public function byLocation(Request $request)
    {
        $locationId = $request->query('location_id');
        $assets = Asset::where('location_id', $locationId)->with(['category', 'location', 'assignedUser'])->get();
        return response()->json($assets);
    }

    /**
     * Get assets requiring maintenance.
     */
    public function requiringMaintenance()
    {
        $assets = Asset::whereHas('maintenanceRecords', function ($query) {
            $query->where('status', 'scheduled')
                ->where('scheduled_date', '<', now());
        })->with(['category', 'location', 'assignedUser'])->get();
        
        return response()->json($assets);
    }
}
