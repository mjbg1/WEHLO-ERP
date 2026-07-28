import React, { useMemo, useState } from 'react';
import {
    Plus,
    Search,
    Trash2,
    Eye,
    X,
    Edit,
    CheckCircle,
    Wrench,
    AlertCircle,
    Calendar,
    Clock,
    MessageSquare,
    FileText,
    MapPin,
    List,
    BarChart3
} from 'lucide-react';

const WorkOrders = ({ isDarkTheme }) => {
    const [activeView, setActiveView] = useState('list');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');

    const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const [newWorkOrder, setNewWorkOrder] = useState({
        assetOrStation: '',
        issueSummary: '',
        priority: 'Medium',
        assignedTechnician: '',
        dueDate: ''
    });

    const [workOrders, setWorkOrders] = useState([
        {
            id: 'WO-2024-0101',
            assetOrStation: 'Weather Station Alpha (WS-101)',
            status: 'Scheduled',
            priority: 'High',
            assignedTechnician: 'Juan Dela Cruz',
            createdDate: '2024-01-15',
            lastUpdate: '2024-01-15 14:30',
            dueDate: '2024-01-16',
            issueSummary: 'Temperature sensor inconsistent readings (45°C vs expected 28°C).',
            checklist: [
                { label: 'Verify sensor calibration', done: true },
                { label: 'Inspect wiring/connector', done: false },
                { label: 'Run health check', done: false }
            ],
            notes: [
                { user: 'System', message: 'Generated from ticket TICK-2024-001', time: '2024-01-15 14:20' },
                { user: 'Juan Dela Cruz', message: 'Will inspect connector next onsite visit.', time: '2024-01-15 14:45' }
            ]
        },
        {
            id: 'WO-2024-0102',
            assetOrStation: 'Weather Station Beta (WS-102)',
            status: 'In Progress',
            priority: 'Medium',
            assignedTechnician: 'Maria Santos',
            createdDate: '2024-01-14',
            lastUpdate: '2024-01-15 09:15',
            dueDate: '2024-01-17',
            issueSummary: 'Wind speed sensor offline; connectivity unstable.',
            checklist: [
                { label: 'Check power supply', done: true },
                { label: 'Reconnect gateway', done: true },
                { label: 'Re-test sensor response', done: false }
            ],
            notes: [
                { user: 'System', message: 'Created from ticket TICK-2024-002', time: '2024-01-14 16:40' }
            ]
        },
        {
            id: 'WO-2024-0103',
            assetOrStation: 'Temperature Sensor (TEMP-01)',
            status: 'Completed',
            priority: 'Low',
            assignedTechnician: 'Ana Garcia',
            createdDate: '2024-01-10',
            lastUpdate: '2024-01-12 14:30',
            dueDate: '2024-01-12',
            issueSummary: 'Humidity sensor drift; recalibration performed.',
            checklist: [
                { label: 'Perform recalibration', done: true },
                { label: 'Verify stable readings (24h)', done: true }
            ],
            notes: [
                { user: 'Ana Garcia', message: 'Recalibration successful. Readings stable.', time: '2024-01-12 14:30' }
            ]
        }
    ]);

    const statusColors = {
        Scheduled: 'bg-indigo-500',
        'In Progress': 'bg-yellow-500',
        Completed: 'bg-green-500',
        'Blocked/Issue': 'bg-red-500'
    };

    const priorityColors = {
        Low: 'text-green-400',
        Medium: 'text-yellow-400',
        High: 'text-red-400'
    };

    const filteredWorkOrders = useMemo(() => {
        return workOrders.filter((wo) => {
            const matchesSearch =
                wo.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                wo.assetOrStation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                wo.assignedTechnician.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === 'All' || wo.status === statusFilter;
            const matchesPriority = priorityFilter === 'All' || wo.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [workOrders, searchTerm, statusFilter, priorityFilter]);

    const stats = useMemo(() => {
        const total = workOrders.length;
        const scheduled = workOrders.filter((w) => w.status === 'Scheduled').length;
        const inProgress = workOrders.filter((w) => w.status === 'In Progress').length;
        const completed = workOrders.filter((w) => w.status === 'Completed').length;

        return { total, scheduled, inProgress, completed };
    }, [workOrders]);

    const handleStatusChange = (id, newStatus) => {
        setWorkOrders((prev) =>
            prev.map((wo) =>
                wo.id === id
                    ? {
                        ...wo,
                        status: newStatus,
                        lastUpdate: new Date().toISOString().slice(0, 16).replace('T', ' ')
                    }
                    : wo
            )
        );
    };

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this work order?')) return;
        setWorkOrders((prev) => prev.filter((wo) => wo.id !== id));
    };

    const handleCreate = () => {
        if (!newWorkOrder.assetOrStation || !newWorkOrder.issueSummary || !newWorkOrder.assignedTechnician) {
            alert('Please fill in all required fields');
            return;
        }

        const id = `WO-2024-${String(workOrders.length + 101).padStart(4, '0')}`;
        const now = new Date();

        const currentDate = now.toISOString().slice(0, 10);
        const currentTime = now.toISOString().slice(0, 16).replace('T', ' ');

        const created = {
            id,
            assetOrStation: newWorkOrder.assetOrStation,
            status: 'Scheduled',
            priority: newWorkOrder.priority,
            assignedTechnician: newWorkOrder.assignedTechnician,
            createdDate: currentDate,
            lastUpdate: currentTime,
            dueDate: newWorkOrder.dueDate || currentDate,
            issueSummary: newWorkOrder.issueSummary,

            // Field notes + logs (site visit or remote fix)
            notes: [
                { user: 'System', message: 'Work order created manually', time: currentTime }
            ],
            logs: [
                {
                    id: `${id}-LOG-1`,
                    type: 'Site Visit',
                    message: 'Initial work order created',
                    time: currentTime,
                    attachedFiles: []
                }
            ],

            // Equipment & task checklists
            equipmentChecklist: [
                { label: 'Required equipment available', done: false },
                { label: 'Calibration tools ready', done: false },
                { label: 'Spare parts verified', done: false }
            ],
            taskChecklist: [
                { label: 'Site visit / remote diagnosis completed', done: false },
                { label: 'Apply corrective actions', done: false },
                { label: 'Verify fix and document results', done: false }
            ],

            // Budget form
            budget: {
                estimatedCost: '',
                currency: 'PHP',
                budgetNotes: ''
            }
        };

        setWorkOrders((prev) => [created, ...prev]);
        setNewWorkOrder({
            assetOrStation: '',
            issueSummary: '',
            priority: 'Medium',
            assignedTechnician: '',
            dueDate: ''
        });
        setShowCreateModal(false);
    };

    const WorkOrderDetails = ({ wo, onClose }) => {
        const completedCount = wo.checklist.filter((c) => c.done).length;
        const total = wo.checklist.length;
        const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold mb-2">{wo.id}</h2>
                                <p className={`text-lg ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{wo.assetOrStation}</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <AlertCircle size={18} /> Status & Priority
                                </h3>
                                <div className="flex items-center gap-4 mb-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${statusColors[wo.status] || 'bg-gray-500'}`}>
                                        {wo.status}
                                    </span>
                                    <span className={`font-medium ${priorityColors[wo.priority] || 'text-gray-400'}`}>
                                        {wo.priority} Priority
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500">Assigned to: {wo.assignedTechnician}</p>
                            </div>

                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <Calendar size={18} /> Timeline
                                </h3>
                                <p className="text-sm">Created: {wo.createdDate}</p>
                                <p className="text-sm">Last Update: {wo.lastUpdate}</p>
                                <p className="text-sm">Due: {wo.dueDate}</p>
                            </div>
                        </div>

                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'} mb-6`}>
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                                <FileText size={18} /> Issue Summary
                            </h3>
                            <p className="text-sm">{wo.issueSummary}</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <List size={18} /> Checklist
                                </h3>
                                <div className={`space-y-2 ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'} p-3 rounded-lg`}>
                                    <div className="text-xs text-gray-500 mb-2">Completion: {pct}%</div>
                                    {wo.checklist.map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between border-b border-black/5 last:border-b-0 pb-2 last:pb-0">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-green-600' : isDarkTheme ? 'bg-gray-600' : 'bg-gray-200'} text-white`}>✓</span>
                                                <span className="text-sm">{item.label}</span>
                                            </div>
                                            <span className={`text-xs ${item.done ? 'text-green-400' : isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                                {item.done ? 'Done' : 'Pending'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <MessageSquare size={18} /> Notes
                                </h3>
                                <div className={`space-y-3 ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'} p-3 rounded-lg`}>
                                    {wo.notes.map((note, idx) => (
                                        <div key={idx} className="border-b border-gray-600 pb-2 last:border-b-0">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-medium text-sm">{note.user}</span>
                                                <span className="text-xs text-gray-500">{note.time}</span>
                                            </div>
                                            <p className="text-sm">{note.message}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-600">
                            <button
                                onClick={() => handleStatusChange(wo.id, 'Completed')}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                            >
                                <CheckCircle size={16} />
                                Mark Complete
                            </button>
                            <button
                                onClick={() => handleStatusChange(wo.id, 'In Progress')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                            >
                                <Wrench size={16} />
                                Start Work
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const Analytics = () => {
        const statusCounts = workOrders.reduce((acc, wo) => {
            acc[wo.status] = (acc[wo.status] || 0) + 1;
            return acc;
        }, {});

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <BarChart3 size={20} /> Status Distribution
                    </h3>
                    <div className="space-y-3">
                        {Object.entries(statusCounts).map(([status, count]) => (
                            <div key={status} className="flex items-center justify-between">
                                <span className="text-sm">{status}</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full ${statusColors[status] || 'bg-gray-500'}`}
                                            style={{ width: `${(count / Math.max(workOrders.length, 1)) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-medium">{count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Clock size={20} /> Workload (Technicians)
                    </h3>
                    <div className="space-y-3">
                        {Object.entries(
                            workOrders.reduce((acc, wo) => {
                                acc[wo.assignedTechnician] = (acc[wo.assignedTechnician] || 0) + 1;
                                return acc;
                            }, {})
                        ).map(([tech, count]) => (
                            <div key={tech} className="flex items-center justify-between">
                                <span className="text-sm truncate mr-2">{tech}</span>
                                <span className="text-sm font-medium">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <MapPin size={20} /> Recent Activity
                    </h3>
                    <div className="space-y-3">
                        {workOrders
                            .slice()
                            .sort((a, b) => new Date(b.lastUpdate) - new Date(a.lastUpdate))
                            .slice(0, 5)
                            .map((wo) => (
                                <div key={wo.id} className="flex items-start gap-3">
                                    <div className={`w-2 h-2 rounded-full mt-2 ${statusColors[wo.status] || 'bg-gray-500'}`} />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{wo.id}</p>
                                        <p className="text-xs text-gray-500">{wo.lastUpdate}</p>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <AlertCircle size={20} /> Summary
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Total</span>
                            <span className="text-sm font-medium">{stats.total}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Scheduled</span>
                            <span className="text-sm font-medium">{stats.scheduled}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">In Progress</span>
                            <span className="text-sm font-medium">{stats.inProgress}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Completed</span>
                            <span className="text-sm font-medium">{stats.completed}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Work Orders</h1>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                        Plan, track, and complete maintenance work orders.
                    </p>
                </div>

                <div className="flex gap-2">
                    <div className={`flex rounded-lg p-1 ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        <button
                            onClick={() => setActiveView('list')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'list'
                                ? 'bg-blue-600 text-white'
                                : isDarkTheme
                                    ? 'text-gray-300 hover:text-white'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Work Order List
                        </button>
                        <button
                            onClick={() => setActiveView('analytics')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeView === 'analytics'
                                ? 'bg-blue-600 text-white'
                                : isDarkTheme
                                    ? 'text-gray-300 hover:text-white'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <BarChart3 size={16} />
                            Analytics
                        </button>
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg"
                    >
                        <Plus size={20} />
                        Create Work Order
                    </button>
                </div>
            </div>

            {/* Filters/Search */}
            {activeView === 'list' && (
                <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <div className={`flex items-center ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-100'} px-3 py-2 rounded-lg`}>
                                <Search size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search work orders..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className={`ml-2 bg-transparent outline-none flex-1 ${isDarkTheme
                                        ? 'text-white placeholder-gray-400'
                                        : 'text-gray-900 placeholder-gray-500'
                                        }`}
                                />
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className={`px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                                    }`}
                            >
                                <option value="All">All Status</option>
                                <option value="Scheduled">Scheduled</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                                <option value="Blocked/Issue">Blocked/Issue</option>
                            </select>

                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className={`px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                                    }`}
                            >
                                <option value="All">All Priority</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {/* Analytics */}
            {activeView === 'analytics' && <Analytics />}

            {/* Table */}
            {activeView === 'list' && (
                <div className={`rounded-xl overflow-hidden shadow-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'}`}>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className={`${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <tr>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Work Order ID
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Asset / Station
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Status
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Priority
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Assigned Technician
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Due Date
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Last Update
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y ${isDarkTheme ? 'divide-gray-700' : 'divide-gray-200'}`}>
                                {filteredWorkOrders.map((wo) => (
                                    <tr key={wo.id} className={`${isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{wo.id}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>{wo.assetOrStation}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full text-white ${statusColors[wo.status] || 'bg-gray-500'}`}>{wo.status}</span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${priorityColors[wo.priority] || 'text-gray-400'}`}>{wo.priority}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>{wo.assignedTechnician}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>{wo.dueDate}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>{wo.lastUpdate}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setSelectedWorkOrder(wo)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="View Details"
                                                >
                                                    <Eye size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>

                                                <button
                                                    onClick={() => handleStatusChange(wo.id, wo.status === 'Scheduled' ? 'In Progress' : 'Completed')}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="Update Status"
                                                >
                                                    <Edit size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(wo.id)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-red-600' : 'hover:bg-red-200'}`}
                                                    title="Delete Work Order"
                                                >
                                                    <Trash2 size={16} className={isDarkTheme ? 'text-red-400' : 'text-red-600'} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredWorkOrders.length === 0 && (
                            <div className="text-center py-12">
                                <div className={`${isDarkTheme ? 'text-gray-500' : 'text-gray-400'} mb-4`}>
                                    <Search className="w-12 h-12 mx-auto" />
                                </div>
                                <p className={`text-lg font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>No work orders found</p>
                                <p className={`mt-2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                                    {searchTerm ? 'Try adjusting your search terms' : 'Get started by creating your first work order'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {selectedWorkOrder && (
                <WorkOrderDetails
                    wo={selectedWorkOrder}
                    onClose={() => setSelectedWorkOrder(null)}
                />
            )}

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Create New Work Order</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Asset / Station *</label>
                                    <input
                                        type="text"
                                        value={newWorkOrder.assetOrStation}
                                        onChange={(e) => setNewWorkOrder((p) => ({ ...p, assetOrStation: e.target.value }))}
                                        placeholder="e.g., Weather Station Alpha (WS-101)"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Issue Summary *</label>
                                    <textarea
                                        value={newWorkOrder.issueSummary}
                                        onChange={(e) => setNewWorkOrder((p) => ({ ...p, issueSummary: e.target.value }))}
                                        placeholder="Describe the maintenance work needed..."
                                        rows={4}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={newWorkOrder.priority}
                                        onChange={(e) => setNewWorkOrder((p) => ({ ...p, priority: e.target.value }))}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Assigned Technician *</label>
                                    <input
                                        type="text"
                                        value={newWorkOrder.assignedTechnician}
                                        onChange={(e) => setNewWorkOrder((p) => ({ ...p, assignedTechnician: e.target.value }))}
                                        placeholder="e.g., Juan Dela Cruz"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Due Date</label>
                                    <input
                                        type="date"
                                        value={newWorkOrder.dueDate}
                                        onChange={(e) => setNewWorkOrder((p) => ({ ...p, dueDate: e.target.value }))}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowCreateModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreate}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Create Work Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkOrders;

