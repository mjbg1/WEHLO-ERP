<?php

namespace App\Http\Controllers;

use App\Models\PurchaseRequest;
use Illuminate\Http\Request;

class PurchaseRequestController extends Controller
{
    public function index()
    {
        return PurchaseRequest::orderByDesc('id')->get();
    }

    public function show($id)
    {
        $pr = PurchaseRequest::find($id);
        if (!$pr) {
            return response()->json(['message' => 'Purchase Request not found'], 404);
        }
        return $pr;
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'request_number' => 'required|string|max:255|unique:purchase_requests,request_number',
            'vendor_id' => 'required|integer',
            'requested_by' => 'nullable|string|max:255',
            'status' => 'nullable|string|max:50',
            'notes' => 'nullable|string',
            'requested_date' => 'nullable|date',
        ]);

        $pr = PurchaseRequest::create($validated);
        return response()->json($pr, 201);
    }

    public function update(Request $request, $id)
    {
        $pr = PurchaseRequest::find($id);
        if (!$pr) {
            return response()->json(['message' => 'Purchase Request not found'], 404);
        }

        $validated = $request->validate([
            'request_number' => 'sometimes|required|string|max:255|unique:purchase_requests,request_number,' . $id,
            'vendor_id' => 'sometimes|required|integer',
            'requested_by' => 'nullable|string|max:255',
            'status' => 'nullable|string|max:50',
            'notes' => 'nullable|string',
            'requested_date' => 'nullable|date',
        ]);

        $pr->update($validated);
        return response()->json($pr);
    }

    public function destroy($id)
    {
        $pr = PurchaseRequest::find($id);
        if (!$pr) {
            return response()->json(['message' => 'Purchase Request not found'], 404);
        }

        $pr->delete();
        return response()->json(['message' => 'Purchase Request deleted']);
    }
}

