import React from 'react';
import { Package, Filter, TrendingUp, Users, Settings } from 'lucide-react';
import WehloDashboard from './WehloDashboard'; // Adjust this path as needed

export default function MainContent({ 
    sidebarMinimized, 
    activeTab, 
    filteredInventoryData 
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <main className={`${sidebarMinimized ? 'ml-16' : 'ml-64'} p-6 transition-all duration-300`}>
                
                {activeTab === 'dashboard' && <WehloDashboard />}

                {activeTab === 'asset' && (
                    <div className="p-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Asset Management</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg shadow-md">
                                <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Model/Serial Number</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Asset</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Cabinet</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Stock Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Current Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Supplier</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Updated By</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Last Updated</th>
                                        <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredInventoryData.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-100 transition-colors duration-200">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.model}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.itemSensor}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">{item.description}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.cabinet}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {item.stock > item.reorderPoint ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">In Stock</span>
                                                ) : item.stock === 0 ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Out of Stock</span>
                                                ) : (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Low Stock</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.stock}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.supplier}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.updatedBy}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.lastUpdated}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                                                <button className="text-blue-600 hover:text-blue-900 font-semibold px-2 py-1 rounded hover:bg-blue-50">Edit</button>
                                                <button className="text-red-600 hover:text-red-900 font-semibold px-2 py-1 rounded hover:bg-red-50">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {filteredInventoryData.length === 0 && (
                            <div className="text-center py-8">
                                <p className="text-gray-500">No assets found matching your search criteria.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'suppliers' && (
                    <Section icon={<Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Supplier Management">
                        Manage suppliers and related information
                    </Section>
                )}

                {activeTab === 'forms' && (
                    <Section icon={<Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Forms">
                        Manage and submit various forms
                    </Section>
                )}

                {activeTab === 'liquidationForm' && (
                    <Section icon={<Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Liquidation Form">
                        Manage and submit liquidation forms
                    </Section>
                )}

                {activeTab === 'reimbursementForm' && (
                    <Section icon={<Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Reimbursement Form">
                        Manage and submit reimbursement forms
                    </Section>
                )}

                {activeTab === 'cashAdvanceForm' && (
                    <Section icon={<Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Cash Advance Form">
                        Manage and submit cash advance forms
                    </Section>
                )}

                {activeTab === 'purchaseOrderForm' && (
                    <Section icon={<Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Purchase Order Form">
                        Manage and submit purchase order forms
                    </Section>
                )}

                {activeTab === 'purchaseOrders' && (
                    <Section icon={<TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="Purchase Orders">
                        Manage purchase orders and track status
                    </Section>
                )}

                {activeTab === 'userManagement' && (
                    <Section icon={<Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="User Management">
                        Manage user accounts and permissions
                    </Section>
                )}

                {activeTab === 'settings' && (
                    <Section icon={<Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />} title="System Settings">
                        Configure your weather-themed inventory system
                    </Section>
                )}
            </main>
        </div>
    );
}

function Section({ icon, title, children }) {
    return (
        <div className="text-center py-12">
            {icon}
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-600">{children}</p>
        </div>
    );
}
