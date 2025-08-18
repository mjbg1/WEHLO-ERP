import React, { useState, useEffect } from 'react';
import { Plus, Download, Eye, FileText, Search } from 'lucide-react';

const PurchaseOrders = () => {
    const [purchaseOrders, setPurchaseOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        orderNumber: '',
        date: '',
        supplier: '',
        status: '',
        totalAmount: 0
    });

    // Sample purchase order data
    const samplePurchaseOrders = [
        {
            id: 1,
            orderNumber: 'PO-2024-001',
            date: '2024-01-15',
            supplier: 'TechSupply Co.',
            status: 'Pending',
            totalAmount: 5000.00,
            createdAt: '2024-01-15'
        },
        {
            id: 2,
            orderNumber: 'PO-2024-002',
            date: '2024-01-20',
            supplier: 'WeatherTech Solutions',
            status: 'Completed',
            totalAmount: 12000.00,
            createdAt: '2024-01-20'
        },
        {
            id: 3,
            orderNumber: 'PO-2024-003',
            date: '2024-02-01',
            supplier: 'Global Instruments Ltd.',
            status: 'Cancelled',
            totalAmount: 8000.00,
            createdAt: '2024-02-01'
        }
    ];

    useEffect(() => {
        setPurchaseOrders(samplePurchaseOrders);
    }, []);

    const handleGenerateReport = (order) => {
        alert(`Generating report for order ${order.orderNumber}`);
        // Implement report generation logic here
    };

    const filteredPurchaseOrders = purchaseOrders.filter(order =>
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Purchase Orders</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
                >
                    <Plus className="w-5 h-5" />
                    <span>New Purchase Order</span>
                </button>
            </div>

            <div className="mb-6">
                <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search purchase orders..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full max-w-md bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-800">Purchase Order History</h3>
                    <button
                        onClick={() => alert('Generating full purchase orders report')}
                        className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md shadow-md transition"
                    >
                        <FileText className="w-4 h-4" />
                        <span>Generate Report</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order #</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredPurchaseOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.orderNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.supplier}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.status}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">${order.totalAmount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <button
                                            onClick={() => handleGenerateReport(order)}
                                            className="text-green-600 hover:text-green-900"
                                            title="Generate Report"
                                        >
                                            <FileText className="w-5 h-5" />
                                        </button>
                                        <button className="text-blue-600 hover:text-blue-900 ml-3" title="View Details">
                                            <Eye className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrders;
