import React, { useState } from 'react';
import {
    FileText, BarChart3, TrendingUp, Download, Mail,
    Calendar, Clock, DollarSign, Users, CheckCircle,
    AlertTriangle, PieChart, Activity, Target, Zap
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line } from 'recharts';

const MaintenanceReportsAnalytics = ({ isDarkTheme }) => {
    const [activeTab, setActiveTab] = useState('generator');
    const [selectedReport, setSelectedReport] = useState(null);

    // Sample completed tickets data
    const completedTickets = [
        {
            id: 'TKT-2024-001',
            asset: 'Weather Station Alpha',
            location: 'Downtown Office',
            technician: 'John Smith',
            issue: 'Sensor calibration drift',
            priority: 'High',
            startDate: '2024-01-10',
            completionDate: '2024-01-10',
            duration: '2.5 hours',
            cost: 1250.00,
            materials: ['Calibration Kit', 'Replacement Sensor'],
            beforePhotos: 3,
            afterPhotos: 2,
            readings: {
                temperature: { before: '25.2°C', after: '25.0°C' },
                humidity: { before: '65%', after: '63%' }
            },
            notes: 'Calibrated sensors and replaced faulty temperature sensor. System now within acceptable parameters.'
        },
        {
            id: 'TKT-2024-002',
            asset: 'Weather Station Beta',
            location: 'Airport',
            technician: 'Sarah Johnson',
            issue: 'Communication failure',
            priority: 'Critical',
            startDate: '2024-01-12',
            completionDate: '2024-01-12',
            duration: '1.8 hours',
            cost: 890.00,
            materials: ['Network Cable', 'Antenna'],
            beforePhotos: 2,
            afterPhotos: 3,
            readings: {
                signalStrength: { before: '-85dBm', after: '-45dBm' }
            },
            notes: 'Replaced damaged antenna and network cable. Signal strength improved significantly.'
        },
        {
            id: 'TKT-2024-003',
            asset: 'Weather Station Gamma',
            location: 'Industrial Park',
            technician: 'Mike Davis',
            issue: 'Power supply issue',
            priority: 'Medium',
            startDate: '2024-01-15',
            completionDate: '2024-01-15',
            duration: '3.2 hours',
            cost: 1560.00,
            materials: ['Power Supply Unit', 'Backup Battery'],
            beforePhotos: 4,
            afterPhotos: 2,
            readings: {
                voltage: { before: '11.2V', after: '12.1V' }
            },
            notes: 'Replaced faulty power supply unit and installed backup battery for redundancy.'
        }
    ];

    // Performance KPIs data
    const performanceKPIs = {
        averageDowntime: '4.2 hours',
        averageRepairTime: '2.8 hours',
        issueFrequency: '0.8 per week',
        mttr: '3.1 hours', // Mean Time To Repair
        mtbf: '168 hours', // Mean Time Between Failures
        uptime: '97.8%',
        firstCallResolution: '85%',
        customerSatisfaction: '4.6/5'
    };

    // Cost analysis data
    const costAnalysis = {
        totalMaintenanceCost: 45680.00,
        averageCostPerTicket: 1522.67,
        laborCostBreakdown: {
            technicianTime: 65,
            travelTime: 15,
            administrative: 20
        },
        materialCostBreakdown: {
            parts: 45,
            consumables: 25,
            tools: 30
        },
        monthlyTrend: [
            { month: 'Oct', cost: 12450 },
            { month: 'Nov', cost: 15890 },
            { month: 'Dec', cost: 11230 },
            { month: 'Jan', cost: 6110 }
        ]
    };

    const tabs = [
        { id: 'generator', label: 'Report Generator', icon: <FileText size={18} /> },
        { id: 'dashboard', label: 'Performance Dashboard', icon: <BarChart3 size={18} /> },
        { id: 'cost', label: 'Cost Analysis', icon: <DollarSign size={18} /> },
        { id: 'stakeholder', label: 'Stakeholder Reports', icon: <Mail size={18} /> }
    ];

    const renderReportGenerator = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    Automated Report Generator
                </h2>
                <div className="flex gap-2">
                    <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                        } text-white transition`}>
                        <Download size={18} />
                        Export All
                    </button>
                    <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'
                        } text-white transition`}>
                        <FileText size={18} />
                        Generate Batch
                    </button>
                </div>
            </div>

            <div className={`rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className={`${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                            <tr>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Ticket ID
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Asset
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Location
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Technician
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Issue
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Priority
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Duration
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Cost
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className={`${isDarkTheme ? 'divide-slate-700' : 'divide-gray-200'} divide-y`}>
                            {completedTickets.map((ticket) => (
                                <tr key={ticket.id} className={`${isDarkTheme ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} transition-colors`}>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.id}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.asset}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.location}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.technician}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.issue}
                                    </td>
                                    <td className={`px-4 py-3 text-sm`}>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                                            ticket.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                                ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-green-100 text-green-800'
                                            }`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        {ticket.duration}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-900'}`}>
                                        ₱{ticket.cost.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <button
                                            onClick={() => setSelectedReport(ticket)}
                                            className={`text-blue-600 hover:text-blue-800 ${isDarkTheme ? 'text-blue-400 hover:text-blue-300' : ''} font-medium`}
                                        >
                                            View Details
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

    const renderPerformanceDashboard = () => (
        <div className="space-y-6">
            <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Performance Dashboard
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(performanceKPIs).map(([key, value]) => (
                    <div key={key} className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </div>
                        <div className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            {value}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-4`}>
                        Maintenance Trends
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { month: 'Jan', tickets: 8 },
                                { month: 'Feb', tickets: 12 },
                                { month: 'Mar', tickets: 6 },
                                { month: 'Apr', tickets: 15 },
                                { month: 'May', tickets: 10 },
                                { month: 'Jun', tickets: 9 }
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDarkTheme ? '#374151' : '#e5e7eb'} />
                                <XAxis dataKey="month" stroke={isDarkTheme ? '#9ca3af' : '#6b7280'} />
                                <YAxis stroke={isDarkTheme ? '#9ca3af' : '#6b7280'} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: isDarkTheme ? '#1f2937' : '#ffffff',
                                        border: isDarkTheme ? '1px solid #374151' : '1px solid #e5e7eb',
                                        color: isDarkTheme ? '#f9fafb' : '#111827'
                                    }}
                                />
                                <Bar dataKey="tickets" fill="#3b82f6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-4`}>
                        Issue Distribution
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                                <Pie
                                    data={[
                                        { name: 'Sensor', value: 25, fill: '#10b981' },
                                        { name: 'Power', value: 18, fill: '#f59e0b' },
                                        { name: 'Comm', value: 12, fill: '#ef4444' },
                                        { name: 'Hardware', value: 8, fill: '#8b5cf6' },
                                        { name: 'Software', value: 5, fill: '#06b6d4' }
                                    ]}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={80}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: isDarkTheme ? '#1f2937' : '#ffffff',
                                        border: isDarkTheme ? '1px solid #374151' : '1px solid #e5e7eb',
                                        color: isDarkTheme ? '#f9fafb' : '#111827'
                                    }}
                                />
                            </RechartsPieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderCostAnalysis = () => (
        <div className="space-y-6">
            <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Cost Analysis
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                        Total Maintenance Cost
                    </div>
                    <div className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        ₱{costAnalysis.totalMaintenanceCost.toLocaleString()}
                    </div>
                </div>

                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                        Average Cost Per Ticket
                    </div>
                    <div className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        ₱{costAnalysis.averageCostPerTicket.toLocaleString()}
                    </div>
                </div>

                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                        Monthly Trend
                    </div>
                    <div className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        {costAnalysis.monthlyTrend.length} months
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-4`}>
                        Cost Breakdown
                    </h3>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>Labor</span>
                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>{costAnalysis.laborCostBreakdown.technicianTime}%</span>
                            </div>
                            <div className={`w-full bg-gray-200 rounded-full h-2 ${isDarkTheme ? 'bg-gray-700' : ''}`}>
                                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${costAnalysis.laborCostBreakdown.technicianTime}%` }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>Materials</span>
                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>{costAnalysis.materialCostBreakdown.parts}%</span>
                            </div>
                            <div className={`w-full bg-gray-200 rounded-full h-2 ${isDarkTheme ? 'bg-gray-700' : ''}`}>
                                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${costAnalysis.materialCostBreakdown.parts}%` }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`rounded-lg border p-4 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-4`}>
                        Monthly Cost Trend
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={costAnalysis.monthlyTrend}>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDarkTheme ? '#374151' : '#e5e7eb'} />
                                <XAxis dataKey="month" stroke={isDarkTheme ? '#9ca3af' : '#6b7280'} />
                                <YAxis stroke={isDarkTheme ? '#9ca3af' : '#6b7280'} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: isDarkTheme ? '#1f2937' : '#ffffff',
                                        border: isDarkTheme ? '1px solid #374151' : '1px solid #e5e7eb',
                                        color: isDarkTheme ? '#f9fafb' : '#111827'
                                    }}
                                    formatter={(value) => [`₱${value.toLocaleString()}`, 'Cost']}
                                />
                                <Line type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderStakeholderReports = () => (
        <div className="space-y-6">
            <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Stakeholder Reports
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className={`rounded-lg border p-6 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <Users size={24} className={isDarkTheme ? 'text-blue-400' : 'text-blue-600'} />
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Management Report
                        </h3>
                    </div>
                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                        Executive summary with KPIs and strategic insights
                    </p>
                    <button className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white transition`}>
                        <Mail size={16} />
                        Generate & Send
                    </button>
                </div>

                <div className={`rounded-lg border p-6 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <Target size={24} className={isDarkTheme ? 'text-green-400' : 'text-green-600'} />
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Technical Report
                        </h3>
                    </div>
                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                        Detailed technical analysis and maintenance data
                    </p>
                    <button className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white transition`}>
                        <Download size={16} />
                        Download PDF
                    </button>
                </div>

                <div className={`rounded-lg border p-6 ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className="flex items-center gap-3 mb-4">
                        <Activity size={24} className={isDarkTheme ? 'text-purple-400' : 'text-purple-600'} />
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Compliance Report
                        </h3>
                    </div>
                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                        Regulatory compliance and safety metrics
                    </p>
                    <button className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-purple-600 hover:bg-purple-700' : 'bg-purple-500 hover:bg-purple-600'} text-white transition`}>
                        <FileText size={16} />
                        View Report
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className={`min-h-screen p-6 ${isDarkTheme ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-2`}>
                        Maintenance Reports & Analytics
                    </h1>
                </div>

                {/* Tabs */}
                <div className={`flex space-x-1 mb-6 rounded-lg p-1 ${isDarkTheme ? 'bg-slate-800' : 'bg-gray-200'}`}>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.id
                                ? `${isDarkTheme ? 'bg-slate-700 text-white' : 'bg-white text-gray-900'} shadow-sm`
                                : `${isDarkTheme ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                    {activeTab === 'generator' && renderReportGenerator()}
                    {activeTab === 'dashboard' && renderPerformanceDashboard()}
                    {activeTab === 'cost' && renderCostAnalysis()}
                    {activeTab === 'stakeholder' && renderStakeholderReports()}
                </div>

                {/* Report Details Modal */}
                {selectedReport && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className={`max-w-2xl w-full mx-4 rounded-lg ${isDarkTheme ? 'bg-slate-800' : 'bg-white'} p-6`}>
                            <div className="flex justify-between items-start mb-4">
                                <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    Ticket Details - {selectedReport.id}
                                </h3>
                                <button
                                    onClick={() => setSelectedReport(null)}
                                    className={`${isDarkTheme ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Asset
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{selectedReport.asset}</p>
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Location
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{selectedReport.location}</p>
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Technician
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{selectedReport.technician}</p>
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Priority
                                        </label>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedReport.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                                            selectedReport.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                                                selectedReport.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-green-100 text-green-800'
                                            }`}>
                                            {selectedReport.priority}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                                        Issue Description
                                    </label>
                                    <p className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedReport.issue}</p>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Duration
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{selectedReport.duration}</p>
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Cost
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>₱{selectedReport.cost.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Photos
                                        </label>
                                        <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{selectedReport.beforePhotos + selectedReport.afterPhotos} total</p>
                                    </div>
                                </div>

                                {selectedReport.readings && Object.keys(selectedReport.readings).length > 0 && (
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                                            Sensor Readings
                                        </label>
                                        <div className="space-y-2">
                                            {Object.entries(selectedReport.readings).map(([sensor, values]) => (
                                                <div key={sensor} className={`flex justify-between p-2 rounded ${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                                                    <span className={`capitalize ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>{sensor}</span>
                                                    <div className="flex gap-4">
                                                        <span className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>Before: {values.before}</span>
                                                        <span className={`${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>After: {values.after}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                                        Materials Used
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedReport.materials.map((material, index) => (
                                            <span key={index} className={`px-2 py-1 rounded text-xs ${isDarkTheme ? 'bg-slate-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                                                {material}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                                        Notes
                                    </label>
                                    <p className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedReport.notes}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MaintenanceReportsAnalytics;
