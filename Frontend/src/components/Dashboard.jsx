import React, { useState, useEffect } from 'react';
import {
    Home, BarChart3, Bell, Zap, Clock, Package, DollarSign,
    TrendingUp, TrendingDown, AlertTriangle, CheckCircle,
    PlusCircle, FileText, ArrowRightLeft, Settings, Activity,
    Users, ShoppingCart, Archive, AlertCircle, Calendar,
    MapPin, Eye, Download, RefreshCw, Filter
} from 'lucide-react';

const Dashboard = ({ inventoryData = [], ordersData = [], userData = [] }) => {
    // State for dashboard data
    const [dashboardData, setDashboardData] = useState({
        metrics: {},
        analytics: {},
        alerts: [],
        recentActivities: [],
        quickActions: []
    });

    // Calculate dashboard metrics
    useEffect(() => {
        calculateMetrics();
    }, [inventoryData, ordersData, userData]);

    const calculateMetrics = () => {
        // Overview Metrics
        const totalAssets = inventoryData.length;
        const totalInventoryValue = inventoryData.reduce((sum, item) => sum + (item.price * item.stock), 0);
        const lowStockAlerts = inventoryData.filter(item => item.stock < item.minStock).length;
        const pendingOrders = ordersData.filter(order => order.status === 'pending').length;
        const monthlyRevenue = ordersData
            .filter(order => {
                const orderDate = new Date(order.date);
                const currentMonth = new Date().getMonth();
                const currentYear = new Date().getFullYear();
                return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
            })
            .reduce((sum, order) => sum + order.total, 0);

        // Analytics Data
        const inventoryTurnover = calculateTurnoverRate(inventoryData);
        const topMovingItems = getTopMovingItems(inventoryData);
        const salesTrends = getSalesTrends(ordersData);
        const purchaseTrends = getPurchaseTrends(ordersData);
        const profitMargin = calculateProfitMargin(inventoryData, ordersData);

        // Alerts & Notifications
        const criticalStockLevels = inventoryData.filter(item => item.stock <= 5);
        const pendingApprovals = ordersData.filter(order => order.status === 'pending_approval');
        const overdueLiquidations = getOverdueItems(inventoryData);
        const systemNotifications = getSystemNotifications();
        const workflowAlerts = getWorkflowAlerts();

        // Recent Activities
        const latestTransactions = getLatestTransactions(ordersData);
        const recentUserActions = getRecentUserActions(userData);
        const systemChanges = getSystemChanges();
        const approvalHistory = getApprovalHistory();

        setDashboardData({
            metrics: {
                totalAssets,
                totalInventoryValue,
                lowStockAlerts,
                pendingOrders,
                monthlyRevenue
            },
            analytics: {
                inventoryTurnover,
                topMovingItems,
                salesTrends,
                purchaseTrends,
                profitMargin
            },
            alerts: {
                criticalStockLevels,
                pendingApprovals,
                overdueLiquidations,
                systemNotifications,
                workflowAlerts
            },
            recentActivities: {
                latestTransactions,
                recentUserActions,
                systemChanges,
                approvalHistory
            }
        });
    };

    // Helper functions for calculations
    const calculateTurnoverRate = (items) => {
        if (!items.length) return 0;
        const totalSold = items.reduce((sum, item) => sum + (item.sold || 0), 0);
        const totalStock = items.reduce((sum, item) => sum + item.stock, 0);
        return totalStock > 0 ? (totalSold / totalStock) * 100 : 0;
    };

    const getTopMovingItems = (items) => {
        return items
            .sort((a, b) => (b.sold || 0) - (a.sold || 0))
            .slice(0, 5)
            .map(item => ({
                name: item.name,
                sold: item.sold || 0,
                revenue: (item.sold || 0) * item.price
            }));
    };

    const getSalesTrends = (orders) => {
        const trends = {};
        orders.forEach(order => {
            const date = new Date(order.date).toLocaleDateString();
            if (!trends[date]) trends[date] = 0;
            trends[date] += order.total;
        });
        return Object.entries(trends).slice(-7);
    };

    const getPurchaseTrends = (orders) => {
        const trends = {};
        orders.forEach(order => {
            const date = new Date(order.date).toLocaleDateString();
            if (!trends[date]) trends[date] = 0;
            trends[date] += 1;
        });
        return Object.entries(trends).slice(-7);
    };

    const calculateProfitMargin = (items, orders) => {
        const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
        const totalCost = items.reduce((sum, item) => sum + (item.cost * item.stock), 0);
        return totalRevenue > 0 ? ((totalRevenue - totalCost) / totalRevenue) * 100 : 0;
    };

    const getOverdueItems = (items) => {
        const today = new Date();
        return items.filter(item => new Date(item.expiryDate) < today);
    };

    const getSystemNotifications = () => {
        return [
            { type: 'info', message: 'System backup completed successfully', time: '2 hours ago' },
            { type: 'warning', message: 'Database optimization scheduled for tonight', time: '4 hours ago' },
            { type: 'success', message: 'New security patch applied', time: '1 day ago' }
        ];
    };

    const getWorkflowAlerts = () => {
        return [
            { type: 'urgent', message: 'Purchase order PO-2024-001 requires approval', time: '30 min ago' },
            { type: 'warning', message: 'Stock adjustment pending review', time: '2 hours ago' },
            { type: 'info', message: 'New supplier registration pending', time: '1 day ago' }
        ];
    };

    const getLatestTransactions = (orders) => {
        return orders
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5)
            .map(order => ({
                id: order.id,
                type: order.type,
                amount: order.total,
                date: order.date,
                status: order.status
            }));
    };

    const getRecentUserActions = (users) => {
        return [
            { user: 'John Doe', action: 'Created purchase order PO-2024-001', time: '30 min ago' },
            { user: 'Jane Smith', action: 'Updated inventory for Item-123', time: '1 hour ago' },
            { user: 'Mike Johnson', action: 'Approved liquidation request', time: '2 hours ago' }
        ];
    };

    const getSystemChanges = () => {
        return [
            { change: 'Updated pricing for 15 items', time: '1 hour ago' },
            { change: 'Added new supplier information', time: '3 hours ago' },
            { change: 'Modified reorder levels', time: '5 hours ago' }
        ];
    };

    const getApprovalHistory = () => {
        return [
            { request: 'Purchase Order PO-2024-001', approver: 'Manager A', status: 'Approved', time: '2 hours ago' },
            { request: 'Stock Adjustment SA-2024-005', approver: 'Supervisor B', status: 'Rejected', time: '1 day ago' },
            { request: 'Liquidation Request LR-2024-003', approver: 'Director C', status: 'Approved', time: '2 days ago' }
        ];
    };

    // Quick action handlers
    const handleQuickAction = (action) => {
        console.log(`Quick action triggered: ${action}`);
        // Implement actual action handlers here
    };

    // Metric Card Component
    const MetricCard = ({ title, value, icon, color, trend }) => (
        <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 ${color}`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{title}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{value}</p>
                    {trend && (
                        <p className={`text-sm ${trend > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-full ${color.replace('border', 'bg').replace('500', '100')} dark:${color.replace('border', 'bg').replace('500', '900')}`}>
                    {icon}
                </div>
            </div>
        </div>
    );

    // Chart Component
    const Chart = ({ data, title, type }) => (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-4">{title}</h3>
            <div className="h-64">
                {type === 'bar' ? (
                    <div className="flex items-end space-x-2 h-full">
                        {data.map((item, index) => (
                            <div key={index} className="flex-1">
                                <div 
                                    className="bg-blue-500 dark:bg-blue-400 w-full transition-all duration-300 hover:bg-blue-600 dark:hover:bg-blue-300"
                                    style={{ height: `${(item.value / Math.max(...data.map(d => d.value))) * 100}%` }}
                                />
                                <p className="text-xs text-center mt-1 text-gray-900 dark:text-gray-300">{item.label}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-2">
                        {data.map((item, index) => (
                            <div key={index} className="flex justify-between items-center">
                                <span className="text-sm text-gray-900 dark:text-gray-300">{item.name}</span>
                                <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">{item.value}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    // Alert Component
    const AlertItem = ({ alert, type }) => {
        const alertColors = {
            critical: 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900 dark:border-red-400 dark:text-red-200',
            warning: 'bg-yellow-100 border-yellow-500 text-yellow-700 dark:bg-yellow-900 dark:border-yellow-400 dark:text-yellow-200',
            info: 'bg-blue-100 border-blue-500 text-blue-700 dark:bg-blue-900 dark:border-blue-400 dark:text-blue-200',
            success: 'bg-green-100 border-green-500 text-green-700 dark:bg-green-900 dark:border-green-400 dark:text-green-200'
        };

        const iconColors = {
            critical: 'text-red-500 dark:text-red-400',
            warning: 'text-yellow-500 dark:text-yellow-400',
            info: 'text-blue-500 dark:text-blue-400',
            success: 'text-green-500 dark:text-green-400'
        };

        const textColors = {
            critical: 'text-red-700 dark:text-red-200',
            warning: 'text-yellow-700 dark:text-yellow-200',
            info: 'text-blue-700 dark:text-blue-200',
            success: 'text-green-700 dark:text-green-200'
        };

        const timeColors = {
            critical: 'text-red-500 dark:text-red-400',
            warning: 'text-yellow-500 dark:text-yellow-400',
            info: 'text-blue-500 dark:text-blue-400',
            success: 'text-green-500 dark:text-green-400'
        };

        return (
            <div className={`p-4 rounded-lg border-l-4 ${alertColors[type]}`}>
                <div className="flex items-center">
                    <AlertCircle className={`w-5 h-5 mr-2 ${iconColors[type]}`} />
                    <span className={`font-medium ${textColors[type]}`}>{alert.message || alert}</span>
                </div>
                {alert.time && <p className={`text-sm mt-1 ${timeColors[type]}`}>{alert.time}</p>}
            </div>
        );
    };

    // Quick Action Button
    const QuickActionButton = ({ icon, label, onClick, color }) => (
        <button
            onClick={() => handleQuickAction(label)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-white ${color} hover:opacity-90 dark:hover:opacity-80 transition-opacity`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                    <Home className="w-8 h-8 mr-2 dark:text-gray-400" />
                    🏠 Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Comprehensive inventory management overview</p>
            </div>

                {/* Overview Metrics */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <BarChart3 className="w-6 h-6 mr-2 dark:text-gray-400" />
                        📊 Overview Metrics
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <MetricCard
                            title="Total Assets Count"
                            value={dashboardData.metrics.totalAssets || 0}
                            icon={<Package className="w-6 h-6" />}
                            color="border-blue-500"
                        />
                        <MetricCard
                            title="Total Inventory Value"
                            value={`$${(dashboardData.metrics.totalInventoryValue || 0).toLocaleString()}`}
                            icon={<DollarSign className="w-6 h-6" />}
                            color="border-green-500"
                        />
                        <MetricCard
                            title="Low Stock Alerts"
                            value={dashboardData.metrics.lowStockAlerts || 0}
                            icon={<AlertTriangle className="w-6 h-6" />}
                            color="border-red-500"
                        />
                        <MetricCard
                            title="Pending Orders"
                            value={dashboardData.metrics.pendingOrders || 0}
                            icon={<ShoppingCart className="w-6 h-6" />}
                            color="border-yellow-500"
                        />
                        <MetricCard
                            title="Monthly Revenue"
                            value={`$${(dashboardData.metrics.monthlyRevenue || 0).toLocaleString()}`}
                            icon={<TrendingUp className="w-6 h-6" />}
                            color="border-purple-500"
                        />
                    </div>
                </section>

                {/* Analytics Widgets */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-200 mb-4 flex items-center">
                        <TrendingUp className="w-6 h-6 mr-2 dark:text-gray-400" />
                        📈 Analytics Widgets
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Chart
                            title="Inventory Turnover Rate"
                            data={[{ label: 'Rate', value: dashboardData.analytics.inventoryTurnover || 0 }]}
                            type="bar"
                        />
                        <Chart
                            title="Top Moving Items"
                            data={dashboardData.analytics.topMovingItems || []}
                            type="list"
                        />
                        <Chart
                            title="Sales Trends"
                            data={dashboardData.analytics.salesTrends || []}
                            type="bar"
                        />
                        <Chart
                            title="Purchase Trends"
                            data={dashboardData.analytics.purchaseTrends || []}
                            type="bar"
                        />
                    </div>
                </section>

                {/* Alerts & Notifications */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <Bell className="w-6 h-6 mr-2 dark:text-gray-400" />
                        🔔 Alerts & Notifications
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-4">System Notifications</h3>
                    <div className="space-y-3">
                        {dashboardData.alerts.systemNotifications.map((notification, index) => (
                            <AlertItem key={index} alert={notification} type={notification.type} />
                        ))}
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-4">Workflow Alerts</h3>
                    <div className="space-y-3">
                        {dashboardData.alerts.workflowAlerts.map((alert, index) => (
                            <AlertItem key={index} alert={alert} type={alert.type} />
                        ))}
                    </div>
                </div>
                    </div>
                </section>

                {/* Recent Activities */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <Activity className="w-6 h-6 mr-2 dark:text-gray-400" />
                        📋 Recent Activities
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-4">Latest Transactions</h3>
                    <div className="space-y-3">
                        {dashboardData.recentActivities.latestTransactions.map((transaction, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                                <span className="text-sm text-gray-900 dark:text-gray-300">{transaction.type} #{transaction.id}</span>
                                <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">${transaction.amount}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-4">Recent User Actions</h3>
                    <div className="space-y-3">
                        {dashboardData.recentActivities.recentUserActions.map((action, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                                <span className="text-sm text-gray-900 dark:text-gray-300">{action.user}</span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">{action.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-200 mb-4 flex items-center">
                    <Zap className="w-6 h-6 mr-2 dark:text-gray-400" />
                    ⚡ Quick Actions
                </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <QuickActionButton icon={<PlusCircle className="w-5 h-5" />} label="New Purchase Order" color="bg-blue-600" />
                        <QuickActionButton icon={<FileText className="w-5 h-5" />} label="Create Inventory Report" color="bg-green-600" />
                        <QuickActionButton icon={<Users className="w-5 h-5" />} label="Manage Users" color="bg-purple-600" />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
