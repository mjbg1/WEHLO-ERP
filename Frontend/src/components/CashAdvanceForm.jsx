import React, { useState, useEffect } from 'react';
import { Plus, Download, Eye, Search } from 'lucide-react';

const CashAdvanceForm = () => {
    const [cashAdvances, setCashAdvances] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        advanceNumber: '',
        date: '',
        employeeName: '',
        employeeId: '',
        department: '',
        purpose: '',
        amount: '',
        repaymentTerms: '',
        approvedBy: '',
        status: 'pending'
    });

    // Sample cash advance data
    const sampleCashAdvances = [
        {
            id: 1,
            advanceNumber: 'CA-2024-001',
            date: '2024-01-15',
            employeeName: 'John Doe',
            employeeId: 'EMP-001',
            department: 'Marketing',
            purpose: 'Business travel advance',
            amount: 2000.00,
            repaymentTerms: '30 days',
            approvedBy: 'Sarah Manager',
            status: 'approved',
            createdAt: '2024-01-15'
        },
        {
            id: 2,
            advanceNumber: 'CA-2024-002',
            date: '2024-01-20',
            employeeName: 'Jane Smith',
            employeeId: 'EMP-002',
            department: 'Sales',
            purpose: 'Client meeting expenses',
            amount: 500.00,
            repaymentTerms: '15 days',
            approvedBy: 'Mike Supervisor',
            status: 'pending',
            createdAt: '2024-01-20'
        },
        {
            id: 3,
            advanceNumber: 'CA-2024-003',
            date: '2024-02-01',
            employeeName: 'Mike Johnson',
            employeeId: 'EMP-003',
            department: 'IT',
            purpose: 'Training course fees',
            amount: 1500.00,
            repaymentTerms: '45 days',
            approvedBy: 'Sarah Manager',
            status: 'approved',
            createdAt: '2024-02-01'
        }
    ];

    useEffect(() => {
        setCashAdvances(sampleCashAdvances);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCashAdvance = {
            ...formData,
            id: cashAdvances.length + 1,
            advanceNumber: `CA-2024-${String(cashAdvances.length + 1).padStart(3, '0')}`,
            createdAt: new Date().toISOString().split('T')[0]
        };

        setCashAdvances([...cashAdvances, newCashAdvance]);
        setIsModalOpen(false);
        setFormData({
            advanceNumber: '',
            date: '',
            employeeName: '',
            employeeId: '',
            department: '',
            purpose: '',
            amount: '',
            repaymentTerms: '',
            approvedBy: '',
            status: 'pending'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'repaid': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredCashAdvances = cashAdvances.filter(advance =>
        advance.advanceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advance.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advance.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        advance.purpose.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Cash Advance Forms</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
                >
                    <Plus className="w-5 h-5" />
                    <span>New Cash Advance</span>
                </button>
            </div>

            <div className="mb-6">
                <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search cash advances..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full max-w-md bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800">Cash Advance History</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Advance #</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Repayment Terms</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Approved By</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredCashAdvances.map((advance) => (
                                <tr key={advance.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {advance.advanceNumber}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.date}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.employeeName}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.department}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.purpose}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        ₱{advance.amount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.repaymentTerms}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {advance.approvedBy}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(advance.status)}`}>
                                            {advance.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-2">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button className="text-green-600 hover:text-green-900">
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
                                New Cash Advance Form
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Date</label>
                                        <input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Employee Name</label>
                                        <input
                                            type="text"
                                            value={formData.employeeName}
                                            onChange={(e) => setFormData({ ...formData, employeeName: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Employee ID</label>
                                        <input
                                            type="text"
                                            value={formData.employeeId}
                                            onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Department</label>
                                        <select
                                            value={formData.department}
                                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                        >
                                            <option value="">Select department</option>
                                            <option value="Marketing">Marketing</option>
                                            <option value="Sales">Sales</option>
                                            <option value="IT">IT</option>
                                            <option value="HR">HR</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Operations">Operations</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Amount ($)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Repayment Terms</label>
                                        <select
                                            value={formData.repaymentTerms}
                                            onChange={(e) => setFormData({ ...formData, repaymentTerms: e.target.value })}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                        >
                                            <option value="">Select terms</option>
                                            <option value="15 days">15 days</option>
                                            <option value="30 days">30 days</option>
                                            <option value="45 days">45 days</option>
                                            <option value="60 days">60 days</option>
                                            <option value="90 days">90 days</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Purpose</label>
                                    <textarea
                                        value={formData.purpose}
                                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                                        rows="3"
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Approved By</label>
                                    <input
                                        type="text"
                                        value={formData.approvedBy}
                                        onChange={(e) => setFormData({ ...formData, approvedBy: e.target.value })}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                        required
                                    />
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                                    >
                                        Submit Cash Advance
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CashAdvanceForm;
