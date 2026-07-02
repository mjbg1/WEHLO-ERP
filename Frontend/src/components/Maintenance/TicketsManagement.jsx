import React, { useState } from 'react';
import {
    Search, Filter, Plus, Eye, Edit, X, CheckCircle, Clock,
    AlertTriangle, Wrench, User, Calendar, MessageSquare, Camera,
    FileText, MapPin, Wifi, WifiOff, AlertCircle, CheckSquare, BarChart3, TrendingUp, Trash2
} from 'lucide-react';

const TicketsManagement = ({ isDarkTheme }) => {
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingTicket, setEditingTicket] = useState(null);
    const [activeView, setActiveView] = useState('list'); // 'list' or 'analytics'
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');

    // Create ticket form state
    const [newTicket, setNewTicket] = useState({
        station: '',
        issueType: 'Hardware Failure',
        priority: 'Medium',
        description: '',
        assignedTechnician: ''
    });

    // Mock ticket data
    const [tickets, setTickets] = useState([
        {
            id: 'TICK-2024-001',
            station: 'Weather Station Alpha (WS-101)',
            status: 'Open',
            priority: 'High',
            assignedTechnician: 'Juan Dela Cruz',
            createdDate: '2024-01-15',
            lastUpdate: '2024-01-15 14:30',
            description: 'Sensor readings are inconsistent. Temperature sensor showing 45°C when actual temperature is 28°C.',
            diagnosticLogs: [
                '2024-01-15 14:30: Sensor calibration check initiated',
                '2024-01-15 14:25: Temperature anomaly detected',
                '2024-01-15 14:20: System health check passed'
            ],
            photos: ['sensor1.jpg', 'sensor2.jpg'],
            comments: [
                { user: 'System', message: 'Auto-generated ticket from IoT monitoring', time: '2024-01-15 14:20' },
                { user: 'Juan Dela Cruz', message: 'Will investigate sensor calibration tomorrow', time: '2024-01-15 14:35' }
            ],
            escalationHistory: [
                { level: 'L1', escalatedBy: 'System', escalatedTo: 'Juan Dela Cruz', reason: 'High priority sensor issue', timestamp: '2024-01-15 14:20' }
            ]
        },
        {
            id: 'TICK-2024-002',
            station: 'Weather Station Beta (WS-102)',
            status: 'In Progress',
            priority: 'Medium',
            assignedTechnician: 'Maria Santos',
            createdDate: '2024-01-14',
            lastUpdate: '2024-01-15 09:15',
            description: 'Wind speed sensor not responding. Device appears offline.',
            diagnosticLogs: [
                '2024-01-15 09:15: Technician arrived at site',
                '2024-01-14 16:45: Connectivity test failed',
                '2024-01-14 16:40: Device went offline'
            ],
            photos: ['wind_sensor.jpg'],
            comments: [
                { user: 'System', message: 'Device offline alert triggered', time: '2024-01-14 16:40' },
                { user: 'Maria Santos', message: 'On-site inspection scheduled', time: '2024-01-15 08:00' }
            ],
            escalationHistory: [
                { level: 'L1', escalatedBy: 'System', escalatedTo: 'Maria Santos', reason: 'Medium priority connectivity issue', timestamp: '2024-01-14 16:40' }
            ]
        },
        {
            id: 'TICK-2024-003',
            station: 'Weather Station Gamma (WS-103)',
            status: 'Auto-Healed',
            priority: 'Low',
            assignedTechnician: 'System Auto',
            createdDate: '2024-01-13',
            lastUpdate: '2024-01-13 11:20',
            description: 'Temporary connectivity issue resolved automatically.',
            diagnosticLogs: [
                '2024-01-13 11:20: Auto-recovery successful',
                '2024-01-13 11:15: Reconnection attempt initiated',
                '2024-01-13 11:10: Connectivity lost'
            ],
            photos: [],
            comments: [
                { user: 'System', message: 'Auto-healing initiated', time: '2024-01-13 11:15' },
                { user: 'System', message: 'Issue resolved automatically', time: '2024-01-13 11:20' }
            ],
            escalationHistory: [
                { level: 'L1', escalatedBy: 'System', escalatedTo: 'System Auto', reason: 'Low priority connectivity issue', timestamp: '2024-01-13 11:10' }
            ]
        },
        {
            id: 'TICK-2024-004',
            station: 'Weather Station Delta (WS-104)',
            status: 'Completed',
            priority: 'High',
            assignedTechnician: 'Pedro Reyes',
            createdDate: '2024-01-12',
            lastUpdate: '2024-01-14 16:00',
            description: 'Rain gauge calibration required. Measurements inaccurate.',
            diagnosticLogs: [
                '2024-01-14 16:00: Calibration completed successfully',
                '2024-01-14 15:30: Calibration procedure started',
                '2024-01-13 10:00: Technician assigned'
            ],
            photos: ['rain_gauge_before.jpg', 'rain_gauge_after.jpg'],
            comments: [
                { user: 'System', message: 'Calibration ticket created', time: '2024-01-12 09:00' },
                { user: 'Pedro Reyes', message: 'Calibration completed. Sensor accuracy restored.', time: '2024-01-14 16:00' }
            ],
            escalationHistory: [
                { level: 'L1', escalatedBy: 'System', escalatedTo: 'Pedro Reyes', reason: 'High priority calibration issue', timestamp: '2024-01-12 09:00' }
            ]
        },
        {
            id: 'TICK-2024-005',
            station: 'Temperature Sensor (TEMP-01)',
            status: 'Verified Stable',
            priority: 'Medium',
            assignedTechnician: 'Ana Garcia',
            createdDate: '2024-01-10',
            lastUpdate: '2024-01-12 14:30',
            description: 'Humidity sensor drift detected. Required recalibration.',
            diagnosticLogs: [
                '2024-01-12 14:30: Verification completed - stable readings',
                '2024-01-11 11:00: Recalibration performed',
                '2024-01-10 15:20: Drift detected'
            ],
            photos: ['humidity_sensor.jpg'],
            comments: [
                { user: 'System', message: 'Sensor drift alert', time: '2024-01-10 15:20' },
                { user: 'Ana Garcia', message: 'Recalibration successful. Monitoring for 24 hours.', time: '2024-01-11 11:00' },
                { user: 'Ana Garcia', message: 'Verification complete - readings stable.', time: '2024-01-12 14:30' }
            ],
            escalationHistory: [
                { level: 'L1', escalatedBy: 'System', escalatedTo: 'Ana Garcia', reason: 'Medium priority sensor drift issue', timestamp: '2024-01-10 15:20' }
            ]
        }
    ]);

    const statusColors = {
        'Open': 'bg-red-500',
        'In Progress': 'bg-yellow-500',
        'Auto-Healed': 'bg-blue-500',
        'Completed': 'bg-green-500',
        'Verified Stable': 'bg-emerald-500'
    };

    const priorityColors = {
        'Low': 'text-green-400',
        'Medium': 'text-yellow-400',
        'High': 'text-red-400'
    };

    const filteredTickets = tickets.filter(ticket => {
        const matchesSearch = ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.station.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.assignedTechnician.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
        const matchesPriority = priorityFilter === 'All' || ticket.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    const handleStatusChange = (ticketId, newStatus) => {
        setTickets(tickets.map(ticket =>
            ticket.id === ticketId ? { ...ticket, status: newStatus, lastUpdate: new Date().toISOString().slice(0, 16).replace('T', ' ') } : ticket
        ));
    };

    const handleDeleteTicket = (ticketId) => {
        if (window.confirm('Are you sure you want to delete this ticket?')) {
            setTickets(tickets.filter(ticket => ticket.id !== ticketId));
        }
    };

    const handleCreateTicket = () => {
        if (!newTicket.station || !newTicket.description || !newTicket.assignedTechnician) {
            alert('Please fill in all required fields');
            return;
        }

        const ticketId = `TICK-2024-${String(tickets.length + 1).padStart(3, '0')}`;
        const currentDate = new Date().toISOString().slice(0, 10);
        const currentTime = new Date().toISOString().slice(0, 16).replace('T', ' ');

        const newTicketData = {
            id: ticketId,
            station: newTicket.station,
            status: 'Open',
            priority: newTicket.priority,
            assignedTechnician: newTicket.assignedTechnician,
            createdDate: currentDate,
            lastUpdate: currentTime,
            description: newTicket.description,
            diagnosticLogs: [
                `${currentTime}: Ticket created manually by user`
            ],
            photos: [],
            comments: [
                { user: 'System', message: 'Manual ticket created', time: currentTime }
            ]
        };

        setTickets([newTicketData, ...tickets]);
        setNewTicket({
            station: '',
            issueType: 'Hardware Failure',
            priority: 'Medium',
            description: '',
            assignedTechnician: ''
        });
        setShowCreateModal(false);
    };

    const TicketDetailsModal = ({ ticket, onClose }) => (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">{ticket.id}</h2>
                            <p className={`text-lg ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{ticket.station}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-2 flex items-center gap-2">
                                    <AlertCircle size={18} />
                                    Status & Priority
                                </h3>
                                <div className="flex items-center gap-4 mb-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${statusColors[ticket.status]}`}>
                                        {ticket.status}
                                    </span>
                                    <span className={`font-medium ${priorityColors[ticket.priority]}`}>
                                        {ticket.priority} Priority
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500">Assigned to: {ticket.assignedTechnician}</p>
                            </div>

                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-2 flex items-center gap-2">
                                    <Calendar size={18} />
                                    Timeline
                                </h3>
                                <p className="text-sm">Created: {ticket.createdDate}</p>
                                <p className="text-sm">Last Update: {ticket.lastUpdate}</p>
                            </div>
                        </div>

                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                                <FileText size={18} />
                                Description
                            </h3>
                            <p className="text-sm">{ticket.description}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <MessageSquare size={18} />
                                Diagnostic Logs
                            </h3>
                            <div className={`space-y-2 max-h-48 overflow-y-auto ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'} p-3 rounded-lg`}>
                                {ticket.diagnosticLogs.map((log, index) => (
                                    <div key={index} className="text-sm font-mono">
                                        {log}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <MessageSquare size={18} />
                                Comments
                            </h3>
                            <div className={`space-y-3 max-h-48 overflow-y-auto ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'} p-3 rounded-lg`}>
                                {ticket.comments.map((comment, index) => (
                                    <div key={index} className="border-b border-gray-600 pb-2 last:border-b-0">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="font-medium text-sm">{comment.user}</span>
                                            <span className="text-xs text-gray-500">{comment.time}</span>
                                        </div>
                                        <p className="text-sm">{comment.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {ticket.photos.length > 0 && (
                        <div className="mt-6">
                            <h3 className="font-semibold mb-3 flex items-center gap-2">
                                <Camera size={18} />
                                Photos ({ticket.photos.length})
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {ticket.photos.map((photo, index) => (
                                    <div key={index} className={`aspect-square rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center cursor-pointer hover:opacity-80`}>
                                        <Camera size={32} className="text-gray-400" />
                                        <span className="text-xs mt-1">{photo}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-600">
                        <button
                            onClick={() => handleStatusChange(ticket.id, 'Completed')}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                        >
                            <CheckCircle size={16} />
                            Mark Complete
                        </button>
                        <button
                            onClick={() => handleStatusChange(ticket.id, 'In Progress')}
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

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Ticket Management
                    </h1>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                        Manage issue tickets and maintenance requests
                    </p>
                </div>
                <div className="flex gap-2">
                    <div className={`flex rounded-lg p-1 ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        <button
                            onClick={() => setActiveView('list')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'list'
                                ? 'bg-blue-600 text-white'
                                : `${isDarkTheme ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
                                }`}
                        >
                            Ticket List
                        </button>
                        <button
                            onClick={() => setActiveView('analytics')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeView === 'analytics'
                                ? 'bg-blue-600 text-white'
                                : `${isDarkTheme ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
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
                        Create Ticket
                    </button>
                </div>
            </div>

            {/* Filters and Search */}
            {activeView === 'list' && (
                <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <div className={`flex items-center ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-100'} px-3 py-2 rounded-lg`}>
                                <Search size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search tickets..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className={`ml-2 bg-transparent outline-none flex-1 ${isDarkTheme ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className={`px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
                            >
                                <option value="All">All Status</option>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Auto-Healed">Auto-Healed</option>
                                <option value="Completed">Completed</option>
                                <option value="Verified Stable">Verified Stable</option>
                            </select>
                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className={`px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'}`}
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

            {/* Analytics View */}
            {activeView === 'analytics' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Status Distribution */}
                    <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <BarChart3 size={20} />
                            Status Distribution
                        </h3>
                        <div className="space-y-3">
                            {Object.entries(
                                tickets.reduce((acc, ticket) => {
                                    acc[ticket.status] = (acc[ticket.status] || 0) + 1;
                                    return acc;
                                }, {})
                            ).map(([status, count]) => (
                                <div key={status} className="flex items-center justify-between">
                                    <span className="text-sm">{status}</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full ${statusColors[status]}`}
                                                style={{ width: `${(count / tickets.length) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm font-medium">{count}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Priority Distribution */}
                    <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <AlertTriangle size={20} />
                            Priority Distribution
                        </h3>
                        <div className="space-y-3">
                            {Object.entries(
                                tickets.reduce((acc, ticket) => {
                                    acc[ticket.priority] = (acc[ticket.priority] || 0) + 1;
                                    return acc;
                                }, {})
                            ).map(([priority, count]) => (
                                <div key={priority} className="flex items-center justify-between">
                                    <span className={`text-sm font-medium ${priorityColors[priority]}`}>{priority}</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full ${priority === 'High' ? 'bg-red-500' :
                                                    priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                                                    }`}
                                                style={{ width: `${(count / tickets.length) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm font-medium">{count}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Technician Workload */}
                    <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <User size={20} />
                            Technician Workload
                        </h3>
                        <div className="space-y-3">
                            {Object.entries(
                                tickets.reduce((acc, ticket) => {
                                    acc[ticket.assignedTechnician] = (acc[ticket.assignedTechnician] || 0) + 1;
                                    return acc;
                                }, {})
                            ).map(([technician, count]) => (
                                <div key={technician} className="flex items-center justify-between">
                                    <span className="text-sm truncate mr-2">{technician}</span>
                                    <span className="text-sm font-medium">{count}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Clock size={20} />
                            Recent Activity
                        </h3>
                        <div className="space-y-3">
                            {tickets
                                .sort((a, b) => new Date(b.lastUpdate) - new Date(a.lastUpdate))
                                .slice(0, 5)
                                .map((ticket) => (
                                    <div key={ticket.id} className="flex items-start gap-3">
                                        <div className={`w-2 h-2 rounded-full mt-2 ${statusColors[ticket.status]}`}></div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{ticket.id}</p>
                                            <p className="text-xs text-gray-500">{ticket.lastUpdate}</p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Tickets Table */}
            {activeView === 'list' && (
                <div className={`rounded-xl overflow-hidden shadow-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'}`}>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className={`${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <tr>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Ticket ID
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Station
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
                                        Last Update
                                    </th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y ${isDarkTheme ? 'divide-gray-700' : 'divide-gray-200'}`}>
                                {filteredTickets.map((ticket) => (
                                    <tr key={ticket.id} className={`${isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            {ticket.id}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                            {ticket.station}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full text-white ${statusColors[ticket.status]}`}>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${priorityColors[ticket.priority]}`}>
                                            {ticket.priority}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                            {ticket.assignedTechnician}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                            {ticket.lastUpdate}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setSelectedTicket(ticket)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="View Details"
                                                >
                                                    <Eye size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(ticket.id, ticket.status === 'Open' ? 'In Progress' : 'Completed')}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="Update Status"
                                                >
                                                    <Edit size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteTicket(ticket.id)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-red-600' : 'hover:bg-red-200'}`}
                                                    title="Delete Ticket"
                                                >
                                                    <Trash2 size={16} className={isDarkTheme ? 'text-red-400' : 'text-red-600'} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modals */}
            {selectedTicket && (
                <TicketDetailsModal
                    ticket={selectedTicket}
                    onClose={() => setSelectedTicket(null)}
                />
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Create New Ticket</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Station *</label>
                                    <input
                                        type="text"
                                        value={newTicket.station}
                                        onChange={(e) => setNewTicket({ ...newTicket, station: e.target.value })}
                                        placeholder="e.g., Weather Station Alpha (WS-101)"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Issue Type</label>
                                    <select
                                        value={newTicket.issueType}
                                        onChange={(e) => setNewTicket({ ...newTicket, issueType: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="Hardware Failure">Hardware Failure</option>
                                        <option value="Software Issue">Software Issue</option>
                                        <option value="Connectivity Problem">Connectivity Problem</option>
                                        <option value="Calibration Required">Calibration Required</option>
                                        <option value="Power Issue">Power Issue</option>
                                        <option value="Sensor Malfunction">Sensor Malfunction</option>
                                        <option value="Environmental Damage">Environmental Damage</option>
                                        <option value="Maintenance Required">Maintenance Required</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={newTicket.priority}
                                        onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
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
                                        value={newTicket.assignedTechnician}
                                        onChange={(e) => setNewTicket({ ...newTicket, assignedTechnician: e.target.value })}
                                        placeholder="e.g., Juan Dela Cruz"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Description *</label>
                                    <textarea
                                        value={newTicket.description}
                                        onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                                        placeholder="Describe the issue..."
                                        rows={4}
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
                                    onClick={handleCreateTicket}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Create Ticket
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TicketsManagement;
