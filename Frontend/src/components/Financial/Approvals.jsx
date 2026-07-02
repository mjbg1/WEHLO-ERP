import React, { useState, useEffect } from 'react';
import { Search, Check, X, Eye, Filter } from 'lucide-react';

const Approvals = ({ isDarkTheme }) => {
    const [pendingRequests, setPendingRequests] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);

    // Sample data combining all financial requests and disposal records
    const sampleRequests = [
        {
            id: 1,
            type: 'reimbursement',
            requestNumber: 'R-001',
            date: '2024-01-15',
            employeeName: 'John Doe',
            department: 'IT',
            amount: 5000,
            description: 'Business trip to Manila',
            status: 'pending',
            submittedDate: '2024-01-15',
            category: 'Travel'
        },
        {
            id: 2,
            type: 'liquidation',
            requestNumber: 'LQ-2024-001',
            date: '2024-01-20',
            employeeName: 'Jane Smith',
            department: 'Operations',
            amount: 3200,
            description: 'Equipment damage liquidation',
            status: 'pending',
            submittedDate: '2024-01-20',
            category: 'Asset Liquidation'
        },
        {
            id: 3,
            type: 'cash-advance',
            requestNumber: 'CA-2024-001',
            date: '2024-01-25',
            employeeName: 'Mike Johnson',
            department: 'Sales',
            amount: 2000,
            description: 'Client meeting expenses advance',
            status: 'pending',
            submittedDate: '2024-01-25',
            category: 'Business Expenses'
        },
        {
            id: 4,
            type: 'reimbursement',
            requestNumber: 'R-002',
            date: '2024-02-01',
            employeeName: 'Sarah Wilson',
            department: 'Marketing',
            amount: 1500,
            description: 'Marketing materials purchase',
            status: 'pending',
            submittedDate: '2024-02-01',
            category: 'Office Supplies'
        },
        {
            id: 5,
            type: 'disposal',
            requestNumber: 'DR-2024-001',
            date: '2024-02-05',
            employeeName: 'Bob Johnson',
            department: 'Inventory',
            amount: 150,
            description: 'Disposal of damaged Weather Station WTH-001',
            status: 'pending',
            submittedDate: '2024-02-05',
            category: 'Asset Disposal',
            itemName: 'Weather Station WTH-001',
            sku: 'WS-5000-001',
            disposalType: 'Damaged',
            quantityDisposed: 2
        },
        {
            id: 6,
            type: 'disposal',
            requestNumber: 'DR-2024-002',
            date: '2024-02-10',
            employeeName: 'Alice Brown',
            department: 'Inventory',
            amount: 0,
            description: 'Disposal of expired Hydrological Sensor HYD-045',
            status: 'pending',
            submittedDate: '2024-02-10',
            category: 'Asset Disposal',
            itemName: 'Hydrological Sensor HYD-045',
            sku: 'HS-3000-045',
            disposalType: 'Expired',
            quantityDisposed: 1
        }
    ];

    useEffect(() => {
        setPendingRequests(sampleRequests);
    }, []);

    const filteredRequests = pendingRequests.filter(request => {
        const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.requestNumber.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = filterType === 'all' || request.type === filterType;

        return matchesSearch && matchesType;
    });

    const handleApprove = (id) => {
        setPendingRequests(requests =>
            requests.map(request =>
                request.id === id ? { ...request, status: 'approved' } : request
            )
        );
    };

    const handleReject = (id) => {
        setPendingRequests(requests =>
            requests.map(request =>
                request.id === id ? { ...request, status: 'rejected' } : request
            )
        );
    };

    const handleView = (request) => {
        setSelectedRequest(request);
        setShowModal(true);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'reimbursement': return 'bg-blue-100 text-blue-800';
            case 'liquidation': return 'bg-purple-100 text-purple-800';
            case 'cash-advance': return 'bg-orange-100 text-orange-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    // Theme classes
    const themeClasses = {
        mainBg: isDarkTheme ? 'bg-gray-900' : 'bg-gray-50',
        cardBg: isDarkTheme ? 'bg-gray-800' : 'bg-white',
        textPrimary: isDarkTheme ? 'text-white' : 'text-gray-900',
        textSecondary: isDarkTheme ? 'text-gray-300' : 'text-gray-600',
        textTertiary: isDarkTheme ? 'text-gray-400' : 'text-gray-500',
        border: isDarkTheme ? 'border-slate-700' : 'border-gray-200',
        hover: isDarkTheme ? 'hover:bg-slate-700' : 'hover:bg-gray-50',
        inputBg: isDarkTheme ? 'bg-slate-700' : 'bg-white',
        inputBorder: isDarkTheme ? 'border-slate-600' : 'border-gray-300',
        modalBg: isDarkTheme ? 'bg-slate-800' : 'bg-white',
        modalBorder: isDarkTheme ? 'border-slate-700' : 'border-gray-200',
        modalTextPrimary: isDarkTheme ? 'text-white' : 'text-gray-900',
        modalTextSecondary: isDarkTheme ? 'text-gray-300' : 'text-gray-700',
        modalButtonBg: isDarkTheme ? 'bg-slate-700' : 'bg-gray-50',
        modalButtonBorder: isDarkTheme ? 'border-slate-600' : 'border-gray-300',
        modalButtonText: isDarkTheme ? 'text-gray-300' : 'text-gray-700',
        tableHeaderBg: isDarkTheme ? 'bg-slate-700' : 'bg-gray-50',
        tableRowHover: isDarkTheme ? 'hover:bg-slate-700' : 'hover:bg-gray-50',
        tableBorder: isDarkTheme ? 'border-slate-700' : 'border-gray-200',
        tableRowBorder: isDarkTheme ? 'divide-slate-700' : 'divide-gray-200',
    };

    const stats = {
        total: pendingRequests.length,
        approved: pendingRequests.filter(r => r.status === 'approved').length,
        rejected: pendingRequests.filter(r => r.status === 'rejected').length,
        pending: pendingRequests.filter(r => r.status === 'pending').length,
    };

    return (
        <div className={`min-h-screen ${themeClasses.mainBg} p-6`}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Financial Approvals</h2>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className={`${themeClasses.cardBg} p-4 rounded-lg ${themeClasses.border} shadow-sm flex items-center justify-between`}>
                        <div>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>Total Requests</p>
                            <p className={`text-2xl font-bold ${themeClasses.textPrimary}`}>{stats.total}</p>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <Filter className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                    <div className={`${themeClasses.cardBg} p-4 rounded-lg ${themeClasses.border} shadow-sm flex items-center justify-between`}>
                        <div>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>Approved</p>
                            <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
                        </div>
                        <div className="bg-green-100 p-3 rounded-lg">
                            <Check className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                    <div className={`${themeClasses.cardBg} p-4 rounded-lg ${themeClasses.border} shadow-sm flex items-center justify-between`}>
                        <div>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>Rejected</p>
                            <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
                        </div>
                        <div className="bg-red-100 p-3 rounded-lg">
                            <X className="w-6 h-6 text-red-600" />
                        </div>
                    </div>
                    <div className={`${themeClasses.cardBg} p-4 rounded-lg ${themeClasses.border} shadow-sm flex items-center justify-between`}>
                        <div>
                            <p className={`text-sm ${themeClasses.textSecondary}`}>Pending</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                        </div>
                        <div className="bg-yellow-100 p-3 rounded-lg">
                            <Eye className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className={`w-5 h-5 ${themeClasses.textTertiary} absolute left-3 top-1/2 transform -translate-y-1/2`} />
                        <input
                            type="text"
                            placeholder="Search requests by employee name, description, or request number..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2 ${themeClasses.inputBg} ${themeClasses.inputBorder} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                        />
                    </div>
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className={`px-4 py-2 ${themeClasses.inputBg} ${themeClasses.inputBorder} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    >
                        <option value="all">All Types</option>
                        <option value="reimbursement">Reimbursement</option>
                        <option value="liquidation">Liquidation</option>
                        <option value="cash-advance">Cash Advance</option>
                        <option value="disposal">Disposal</option>
                    </select>
                </div>

                {/* Requests Table */}
                <div className={`${themeClasses.cardBg} ${themeClasses.tableBorder} rounded-lg overflow-hidden shadow-sm`}>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className={`${themeClasses.tableHeaderBg} ${themeClasses.tableBorder}`}>
                                <tr>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Request #</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Type</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Employee</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Department</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Amount</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Date</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Status</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium ${themeClasses.textSecondary} uppercase tracking-wider`}>Actions</th>
                                </tr>
                            </thead>
                            <tbody className={`${themeClasses.cardBg} ${themeClasses.tableRowBorder}`}>
                                {filteredRequests.map((request) => (
                                    <tr key={request.id} className={`${themeClasses.tableRowHover} transition-colors`}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`text-sm font-medium ${themeClasses.textPrimary}`}>{request.requestNumber}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(request.type)}`}>
                                                {request.type.replace('-', ' ')}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${themeClasses.textSecondary}`}>
                                            {request.employeeName}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${themeClasses.textSecondary}`}>
                                            {request.department}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${themeClasses.textSecondary}`}>
                                            ${request.amount.toLocaleString()}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${themeClasses.textSecondary}`}>
                                            {request.date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(request.status)}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${themeClasses.textPrimary}`}>
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={() => handleView(request)}
                                                    className="text-blue-600 hover:text-blue-900 transition-colors"
                                                    title="View details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                {request.status === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleApprove(request.id)}
                                                            className="text-green-600 hover:text-green-900 transition-colors"
                                                            title="Approve request"
                                                        >
                                                            <Check className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(request.id)}
                                                            className="text-red-600 hover:text-red-900 transition-colors"
                                                            title="Reject request"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Empty State */}
                        {filteredRequests.length === 0 && (
                            <div className="text-center py-12">
                                <div className={`${themeClasses.textTertiary} mb-4`}>
                                    <Search className="w-12 h-12 mx-auto" />
                                </div>
                                <p className={`${themeClasses.textSecondary} text-lg font-medium`}>No requests found</p>
                                <p className={`${themeClasses.textTertiary} mt-2`}>
                                    {searchTerm ? 'Try adjusting your search terms' : 'No pending requests at the moment'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Modal */}
                {showModal && selectedRequest && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className={`${themeClasses.modalBg} rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
                            <div className={`flex items-center justify-between p-6 ${themeClasses.modalBorder}`}>
                                <h2 className={`text-xl font-bold ${themeClasses.modalTextPrimary}`}>
                                    Request Details - {selectedRequest.requestNumber}
                                </h2>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className={`${themeClasses.textTertiary} hover:${themeClasses.textSecondary}`}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Request Type
                                        </label>
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(selectedRequest.type)}`}>
                                            {selectedRequest.type.replace('-', ' ')}
                                        </span>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Status
                                        </label>
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedRequest.status)}`}>
                                            {selectedRequest.status}
                                        </span>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Employee Name
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.employeeName}</p>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Department
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.department}</p>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Amount
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>${selectedRequest.amount.toLocaleString()}</p>
                                    </div>

                                    <div>
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Date Submitted
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.submittedDate}</p>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Description
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.description}</p>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                            Category
                                        </label>
                                        <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.category}</p>
                                    </div>

                                    {selectedRequest.type === 'disposal' && (
                                        <>
                                            <div>
                                                <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                                    Item Name
                                                </label>
                                                <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.itemName}</p>
                                            </div>

                                            <div>
                                                <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                                    SKU
                                                </label>
                                                <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.sku}</p>
                                            </div>

                                            <div>
                                                <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                                    Disposal Type
                                                </label>
                                                <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.disposalType}</p>
                                            </div>

                                            <div>
                                                <label className={`block text-sm font-medium ${themeClasses.modalTextSecondary} mb-1`}>
                                                    Quantity Disposed
                                                </label>
                                                <p className={`${themeClasses.modalTextPrimary}`}>{selectedRequest.quantityDisposed}</p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className={`flex justify-end space-x-3 pt-4 ${themeClasses.modalBorder}`}>
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className={`px-4 py-2 ${themeClasses.modalButtonBg} ${themeClasses.modalButtonBorder} ${themeClasses.modalButtonText} rounded-lg hover:${themeClasses.hover} transition-colors`}
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Approvals;

