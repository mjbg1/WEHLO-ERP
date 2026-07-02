import React, { useState, useEffect } from 'react';
import { Plus, Eye, Search, Trash2, Check, X } from 'lucide-react';

const DisposalRecords = ({ isDarkTheme }) => {
    const [disposalRecords, setDisposalRecords] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [newRecord, setNewRecord] = useState({
        itemName: '',
        sku: '',
        disposalType: 'Damaged',
        quantityDisposed: 1,
        reason: '',
        disposalDate: '',
        disposalMethod: 'Recycling',
        disposalCost: 0.00,
        responsiblePerson: '',
        notes: '',
        status: 'pending'
    });

    // Sample disposal records data
    const sampleDisposalRecords = [
        {
            id: 1,
            itemName: 'Weather Station WTH-001',
            sku: 'WS-5000-001',
            disposalType: 'Damaged',
            quantityDisposed: 2,
            reason: 'Equipment malfunction beyond repair',
            disposalDate: '2024-01-15',
            disposalMethod: 'Recycling',
            disposalCost: 50.00,
            responsiblePerson: 'John Smith',
            notes: 'Sensors were damaged during storm'
        },
        {
            id: 2,
            itemName: 'Hydrological Sensor HYD-045',
            sku: 'HS-3000-045',
            disposalType: 'Expired',
            quantityDisposed: 1,
            reason: 'Warranty expired, obsolete technology',
            disposalDate: '2024-02-20',
            disposalMethod: 'Donation',
            disposalCost: 0.00,
            responsiblePerson: 'Jane Doe',
            notes: 'Donated to local university'
        },
        {
            id: 3,
            itemName: 'Calibration Kit',
            sku: 'CK-1000-001',
            disposalType: 'Lost',
            quantityDisposed: 1,
            reason: 'Lost during inventory audit',
            disposalDate: '2024-03-10',
            disposalMethod: 'Write-off',
            disposalCost: 0.00,
            responsiblePerson: 'Bob Johnson',
            notes: 'Reported as lost, no recovery possible'
        }
    ];

    useEffect(() => {
        setDisposalRecords(sampleDisposalRecords);
    }, []);

    const getDisposalTypeColor = (type) => {
        switch (type) {
            case 'Damaged': return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200';
            case 'Expired': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200';
            case 'Lost': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
        }
    };

    const handleAddRecord = () => {
        const record = {
            ...newRecord,
            id: disposalRecords.length + 1
        };
        setDisposalRecords([...disposalRecords, record]);
        setNewRecord({
            itemName: '',
            sku: '',
            disposalType: 'Damaged',
            quantityDisposed: 1,
            reason: '',
            disposalDate: '',
            disposalMethod: 'Recycling',
            disposalCost: 0.00,
            responsiblePerson: '',
            notes: '',
            status: 'pending'
        });
        setIsModalOpen(false);
    };

    const handleApprove = (id) => {
        setDisposalRecords(records =>
            records.map(record =>
                record.id === id ? { ...record, status: 'approved' } : record
            )
        );
    };

    const handleReject = (id) => {
        setDisposalRecords(records =>
            records.map(record =>
                record.id === id ? { ...record, status: 'rejected' } : record
            )
        );
    };

    const filteredRecords = disposalRecords.filter(record =>
        record.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.disposalType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.reason.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-full">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Disposal Records</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
                >
                    <Plus className="w-5 h-5" />
                    <span>Record Disposal</span>
                </button>
            </div>

            <div className="mb-6">
                <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search disposal records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full max-w-md bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Disposal History</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">SKU</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quantity</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {filteredRecords.map((record) => (
                                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{record.itemName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{record.sku}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getDisposalTypeColor(record.disposalType)}`}>
                                            {record.disposalType}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{record.quantityDisposed}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{record.disposalDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{record.disposalMethod}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${record.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200' :
                                                record.status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200' :
                                                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200'
                                            }`}>
                                            {record.status || 'pending'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        {record.status === 'pending' && (
                                            <div className="flex justify-center space-x-2">
                                                <button
                                                    onClick={() => handleApprove(record.id)}
                                                    className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-600"
                                                    title="Approve"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleReject(record.id)}
                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-600"
                                                    title="Reject"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                        )}
                                        <button
                                            onClick={() => setSelectedRecord(record)}
                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-600 ml-2"
                                            title="View Details"
                                        >
                                            <Eye className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Record Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Record New Disposal</h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                            >
                                <Trash2 className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Item Name</label>
                                <input
                                    type="text"
                                    value={newRecord.itemName}
                                    onChange={(e) => setNewRecord({ ...newRecord, itemName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU</label>
                                <input
                                    type="text"
                                    value={newRecord.sku}
                                    onChange={(e) => setNewRecord({ ...newRecord, sku: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Type</label>
                                <select
                                    value={newRecord.disposalType}
                                    onChange={(e) => setNewRecord({ ...newRecord, disposalType: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                >
                                    <option value="Damaged">Damaged</option>
                                    <option value="Expired">Expired</option>
                                    <option value="Lost">Lost</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity Disposed</label>
                                <input
                                    type="number"
                                    value={newRecord.quantityDisposed}
                                    onChange={(e) => setNewRecord({ ...newRecord, quantityDisposed: parseInt(e.target.value) })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Date</label>
                                <input
                                    type="date"
                                    value={newRecord.disposalDate}
                                    onChange={(e) => setNewRecord({ ...newRecord, disposalDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Method</label>
                                <select
                                    value={newRecord.disposalMethod}
                                    onChange={(e) => setNewRecord({ ...newRecord, disposalMethod: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                >
                                    <option value="Recycling">Recycling</option>
                                    <option value="Donation">Donation</option>
                                    <option value="Write-off">Write-off</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Cost</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={newRecord.disposalCost}
                                    onChange={(e) => setNewRecord({ ...newRecord, disposalCost: parseFloat(e.target.value) })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Responsible Person</label>
                                <input
                                    type="text"
                                    value={newRecord.responsiblePerson}
                                    onChange={(e) => setNewRecord({ ...newRecord, responsiblePerson: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
                                <textarea
                                    value={newRecord.reason}
                                    onChange={(e) => setNewRecord({ ...newRecord, reason: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                    rows="2"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                                <textarea
                                    value={newRecord.notes}
                                    onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                                    rows="2"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddRecord}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            >
                                Add Record
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {selectedRecord && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl mx-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Disposal Details</h3>
                            <button
                                onClick={() => setSelectedRecord(null)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                            >
                                <Trash2 className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Item Name</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.itemName}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.sku}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Type</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.disposalType}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity Disposed</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.quantityDisposed}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Date</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.disposalDate}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Method</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.disposalMethod}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Disposal Cost</label>
                                <p className="text-gray-900 dark:text-gray-200">${selectedRecord.disposalCost.toFixed(2)}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Responsible Person</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.responsiblePerson}</p>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.reason}</p>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                                <p className="text-gray-900 dark:text-gray-200">{selectedRecord.notes}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DisposalRecords;
