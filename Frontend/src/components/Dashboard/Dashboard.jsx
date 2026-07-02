import React, { useState, useEffect } from 'react';
import {
    Sun, Moon, Search, Bell, ChevronLeft, ChevronDown, ChevronUp,
    LayoutDashboard, Package, DollarSign, Wrench, Users,
    Settings, Building2, User, LogOut, Plus, TrendingUp, TrendingDown,
    AlertTriangle, Clock, Wifi, WifiOff, MapPin, Filter, X
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const currentUser = {
    name: 'John Doe',
    role: 'System Administrator',
    avatar: 'JD'
};

const Dashboard = ({ isDarkTheme }) => {
    const [showAddMenu, setShowAddMenu] = useState(false);
    const [notificationFilter, setNotificationFilter] = useState('All');
    const [iotFilter, setIotFilter] = useState('All');
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [activeTab, setActiveTab] = useState('Inventory');
    const [locationFilter, setLocationFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatDateTime = () => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        return {
            day: days[currentTime.getDay()],
            date: `${months[currentTime.getMonth()]} ${currentTime.getDate()}, ${currentTime.getFullYear()}`,
            time: currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
    };

    const dateTime = formatDateTime();

    const addMenuItems = [
        { label: 'New Stock Item', icon: <Package size={16} /> },
        { label: 'New Used Item', icon: <Package size={16} /> },
        { label: 'New Liquidation', icon: <DollarSign size={16} /> },
        { label: 'New Reimbursement', icon: <DollarSign size={16} /> },
        { label: 'New Cash Advance', icon: <DollarSign size={16} /> },
        { label: 'New Purchase Order', icon: <Package size={16} /> },
        { label: 'Register New IoT Device', icon: <Wifi size={16} /> },
        { label: 'Generate Monthly Report', icon: <LayoutDashboard size={16} /> },
    ];

    const notifications = [
        { type: 'Inventory', message: '3 items below minimum stock level.', time: '5 mins ago' },
        { type: 'Maintenance', message: 'Preventive maintenance due for Weather Station WS-104.', time: '15 mins ago' },
        { type: 'Financial', message: 'Cash advance pending approval for ₱12,000.', time: '1 hour ago' },
        { type: 'Maintenance', message: 'IoT sensor in Area B is offline.', time: '2 hours ago' },
        { type: 'Inventory', message: 'Missing Item Alert: 2 items show discrepancy between physical and digital count.', time: '3 hours ago' },
    ];

    const iotDevices = [
        { id: 'WS-101', name: 'Weather Station Alpha', location: 'Building A - Roof', status: 'online', lat: 14.5995, lng: 120.9842 },
        { id: 'WS-102', name: 'Weather Station Beta', location: 'Building B - Roof', status: 'online', lat: 14.6000, lng: 120.9850 },
        { id: 'WS-103', name: 'Weather Station Gamma', location: 'Building C - Roof', status: 'warning', lat: 14.5990, lng: 120.9855 },
        { id: 'WS-104', name: 'Weather Station Delta', location: 'Area B - Ground', status: 'offline', lat: 14.5985, lng: 120.9838 },
        { id: 'TEMP-01', name: 'Temperature Sensor', location: 'Storage Room A', status: 'online', lat: 14.6005, lng: 120.9845 },
    ];

    // Calculate weather station metrics
    const totalActiveStations = iotDevices.filter(d => d.status === 'online').length;
    const offlineStations = iotDevices.filter(d => d.status === 'offline').length;
    const highPriorityAlerts = notifications.filter(n => n.type === 'Maintenance' || n.message.includes('offline') || n.message.includes('delayed')).length;

    const systemOverview = [
        { label: 'Total Active Items', value: '1,234', color: 'from-blue-500 to-blue-600', icon: <Package /> },
        { label: 'Ongoing Work Orders', value: '18', color: 'from-orange-500 to-orange-600', icon: <Wrench /> },
        { label: 'Pending Financial Requests', value: '7', color: 'from-purple-500 to-purple-600', icon: <DollarSign /> },
        { label: 'Upcoming Preventive Maintenance', value: '5', color: 'from-green-500 to-green-600', icon: <Clock /> },
        { label: 'Connected IoT Devices', value: '24/30', color: 'from-cyan-500 to-cyan-600', icon: <Wifi /> },
        { label: 'Low Stock Alerts', value: '3', color: 'from-red-500 to-red-600', icon: <AlertTriangle /> },
        { label: 'Total Active Stations', value: totalActiveStations.toString(), color: 'from-emerald-500 to-emerald-600', icon: <Wifi /> },
        { label: 'Offline Stations', value: offlineStations.toString(), color: 'from-red-500 to-red-600', icon: <WifiOff /> },
        { label: 'High-Priority Alerts', value: highPriorityAlerts.toString(), color: 'from-amber-500 to-amber-600', icon: <AlertTriangle /> },
    ];

    const filteredNotifications = notificationFilter === 'All'
        ? notifications
        : notifications.filter(n => n.type === notificationFilter);

    const filteredDevices = iotFilter === 'All'
        ? iotDevices
        : iotDevices.filter(d => d.status === iotFilter.toLowerCase());

    // Theme classes
    const themeClasses = {
        // Backgrounds
        mainBg: isDarkTheme ? 'bg-gray-900' : 'bg-gray-50',
        cardBg: isDarkTheme ? 'bg-gray-800' : 'bg-gray-50',
        cardBgSecondary: isDarkTheme ? 'bg-gray-700/50' : 'bg-gray-50',
        cardBgTertiary: isDarkTheme ? 'bg-gray-600/30' : 'bg-gray-200/60',

        // Text colors
        textPrimary: isDarkTheme ? 'text-white' : 'text-gray-900',
        textSecondary: isDarkTheme ? 'text-gray-300' : 'text-gray-600',
        textTertiary: isDarkTheme ? 'text-gray-400' : 'text-gray-500',
        textAccent: isDarkTheme ? 'text-blue-400' : 'text-blue-600',

        // Borders
        border: isDarkTheme ? 'border-gray-700' : 'border-gray-200',
        borderSecondary: isDarkTheme ? 'border-gray-600' : 'border-gray-300',

        // Interactive states
        hover: isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50',
        hoverSecondary: isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-200',

        // Buttons
        buttonBg: isDarkTheme ? 'bg-gray-700' : 'bg-gray-200',
        buttonHover: isDarkTheme ? 'hover:bg-gray-600' : 'hover:bg-gray-300',
        buttonText: isDarkTheme ? 'text-gray-200' : 'text-gray-700',

        // Charts
        gridStroke: isDarkTheme ? '#374151' : '#e5e7eb',
        axisStroke: isDarkTheme ? '#9ca3af' : '#6b7280',
        tooltipBg: isDarkTheme ? 'bg-gray-800' : 'bg-white',
        tooltipBorder: isDarkTheme ? 'border-gray-700' : 'border-gray-200',
        tooltipText: isDarkTheme ? 'text-white' : 'text-gray-900',

        // Chart colors
        chartPrimary: '#3b82f6',
        chartSecondary: '#10b981',
        chartTertiary: '#f59e0b',
        chartQuaternary: '#8b5cf6',
        chartQuinary: '#6366f1',

        // Status colors
        badgeInventory: isDarkTheme ? 'bg-blue-600' : 'bg-blue-500',
        badgeMaintenance: isDarkTheme ? 'bg-orange-600' : 'bg-orange-500',
        badgeFinancial: isDarkTheme ? 'bg-purple-600' : 'bg-purple-500',

        // Filter states
        activeNotificationFilter: isDarkTheme ? 'bg-blue-600' : 'bg-blue-500',
        activeIotFilter: isDarkTheme ? 'bg-cyan-600' : 'bg-cyan-500',

        // Alert colors
        alertBg: isDarkTheme ? 'bg-red-900/30' : 'bg-red-50',
        alertBorder: isDarkTheme ? 'border-red-800' : 'border-red-200',
    };

    // Custom Tooltip component
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className={`p-3 rounded-lg border shadow-lg ${themeClasses.tooltipBg} ${themeClasses.tooltipBorder} ${themeClasses.tooltipText}`}>
                    <p className="font-semibold mb-1">{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} className="text-sm" style={{ color: entry.color }}>
                            {entry.name}: {entry.value}
                            {entry.dataKey === 'value' && 'k'}
                            {entry.dataKey === 'rate' && '%'}
                            {['expenses', 'budget'].includes(entry.dataKey) && '₱k'}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    // Custom Legend component
    const renderLegend = (props) => {
        const { payload } = props;
        return (
            <div className="flex justify-center gap-4 mt-2">
                {payload.map((entry, index) => (
                    <div key={`legend-${index}`} className="flex items-center gap-2 text-sm">
                        <div
                            className="w-3 h-3 rounded"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className={themeClasses.textSecondary}>{entry.value}</span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className={`min-h-screen p-4 sm:p-6 space-y-6 ${themeClasses.mainBg} transition-colors duration-200`}>
            {/* Welcome Header with Date/Time */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className={`text-2xl sm:text-3xl font-bold ${themeClasses.textPrimary} mb-2 transition-colors`}>
                        Welcome Back, {currentUser.name.split(' ')[0]}!
                    </h1>
                    <div className={`${themeClasses.textAccent} text-base sm:text-lg transition-colors`}>
                        {dateTime.day}, {dateTime.date}
                    </div>
                    <div className={`${themeClasses.textSecondary} text-lg sm:text-xl font-mono mt-1 transition-colors`}>
                        {dateTime.time}
                    </div>
                </div>

                {/* Add New Button */}
                <div className="relative self-end sm:self-auto">
                    <button
                        onClick={() => setShowAddMenu(!showAddMenu)}
                        className={`flex items-center gap-2 ${isDarkTheme ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gradient-to-r from-blue-600 to-purple-600'} text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:shadow-lg transition-all shadow-md`}
                    >
                        <Plus size={20} />
                        <span className="font-semibold">Add New</span>
                        <ChevronDown size={16} className={`transition-transform ${showAddMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {showAddMenu && (
                        <div className={`absolute right-0 mt-2 w-64 rounded-lg shadow-xl border backdrop-blur-sm overflow-hidden z-50 ${themeClasses.cardBg} ${themeClasses.border}`}>
                            {addMenuItems.map((item, i) => (
                                <button
                                    key={i}
                                    onClick={() => setShowAddMenu(false)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 transition text-left border-b last:border-b-0 ${themeClasses.border} ${themeClasses.hover} ${themeClasses.textPrimary}`}
                                >
                                    {item.icon}
                                    <span className="text-sm">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* System Overview */}
            <div>
                <h2 className={`text-xl sm:text-2xl font-bold ${themeClasses.textPrimary} mb-4 transition-colors`}>
                    System Overview
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {systemOverview.map((item, i) => (
                        <div key={i} className={`bg-gradient-to-br ${item.color} rounded-xl p-4 sm:p-6 text-white shadow-lg transition-transform hover:scale-105`}>
                            <div className="flex items-center justify-between mb-2">
                                <div className="text-sm opacity-90 font-medium">{item.label}</div>
                                <div className="opacity-80">{item.icon}</div>
                            </div>
                            <div className="text-2xl sm:text-3xl font-bold">{item.value}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Key Metrics */}
            <div>
                <h2 className={`text-xl sm:text-2xl font-bold ${themeClasses.textPrimary} mb-4 transition-colors`}>
                    Key Metrics - {activeTab}
                </h2>
                <div className={`${themeClasses.cardBg} rounded-xl p-4 sm:p-6 shadow-lg border ${themeClasses.border} transition-colors`}>
                    {/* Tab Navigation */}
                    <div className={`flex space-x-1 mb-6 rounded-lg p-1 ${themeClasses.cardBgSecondary}`}>
                        {['Inventory', 'Maintenance', 'Finance'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-2 px-3 sm:px-4 rounded-md text-sm font-medium transition-all ${activeTab === tab
                                    ? `${themeClasses.buttonBg} ${themeClasses.textPrimary} shadow-sm`
                                    : `${themeClasses.textSecondary} ${themeClasses.hover}`
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[400px]">
                        {/* Inventory Tab */}
                        {activeTab === 'Inventory' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                        <span className={themeClasses.textSecondary}>Total Stock Value</span>
                                        <span className={`${themeClasses.textPrimary} font-semibold`}>₱2,450,000</span>
                                    </div>
                                    <div className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                        <span className={themeClasses.textSecondary}>Stock Turnover Rate</span>
                                        <span className="text-green-400 font-semibold flex items-center gap-1">
                                            <TrendingUp size={16} /> 6.2x
                                        </span>
                                    </div>
                                    <div className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                        <span className={themeClasses.textSecondary}>Stock Reorder Rate</span>
                                        <span className="text-green-400 font-semibold flex items-center gap-1">
                                            <TrendingUp size={16} /> 8.5%
                                        </span>
                                    </div>
                                    <div className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                        <span className={themeClasses.textSecondary}>Average Inventory Age</span>
                                        <span className={`${themeClasses.textPrimary} font-semibold`}>45 days</span>
                                    </div>
                                </div>

                                {/* Charts */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Top 5 Most Used Items
                                        </div>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <BarChart data={[
                                                { name: 'Weather Sensors', usage: 145 },
                                                { name: 'Rain Gauges', usage: 128 },
                                                { name: 'Temperature Probes', usage: 112 },
                                                { name: 'Wind Anemometers', usage: 98 },
                                                { name: 'Data Loggers', usage: 87 }
                                            ]} layout="vertical" isAnimationActive={false}>
                                                <CartesianGrid strokeDasharray="3 3" stroke={themeClasses.gridStroke} />
                                                <XAxis type="number" stroke={themeClasses.axisStroke} />
                                                <YAxis
                                                    dataKey="name"
                                                    type="category"
                                                    width={80}
                                                    stroke={themeClasses.axisStroke}
                                                    fontSize={12}
                                                />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Bar dataKey="usage" fill={themeClasses.chartPrimary} radius={[0, 4, 4, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Stock Value Trend (6 Months)
                                        </div>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <LineChart data={[
                                                { month: 'May', value: 2200 },
                                                { month: 'Jun', value: 2280 },
                                                { month: 'Jul', value: 2350 },
                                                { month: 'Aug', value: 2320 },
                                                { month: 'Sep', value: 2400 },
                                                { month: 'Oct', value: 2450 }
                                            ]} isAnimationActive={false}>
                                                <CartesianGrid strokeDasharray="3 3" stroke={themeClasses.gridStroke} />
                                                <XAxis dataKey="month" stroke={themeClasses.axisStroke} fontSize={12} />
                                                <YAxis stroke={themeClasses.axisStroke} fontSize={12} />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Line
                                                    type="monotone"
                                                    dataKey="value"
                                                    stroke={themeClasses.chartPrimary}
                                                    strokeWidth={2}
                                                    dot={{ fill: themeClasses.chartPrimary, strokeWidth: 2 }}
                                                    activeDot={{ r: 6, fill: themeClasses.chartPrimary }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Maintenance Tab */}
                        {activeTab === 'Maintenance' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { label: 'MTTR', value: '4.2 hours', color: themeClasses.textPrimary },
                                        { label: 'Equipment Uptime', value: '96.5%', color: 'text-green-400', trend: <TrendingUp size={16} /> },
                                        { label: 'Equipment Downtime', value: '12 hours', color: 'text-red-400', trend: <TrendingDown size={16} /> },
                                        { label: 'MTBF', value: '28 days', color: themeClasses.textPrimary }
                                    ].map((item, index) => (
                                        <div key={index} className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                            <span className={themeClasses.textSecondary}>{item.label}</span>
                                            <span className={`${item.color} font-semibold flex items-center gap-1`}>
                                                {item.trend}
                                                {item.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Real-Time Uptime/Downtime Trends
                                        </div>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <LineChart data={[
                                                { time: '00:00', uptime: 98.5 },
                                                { time: '04:00', uptime: 97.8 },
                                                { time: '08:00', uptime: 99.2 },
                                                { time: '12:00', uptime: 96.5 },
                                                { time: '16:00', uptime: 98.1 },
                                                { time: '20:00', uptime: 97.9 }
                                            ]} isAnimationActive={false}>
                                                <CartesianGrid strokeDasharray="3 3" stroke={themeClasses.gridStroke} />
                                                <XAxis dataKey="time" stroke={themeClasses.axisStroke} fontSize={12} />
                                                <YAxis stroke={themeClasses.axisStroke} fontSize={12} domain={[95, 100]} />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Line
                                                    type="monotone"
                                                    dataKey="uptime"
                                                    stroke={themeClasses.chartSecondary}
                                                    strokeWidth={2}
                                                    dot={{ fill: themeClasses.chartSecondary, strokeWidth: 2 }}
                                                    activeDot={{ r: 6, fill: themeClasses.chartSecondary }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Preventive vs Corrective
                                        </div>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <PieChart>
                                                <Pie
                                                    data={[
                                                        { name: 'Preventive', value: 70 },
                                                        { name: 'Corrective', value: 30 }
                                                    ]}
                                                    cx="50%"
                                                    cy="50%"
                                                    labelLine={false}
                                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    dataKey="value"
                                                    isAnimationActive={false}
                                                >
                                                    <Cell fill={themeClasses.chartSecondary} />
                                                    <Cell fill={themeClasses.chartTertiary} />
                                                </Pie>
                                                <Tooltip content={<CustomTooltip />} />
                                                <Legend content={renderLegend} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Finance Tab */}
                        {activeTab === 'Finance' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {[
                                        { label: 'Monthly Expenses', value: '₱145,000' },
                                        { label: 'Budget Utilization', value: '96.7%', color: 'text-green-400', trend: <TrendingUp size={16} /> },
                                        { label: 'vs Budget', value: '-8%', color: 'text-green-400' },
                                        { label: 'Outstanding Reimbursements', value: '₱23,500', color: 'text-yellow-400' },
                                        { label: 'Liquidation Completion', value: '92%', color: 'text-green-400' },
                                        { label: 'Cash Flow', value: '₱1,250,000' }
                                    ].map((item, index) => (
                                        <div key={index} className={`flex justify-between items-center p-3 rounded-lg ${themeClasses.cardBgSecondary}`}>
                                            <span className={`${themeClasses.textSecondary} text-sm`}>{item.label}</span>
                                            <span className={`${item.color || themeClasses.textPrimary} font-semibold flex items-center gap-1 text-sm`}>
                                                {item.trend}
                                                {item.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Expenses vs Budget (6 Months)
                                        </div>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <BarChart data={[
                                                { month: 'May', expenses: 138, budget: 150 },
                                                { month: 'Jun', expenses: 142, budget: 150 },
                                                { month: 'Jul', expenses: 135, budget: 150 },
                                                { month: 'Aug', expenses: 148, budget: 150 },
                                                { month: 'Sep', expenses: 140, budget: 150 },
                                                { month: 'Oct', expenses: 145, budget: 150 }
                                            ]} isAnimationActive={false}>
                                                <CartesianGrid strokeDasharray="3 3" stroke={themeClasses.gridStroke} />
                                                <XAxis dataKey="month" stroke={themeClasses.axisStroke} fontSize={12} />
                                                <YAxis stroke={themeClasses.axisStroke} fontSize={12} />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Legend content={renderLegend} />
                                                <Bar dataKey="expenses" fill={themeClasses.chartQuaternary} name="Expenses" radius={[2, 2, 0, 0]} />
                                                <Bar dataKey="budget" fill={themeClasses.chartQuinary} name="Budget" radius={[2, 2, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <div>
                                        <div className={`text-sm font-semibold ${themeClasses.textSecondary} mb-3`}>
                                            Liquidation Completion Rate
                                        </div>
                                        <ResponsiveContainer width="100%" height={150}>
                                            <LineChart data={[
                                                { month: 'May', rate: 88 },
                                                { month: 'Jun', rate: 90 },
                                                { month: 'Jul', rate: 87 },
                                                { month: 'Aug', rate: 91 },
                                                { month: 'Sep', rate: 89 },
                                                { month: 'Oct', rate: 92 }
                                            ]} isAnimationActive={false}>
                                                <CartesianGrid strokeDasharray="3 3" stroke={themeClasses.gridStroke} />
                                                <XAxis dataKey="month" stroke={themeClasses.axisStroke} fontSize={12} />
                                                <YAxis stroke={themeClasses.axisStroke} domain={[80, 100]} fontSize={12} />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Line
                                                    type="monotone"
                                                    dataKey="rate"
                                                    stroke="#a855f7"
                                                    strokeWidth={2}
                                                    dot={{ fill: '#a855f7', strokeWidth: 2 }}
                                                    activeDot={{ r: 6, fill: '#a855f7' }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Notifications Center & Missing Items Alert */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Notifications */}
                <div className={`lg:col-span-2 ${themeClasses.cardBg} rounded-xl p-4 sm:p-6 shadow-lg border ${themeClasses.border} transition-colors`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                        <h2 className={`text-lg sm:text-xl font-bold ${themeClasses.textPrimary} flex items-center gap-2 transition-colors`}>
                            <Bell size={20} />
                            Notifications Center
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {['All', 'Inventory', 'Maintenance', 'Financial'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setNotificationFilter(filter)}
                                    className={`px-3 py-1 rounded-lg text-sm transition-all ${notificationFilter === filter
                                        ? `${themeClasses.activeNotificationFilter} text-white shadow-sm`
                                        : `${themeClasses.cardBgTertiary} ${themeClasses.textSecondary} ${themeClasses.hoverSecondary}`
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {filteredNotifications.map((notif, i) => (
                            <div
                                key={i}
                                className={`rounded-lg p-3 sm:p-4 transition-all ${themeClasses.cardBgSecondary} ${themeClasses.hover} border ${themeClasses.border}`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${notif.type === 'Inventory' ? themeClasses.badgeInventory :
                                                notif.type === 'Maintenance' ? themeClasses.badgeMaintenance :
                                                    themeClasses.badgeFinancial
                                                } text-white`}>
                                                {notif.type}
                                            </span>
                                            <span className={`text-xs ${themeClasses.textTertiary}`}>{notif.time}</span>
                                        </div>
                                        <p className={`${themeClasses.textPrimary} text-sm`}>{notif.message}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Missing Items Alert */}
                <div className={`rounded-xl p-4 sm:p-6 shadow-lg border transition-colors ${themeClasses.alertBg} ${themeClasses.alertBorder}`}>
                    <h3 className={`text-lg sm:text-xl font-bold ${themeClasses.textPrimary} mb-4 flex items-center gap-2 transition-colors`}>
                        <AlertTriangle className="text-red-400" size={24} />
                        Missing Items Alert
                    </h3>
                    <div className="text-3xl sm:text-4xl font-bold text-red-400 mb-4">2</div>
                    <p className={`${themeClasses.textSecondary} text-sm mb-4`}>
                        Items with discrepancy between physical count and digital record
                    </p>
                    <button className={`w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors shadow-sm`}>
                        View Details
                    </button>
                </div>
            </div>

            {/* Live IoT Status Map */}
            <div className={`${themeClasses.cardBg} rounded-xl p-4 sm:p-6 shadow-lg border ${themeClasses.border} transition-colors`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                    <h2 className={`text-lg sm:text-xl font-bold ${themeClasses.textPrimary} flex items-center gap-2 transition-colors`}>
                        <MapPin size={20} />
                        Live IoT Status Map
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {['All', 'online', 'offline', 'warning'].map(filter => (
                            <button
                                key={filter}
                                onClick={() => setIotFilter(filter)}
                                className={`px-3 py-1 rounded-lg text-sm transition-all capitalize ${iotFilter === filter
                                    ? `${themeClasses.activeIotFilter} text-white shadow-sm`
                                    : `${themeClasses.cardBgTertiary} ${themeClasses.textSecondary} ${themeClasses.hoverSecondary}`
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Map Placeholder */}
                    <div className={`lg:col-span-2 rounded-lg h-80 sm:h-96 relative overflow-hidden border ${themeClasses.border} ${themeClasses.cardBgSecondary}`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <MapPin size={48} className={`${themeClasses.textTertiary} mx-auto mb-2`} />
                                <p className={`${themeClasses.textSecondary}`}>Map Integration (Mapbox)</p>
                                <p className={`text-xs ${themeClasses.textTertiary} mt-2`}>Device markers will appear here</p>
                            </div>
                        </div>
                        {/* Device Markers Simulation */}
                        <div className="absolute inset-0 p-4 sm:p-8">
                            {filteredDevices.map((device, i) => (
                                <button
                                    key={device.id}
                                    onClick={() => setSelectedDevice(device)}
                                    className={`absolute w-4 h-4 rounded-full cursor-pointer transition-all hover:scale-150 shadow-lg ${device.status === 'online' ? 'bg-green-500 hover:bg-green-400' :
                                        device.status === 'offline' ? 'bg-red-500 hover:bg-red-400' :
                                            'bg-yellow-500 hover:bg-yellow-400'
                                        }`}
                                    style={{
                                        left: `${20 + i * 15}%`,
                                        top: `${30 + i * 10}%`,
                                    }}
                                    title={`${device.name} - ${device.status}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Device Details Panel */}
                    <div className={`rounded-lg p-4 border ${themeClasses.border} ${themeClasses.cardBgSecondary} transition-colors`}>
                        {selectedDevice ? (
                            <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                    <h3 className={`text-lg font-bold ${themeClasses.textPrimary}`}>Device Details</h3>
                                    <button
                                        onClick={() => setSelectedDevice(null)}
                                        className={`${themeClasses.textTertiary} hover:text-red-400 transition-colors`}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                                <div className="space-y-2 text-sm">
                                    {[
                                        { label: 'Device ID', value: selectedDevice.id, mono: true },
                                        { label: 'Name', value: selectedDevice.name },
                                        { label: 'Location', value: selectedDevice.location },
                                        { label: 'Sensor Type', value: 'Weather Monitoring v2.1' },
                                        { label: 'Firmware Version', value: 'v3.2.1', mono: true },
                                        { label: 'Status', value: selectedDevice.status, status: true },
                                        { label: 'Last Update', value: selectedDevice.status === 'online' ? '2 mins ago' : '3 hours ago' },
                                        { label: 'Linked Work Order', value: selectedDevice.status === 'offline' ? 'WO-2024-045' : 'None', link: true }
                                    ].map((item, index) => (
                                        <div key={index}>
                                            <div className={`${themeClasses.textTertiary} text-xs`}>{item.label}</div>
                                            <div className={`${themeClasses.textPrimary} ${item.mono ? 'font-mono' : ''} ${item.status ? `font-semibold capitalize ${selectedDevice.status === 'online' ? 'text-green-400' :
                                                selectedDevice.status === 'offline' ? 'text-red-400' :
                                                    'text-yellow-400'
                                                }` : ''
                                                } ${item.link ? 'text-blue-400 hover:underline cursor-pointer' : ''}`}>
                                                {item.status && (
                                                    selectedDevice.status === 'online' ?
                                                        <Wifi className="inline mr-1" size={14} /> :
                                                        <WifiOff className="inline mr-1" size={14} />
                                                )}
                                                {item.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className={`flex items-center justify-center h-full ${themeClasses.textTertiary} text-center py-8`}>
                                <div>
                                    <Filter size={32} className="mx-auto mb-2 opacity-50" />
                                    <p className="text-sm">Select a device on the map to view details</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;