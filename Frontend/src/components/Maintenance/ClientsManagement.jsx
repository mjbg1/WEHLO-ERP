import React, { useMemo, useState } from 'react';
import {
    Plus,
    Search,
    Trash2,
    Eye,
    X,
    Edit,
    MapPin,
    Building2,
    Phone,
    Mail,
    User,
    ClipboardList,
    Wrench,
    Factory,
    MessageSquare,
    CheckCircle,
    AlertCircle,
    BarChart3,
} from 'lucide-react';

const ClientsManagement = ({ isDarkTheme }) => {
    const [activeView, setActiveView] = useState('list'); // list | analytics
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const [selectedClient, setSelectedClient] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const [newClient, setNewClient] = useState({
        clientName: '',
        organization: '',
        requestorName: '',
        email: '',
        phone: '',
        location: '',
        status: 'Active',
    });

    const [clients, setClients] = useState([
        {
            id: 'CLT-2024-0001',
            clientName: 'City of Makati - Operations',
            organization: 'City Government',
            requestorName: 'Ms. Rhea Santos',
            email: 'rhea.santos@makati.gov.ph',
            phone: '+63 917 123 4567',
            location: 'Makati City, Metro Manila',
            status: 'Active',
            lastInteraction: '2024-01-15 14:30',
            notes: [
                { user: 'System', message: 'Client created from intake form', time: '2024-01-10 09:00' },
                { user: 'Rhea Santos', message: 'Requested quarterly maintenance schedule', time: '2024-01-12 13:20' },
            ],
            related: {
                tickets: 3,
                workOrders: 2,
            },
        },
        {
            id: 'CLT-2024-0002',
            clientName: 'Wehlo IMS - Research Facility',
            organization: 'Wehlo IMS',
            requestorName: 'Dr. Juan Dela Cruz',
            email: 'juan.dela.cruz@wehloims.com',
            phone: '+63 918 222 3344',
            location: 'Taguig City, Metro Manila',
            status: 'At Risk',
            lastInteraction: '2024-01-14 16:40',
            notes: [{ user: 'System', message: 'Auto-flagged due to repeated issues', time: '2024-01-14 10:10' }],
            related: {
                tickets: 5,
                workOrders: 4,
            },
        },
        {
            id: 'CLT-2024-0003',
            clientName: 'Barangay San Isidro - Monitoring Team',
            organization: 'Barangay Administration',
            requestorName: 'Mr. Pedro Reyes',
            email: 'sanisidro.monitoring@gmail.com',
            phone: '+63 912 555 9090',
            location: 'Quezon City, Metro Manila',
            status: 'Inactive',
            lastInteraction: '2024-01-12 11:20',
            notes: [{ user: 'System', message: 'Set to inactive after service window completed', time: '2024-01-12 11:00' }],
            related: {
                tickets: 1,
                workOrders: 0,
            },
        },
    ]);

    const statusColors = {
        Active: isDarkTheme ? 'bg-green-600' : 'bg-green-500',
        'At Risk': isDarkTheme ? 'bg-yellow-600' : 'bg-yellow-500',
        Inactive: isDarkTheme ? 'bg-gray-700' : 'bg-gray-300',
    };

    const filteredClients = useMemo(() => {
        return clients.filter((c) => {
            const matchesSearch =
                c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.requestorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.location.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [clients, searchTerm, statusFilter]);

    const analytics = useMemo(() => {
        const total = clients.length;
        const active = clients.filter((c) => c.status === 'Active').length;
        const atRisk = clients.filter((c) => c.status === 'At Risk').length;
        const inactive = clients.filter((c) => c.status === 'Inactive').length;

        const workloadScore = clients
            .map((c) => c.related.workOrders + c.related.tickets)
            .reduce((a, b) => a + b, 0);

        return { total, active, atRisk, inactive, workloadScore };
    }, [clients]);

    const workloadByClient = useMemo(() => {
        return clients
            .slice()
            .sort(
                (a, b) =>
                    (b.related.workOrders + b.related.tickets) - (a.related.workOrders + a.related.tickets)
            )
            .slice(0, 5);
    }, [clients]);

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this client?')) return;
        setClients((prev) => prev.filter((c) => c.id !== id));
    };

    const handleCreate = () => {
        if (!newClient.clientName || !newClient.organization || !newClient.requestorName || !newClient.location) {
            alert('Please fill in all required fields');
            return;
        }

        const nextIndex = clients.length + 1;
        const id = `CLT-2024-${String(nextIndex).padStart(4, '0')}`;
        const now = new Date().toISOString().slice(0, 16).replace('T', ' ');

        const created = {
            id,
            clientName: newClient.clientName,
            organization: newClient.organization,
            requestorName: newClient.requestorName,
            email: newClient.email,
            phone: newClient.phone,
            location: newClient.location,
            status: newClient.status,
            lastInteraction: now,
            notes: [{ user: 'System', message: 'Client record created manually', time: now }],
            related: { tickets: 0, workOrders: 0 },
        };

        setClients((prev) => [created, ...prev]);
        setNewClient({
            clientName: '',
            organization: '',
            requestorName: '',
            email: '',
            phone: '',
            location: '',
            status: 'Active',
        });
        setShowCreateModal(false);
    };

    const ClientDetailsModal = ({ client, onClose }) => {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div
                    className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
                        }`}
                >
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold mb-2">{client.clientName}</h2>
                                <p className={`text-lg ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{client.organization}</p>
                                <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'} mt-2`}>Client ID: {client.id}</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <Building2 size={18} /> Status
                                </h3>
                                <span
                                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white ${statusColors[client.status] || 'bg-gray-500'
                                        }`}
                                >
                                    {client.status}
                                </span>
                                <p className={`text-sm mt-3 ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>Last interaction: {client.lastInteraction}</p>
                            </div>

                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <User size={18} /> Requestor
                                </h3>
                                <p className="text-sm font-medium">{client.requestorName}</p>
                                {client.email && (
                                    <p className={`text-sm mt-2 flex items-center gap-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        <Mail size={16} /> {client.email}
                                    </p>
                                )}
                                {client.phone && (
                                    <p className={`text-sm mt-2 flex items-center gap-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        <Phone size={16} /> {client.phone}
                                    </p>
                                )}
                            </div>

                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <MapPin size={18} /> Location
                                </h3>
                                <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{client.location}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <ClipboardList size={18} /> Related Activity
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div
                                        className={`rounded-lg p-3 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} border ${isDarkTheme ? 'border-gray-600' : 'border-gray-200'
                                            }`}
                                    >
                                        <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>Tickets</p>
                                        <p className="text-lg font-bold">{client.related.tickets}</p>
                                    </div>
                                    <div
                                        className={`rounded-lg p-3 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} border ${isDarkTheme ? 'border-gray-600' : 'border-gray-200'
                                            }`}
                                    >
                                        <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>Work Orders</p>
                                        <p className="text-lg font-bold">{client.related.workOrders}</p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-2 text-sm">
                                    {client.status === 'At Risk' ? (
                                        <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/15 text-red-300">
                                            <AlertCircle size={16} /> Attention required
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/15 text-green-300">
                                            <CheckCircle size={16} /> In good standing
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <MessageSquare size={18} /> Notes
                                </h3>
                                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                                    {client.notes.map((note, idx) => (
                                        <div
                                            key={idx}
                                            className={`border-b ${isDarkTheme ? 'border-gray-600' : 'border-gray-200'} pb-2 last:border-b-0 last:pb-0`}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-medium text-sm">{note.user}</span>
                                                <span className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>{note.time}</span>
                                            </div>
                                            <p className="text-sm">{note.message}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-600">
                            <button
                                onClick={onClose}
                                className={`px-4 py-2 rounded-lg ${isDarkTheme
                                        ? 'bg-gray-700 hover:bg-gray-600 text-white'
                                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                                    }`}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const Analytics = () => {
        const statusCounts = clients.reduce((acc, c) => {
            acc[c.status] = (acc[c.status] || 0) + 1;
            return acc;
        }, {});

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg col-span-1`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <BarChart3 size={20} /> Client Status
                    </h3>
                    <div className="space-y-3">
                        {Object.entries(statusCounts).map(([status, count]) => (
                            <div key={status} className="flex items-center justify-between">
                                <span className="text-sm">{status}</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full ${statusColors[status] || 'bg-gray-500'}`}
                                            style={{ width: `${(count / Math.max(clients.length, 1)) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-medium">{count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg col-span-1`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Factory size={20} /> Workload Snapshot
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Total Clients</span>
                            <span className="text-sm font-medium">{analytics.total}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Active</span>
                            <span className="text-sm font-medium">{analytics.active}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">At Risk</span>
                            <span className="text-sm font-medium">{analytics.atRisk}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm">Inactive</span>
                            <span className="text-sm font-medium">{analytics.inactive}</span>
                        </div>
                    </div>
                </div>

                <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg col-span-2 lg:col-span-2`}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Wrench size={20} /> Top Clients by Activity
                    </h3>
                    <div className="space-y-3">
                        {workloadByClient.map((c) => (
                            <div key={c.id} className="flex items-center justify-between">
                                <div className="min-w-0">
                                    <p className="text-sm font-medium truncate">{c.clientName}</p>
                                    <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {c.related.tickets} tickets • {c.related.workOrders} work orders
                                    </p>
                                </div>
                                <span
                                    className={`ml-4 px-3 py-1 rounded-full text-xs font-medium text-white ${statusColors[c.status] || 'bg-gray-500'
                                        }`}
                                >
                                    {c.status}
                                </span>
                            </div>
                        ))}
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
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Client Management</h1>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                        Maintain client records for maintenance requests and asset coordination.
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
                            <ClipboardList size={16} />
                            Client List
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
                        Create Client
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
                                    placeholder="Search clients..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className={`ml-2 bg-transparent outline-none flex-1 ${isDarkTheme ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'
                                        }`}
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
                                <option value="Active">Active</option>
                                <option value="At Risk">At Risk</option>
                                <option value="Inactive">Inactive</option>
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
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Client ID
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Client
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Status
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Requestor
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Location
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Last Interaction
                                    </th>
                                    <th
                                        className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'
                                            }`}
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y ${isDarkTheme ? 'divide-gray-700' : 'divide-gray-200'}`}>
                                {filteredClients.map((c) => (
                                    <tr key={c.id} className={`${isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            {c.id}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{c.clientName}</span>
                                                <span className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>{c.organization}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span
                                                className={`px-2 py-1 text-xs font-medium rounded-full text-white ${statusColors[c.status] || 'bg-gray-500'
                                                    }`}
                                            >
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{c.requestorName}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{c.location}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{c.lastInteraction}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setSelectedClient(c)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="View Details"
                                                >
                                                    <Eye size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>
                                                <button
                                                    onClick={() => alert('Edit Client UI not implemented yet (UI-only step)')}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200'}`}
                                                    title="Edit Client"
                                                >
                                                    <Edit size={16} className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(c.id)}
                                                    className={`p-1 rounded ${isDarkTheme ? 'hover:bg-red-600' : 'hover:bg-red-200'}`}
                                                    title="Delete Client"
                                                >
                                                    <Trash2 size={16} className={isDarkTheme ? 'text-red-400' : 'text-red-600'} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredClients.length === 0 && (
                            <div className="text-center py-12">
                                <div className={`${isDarkTheme ? 'text-gray-500' : 'text-gray-400'} mb-4`}>
                                    <Search className="w-12 h-12 mx-auto" />
                                </div>
                                <p className={`text-lg font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>No clients found</p>
                                <p className={`mt-2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                                    {searchTerm ? 'Try adjusting your search terms' : 'Create your first client'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {selectedClient && <ClientDetailsModal client={selectedClient} onClose={() => setSelectedClient(null)} />}

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Create New Client</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Client Name *</label>
                                    <input
                                        type="text"
                                        value={newClient.clientName}
                                        onChange={(e) => setNewClient((p) => ({ ...p, clientName: e.target.value }))}
                                        placeholder="e.g., City of Makati - Operations"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Organization *</label>
                                    <input
                                        type="text"
                                        value={newClient.organization}
                                        onChange={(e) => setNewClient((p) => ({ ...p, organization: e.target.value }))}
                                        placeholder="e.g., City Government"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Requestor Name *</label>
                                    <input
                                        type="text"
                                        value={newClient.requestorName}
                                        onChange={(e) => setNewClient((p) => ({ ...p, requestorName: e.target.value }))}
                                        placeholder="e.g., Ms. Rhea Santos"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={newClient.email}
                                        onChange={(e) => setNewClient((p) => ({ ...p, email: e.target.value }))}
                                        placeholder="e.g., name@domain.com"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone</label>
                                    <input
                                        type="text"
                                        value={newClient.phone}
                                        onChange={(e) => setNewClient((p) => ({ ...p, phone: e.target.value }))}
                                        placeholder="e.g., +63 9xx xxx xxxx"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Location *</label>
                                    <input
                                        type="text"
                                        value={newClient.location}
                                        onChange={(e) => setNewClient((p) => ({ ...p, location: e.target.value }))}
                                        placeholder="e.g., Makati City, Metro Manila"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <select
                                        value={newClient.status}
                                        onChange={(e) => setNewClient((p) => ({ ...p, status: e.target.value }))}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="At Risk">At Risk</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowCreateModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                                        }`}
                                >
                                    Cancel
                                </button>
                                <button onClick={handleCreate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                    Create Client
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientsManagement;

