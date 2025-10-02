<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Supplier;

class SupplierSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Supplier::create([
            'name' => 'Supplier A',
            'code' => 'SUP-A',
            'contact_person' => 'John Doe',
            'phone' => '+1-555-123-4567',
            'email' => 'john@supplierA.com',
            'address' => '123 Main St',
            'city' => 'Manila',
            'state' => 'Metro Manila',
            'postal_code' => '1000',
            'country' => 'Philippines',
            'notes' => 'Primary supplier for weather monitoring equipment.',
            'status' => 'active',
        ]);

        Supplier::create([
            'name' => 'Supplier B',
            'code' => 'SUP-B',
            'contact_person' => 'Jane Smith',
            'phone' => '+1-555-987-6543',
            'email' => 'jane@supplierB.com',
            'address' => '456 Oak Ave',
            'city' => 'Cebu City',
            'state' => 'Cebu',
            'postal_code' => '6000',
            'country' => 'Philippines',
            'notes' => 'Specializes in hydrological sensors.',
            'status' => 'active',
        ]);

        Supplier::create([
            'name' => 'Supplier C',
            'code' => 'SUP-C',
            'contact_person' => 'Bob Johnson',
            'phone' => '+1-555-456-7890',
            'email' => 'bob@supplierC.com',
            'address' => '789 Pine Rd',
            'city' => 'Davao City',
            'state' => 'Davao del Sur',
            'postal_code' => '8000',
            'country' => 'Philippines',
            'notes' => 'Backup supplier for various equipment.',
            'status' => 'active',
        ]);
    }
}
