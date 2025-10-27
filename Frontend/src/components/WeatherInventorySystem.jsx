import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Sun, Cloud, CloudRain, CloudSnow, Eye,
    Package, TrendingUp, TrendingDown, AlertTriangle,
    Search, Filter, Plus, MoreVertical, Bell,
    Home, BarChart3, Settings as SettingsIcon, Users, LogOut
} from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

import SuppliersManagement from './SuppliersManagement';
import LiquidationForm from './LiquidationForm';
import ReimbursementForm from './ReimbursementForm';
import CashAdvanceForm from './CashAdvanceForm';
import PurchaseOrderForm from './PurchaseOrderForm';
import PurchaseOrders from './PurchaseOrders';
import UserManagement from './UserManagement';
import Settings from './Settings';

const WeatherInventorySystem = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchTerm, setSearchTerm] = useState('');
    const [sidebarMinimized, setSidebarMinimized] = useState(false);
    const [formsDropdownOpen, setFormsDropdownOpen] = useState(false);
    const [inventoryData, setInventoryData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [theme, setTheme] = useTheme();
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        model: '',
        description: '',
        category: '',
        cabinet: '',
        stock: 0,
        reorderPoint: 0,
        supplier: '',
        weather: 'sunny',
        demand: 'warm',
        deploymentDate: '',
        retirementDate: '',
        image: '📦'
    });

    const [highlightActive, setHighlightActive] = useState(false);

    // Alerts and Notifications data
    const alerts = {
        urgent: ["Anemometer WTH-012 offline >24hrs"],
        upcomingMaintenance: {
            calibrationsDue: 5,
            batteryReplacementsOverdue: 2,
        },
        systemNotifications: [
            { message: "Equipment health below 85%", type: "critical", time: "2 hours ago" },
            { message: "Maintenance due exceeds 20 devices", type: "warning", time: "1 day ago" },
            { message: "New supplier added: TechCorp Inc.", type: "info", time: "3 days ago" },
        ],
        workflowAlerts: [
            { message: "Purchase order #1234 approved", type: "success", time: "5 hours ago" },
            { message: "Asset WTH-045 requires calibration", type: "warning", time: "1 week ago" },
        ],
    };

    const dashboardRef = useRef(null);
    const assetsRef = useRef(null);
    const suppliersRef = useRef(null);
    const formsRef = useRef(null);
    const purchaseOrdersRef = useRef(null);
    const usersRef = useRef(null);
    const settingsRef = useRef(null);

    const navItems = ['dashboard', 'asset', 'suppliers', 'forms', 'purchaseOrders', 'userManagement', 'settings'];
    const navRefs = [dashboardRef, assetsRef, suppliersRef, formsRef, purchaseOrdersRef, usersRef, settingsRef];
    const [focusedIndex, setFocusedIndex] = useState(navItems.indexOf(activeTab));

    const handleLogoClick = () => {
        if (sidebarMinimized) {
            setSidebarMinimized(false);
        }

        setHighlightActive(true);
        setTimeout(() => setHighlightActive(false), 1500);

        // Open Forms dropdown if applicable
        if (activeTab === 'forms' || activeTab.startsWith('form')) {
            setFormsDropdownOpen(true);
        }

        // Scroll to active nav item after transition
        setTimeout(() => {
            const activeIndex = navItems.indexOf(activeTab);
            const activeRef = navRefs[activeIndex];
            if (activeRef && activeRef.current) {
                activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 300); // Delay for sidebar expansion transition
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setFocusedIndex((prev) => (prev + 1) % navItems.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setFocusedIndex((prev) => (prev - 1 + navItems.length) % navItems.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                navRefs[focusedIndex].current.click();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [focusedIndex, navRefs]);

    useEffect(() => {
        if (navRefs[focusedIndex] && navRefs[focusedIndex].current) {
            navRefs[focusedIndex].current.focus();
        }
    }, [focusedIndex, navRefs]);

    useEffect(() => {
        const fetchAssets = async () => {
            setLoading(true);
            try {
                const response = await fetch('http://127.0.0.1:8000/api/v1/assets');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setInventoryData(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAssets();
    }, []);



    // Weather condition functions
    const getWeatherIcon = (weather) => {
        switch (weather) {
            case 'sunny': return <Sun className="w-6 h-6 text-yellow-500" />;
            case 'partly-cloudy': return <Sun className="w-6 h-6 text-yellow-400" />;
            case 'cloudy': return <Cloud className="w-6 h-6 text-gray-500" />;
            case 'rainy': return <CloudRain className="w-6 h-6 text-blue-500" />;
            case 'stormy': return <CloudSnow className="w-6 h-6 text-red-500" />;
            case 'foggy': return <Eye className="w-6 h-6 text-gray-400 opacity-50" />;
            default: return <Cloud className="w-6 h-6 text-gray-500" />;
        }
    };

    const getWeatherBg = (weather) => {
        switch (weather) {
            case 'sunny': return 'bg-gradient-to-br from-yellow-200 to-orange-300';
            case 'partly-cloudy': return 'bg-gradient-to-br from-blue-200 to-yellow-200';
            case 'cloudy': return 'bg-gradient-to-br from-gray-200 to-blue-200';
            case 'rainy': return 'bg-gradient-to-br from-blue-300 to-gray-400';
            case 'stormy': return 'bg-gradient-to-br from-gray-600 to-red-400';
            case 'foggy': return 'bg-gradient-to-br from-gray-300 to-gray-400 opacity-70';
            default: return 'bg-gray-100';
        }
    };

    const getTemperatureColor = (demand) => {
        switch (demand) {
            case 'hot': return 'text-red-500';
            case 'warm': return 'text-orange-500';
            case 'cold': return 'text-blue-500';
            case 'freezing': return 'text-blue-700';
            default: return 'text-gray-500';
        }
    };

    const WeatherCard = ({ item }) => (
        <div className={`${getWeatherBg(item.weather)} p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
            {/* Weather particles animation */}
            <div className="absolute inset-0 pointer-events-none">
                {item.weather === 'rainy' && (
                    <div className="absolute inset-0">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-px h-4 bg-blue-400 opacity-60 animate-pulse"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 2}s`
                                }}
                            />
                        ))}
                    </div>
                )}
                {item.weather === 'stormy' && (
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black opacity-20 animate-pulse" />
                )}
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="text-4xl mb-2">{item.image}</div>
                    <div className="flex items-center space-x-2">
                        {getWeatherIcon(item.weather)}
                        <MoreVertical className="w-5 h-5 text-gray-600" />
                    </div>
                </div>

                <h3 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{item.category}</p>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Stock Level</span>
                        <span className="font-bold text-lg">{item.stock}</span>
                    </div>

                    <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                        <div
                            className="bg-white h-2 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(item.stock, 100)}%` }}
                        />
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">Demand</span>
                        <span className={`font-semibold ${getTemperatureColor(item.demand)} flex items-center`}>
                            {item.demand === 'hot' && <TrendingUp className="w-4 h-4 mr-1" />}
                            {item.demand === 'cold' && <TrendingDown className="w-4 h-4 mr-1" />}
                            {item.demand}
                        </span>
                    </div>
                </div>

                {item.stock <= item.reorderPoint && (
                    <div className="mt-3 flex items-center space-x-2 text-red-600">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-medium">Reorder Alert</span>
                    </div>
                )}
            </div>
        </div>
    );

    const WehloDashboard = () => {
        // Sample static data for the dashboard
        const summaryStats = {
            totalActiveAssets: 247,
            weather: 112,
            hydromet: 85,
            env: 50,
            equipmentHealthPercent: 92,
            dueForMaintenance: 15,
            missingDamaged: 3,
        };

        const alerts = {
            urgent: ["Anemometer WTH-012 offline >24hrs"],
            upcomingMaintenance: {
                calibrationsDue: 5,
                batteryReplacementsOverdue: 2,
            },
        };

        const equipmentHealthTrends = {
            dataPoints: [
                { month: "Jan", operational: 90, maintenance: 5, downtime: 5 },
                { month: "Feb", operational: 91, maintenance: 4, downtime: 5 },
                { month: "Mar", operational: 93, maintenance: 3, downtime: 4 },
                { month: "Apr", operational: 92, maintenance: 4, downtime: 4 },
                { month: "May", operational: 94, maintenance: 3, downtime: 3 },
                { month: "Jun", operational: 92, maintenance: 4, downtime: 4 },
            ],
            topFaultyDevices: [
                { id: "HYD-008", type: "Water Level Sensor", repairs: 3 },
                { id: "WTH-045", type: "Anemometer", issue: "Calibration drift" },
            ],
        };

        const maintenanceActivity = {
            recentWorkOrders: [
                { date: "2024-06-05", assetId: "WTH-101", issue: "Battery replaced", status: "Completed" },
                { date: "2024-06-03", assetId: "ENV-205", issue: "Soil sensor recalibrated", status: "Pending" },
            ],
            avgRepairTime: 2.3,
            benchmarkRepairTime: 3,
        };

        // Compute dynamic inventory highlights
        const mostDeployedEquipment = (() => {
            if (inventoryData.length === 0) return "N/A";
            const maxStockItem = inventoryData.reduce((maxItem, item) => (item.stock > (maxItem && maxItem.stock ? maxItem.stock : 0) ? item : maxItem), inventoryData[0]);
            return maxStockItem ? `${maxStockItem.name} (${maxStockItem.stock} units)` : "N/A";
        })();

        const oldestActiveDevice = (() => {
            if (inventoryData.length === 0) return "N/A";
            // Filter devices with deploymentDate and stock > 0 (active)
            const activeDevices = inventoryData.filter(item => item.deploymentDate && item.stock > 0);
            if (activeDevices.length === 0) return "N/A";
            const oldestDevice = activeDevices.reduce((oldest, item) => (new Date(item.deploymentDate) < new Date(oldest.deploymentDate) ? item : oldest), activeDevices[0]);
            return `${oldestDevice.name} (Deployed: ${oldestDevice.deploymentDate})`;
        })();

        const nextRetirementDue = (() => {
            if (inventoryData.length === 0) return "N/A";
            // Filter devices with retirementDate in the future
            const now = new Date();
            const upcomingRetirements = inventoryData.filter(item => item.retirementDate && new Date(item.retirementDate) > now);
            if (upcomingRetirements.length === 0) return "N/A";
            const nextRetirement = upcomingRetirements.reduce((next, item) => (new Date(item.retirementDate) < new Date(next.retirementDate) ? item : next), upcomingRetirements[0]);
            return `${nextRetirement.name} (EOL: ${nextRetirement.retirementDate})`;
        })();

        const inventoryHighlights = {
            mostDeployedEquipment,
            oldestActiveDevice,
            nextRetirementDue,
        };

        // Simple line chart for Equipment Health Trends using SVG
        const EquipmentHealthChart = () => {
            const maxOperational = 100;
            const width = 300;
            const height = 100;
            const padding = 30;

            // Calculate points for operational line
            const pointsOperational = equipmentHealthTrends.dataPoints.map((point, i) => {
                const x = padding + (i * (width - padding * 2)) / (equipmentHealthTrends.dataPoints.length - 1);
                const y = height - (point.operational / maxOperational) * (height - padding);
                return [x, y];
            });

            // Calculate points for maintenance line
            const pointsMaintenance = equipmentHealthTrends.dataPoints.map((point, i) => {
                const x = padding + (i * (width - padding * 2)) / (equipmentHealthTrends.dataPoints.length - 1);
                const y = height - (point.maintenance / maxOperational) * (height - padding);
                return [x, y];
            });

            // Calculate points for downtime line
            const pointsDowntime = equipmentHealthTrends.dataPoints.map((point, i) => {
                const x = padding + (i * (width - padding * 2)) / (equipmentHealthTrends.dataPoints.length - 1);
                const y = height - (point.downtime / maxOperational) * (height - padding);
                return [x, y];
            });

            // Helper to create SVG path string from points
            const createPath = (points) => {
                return points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
            };

            return (
                <svg width={width} height={height} className="bg-white rounded shadow p-2">
                    {/* Axes */}
                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#ccc" />
                    <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#ccc" />

                    {/* Operational line */}
                    <path d={createPath(pointsOperational)} fill="none" stroke="green" strokeWidth="2" />
                    {/* Maintenance line */}
                    <path d={createPath(pointsMaintenance)} fill="none" stroke="orange" strokeWidth="2" />
                    {/* Downtime line */}
                    <path d={createPath(pointsDowntime)} fill="none" stroke="red" strokeWidth="2" />

                    {/* Legend */}
                    <rect x={width - 110} y={padding} width={10} height={10} fill="green" />
                    <text x={width - 95} y={padding + 10} fontSize="10">Operational</text>
                    <rect x={width - 110} y={padding + 15} width={10} height={10} fill="orange" />
                    <text x={width - 95} y={padding + 25} fontSize="10">Maintenance</text>
                    <rect x={width - 110} y={padding + 30} width={10} height={10} fill="red" />
                    <text x={width - 95} y={padding + 40} fontSize="10">Downtime</text>
                </svg>
            );
        };

        const SummaryCard = ({ title, value, description, alertMessage, alertCondition, valueClassName, icon, cardColor }) => (
            <div className={`bg-gradient-to-br ${cardColor || 'from-blue-50 to-blue-100'} p-6 rounded-2xl shadow-xl flex-1 min-w-[280px] border border-white border-opacity-20`}>
                <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${cardColor?.includes('blue') ? 'bg-blue-500' : cardColor?.includes('green') ? 'bg-green-500' : cardColor?.includes('yellow') ? 'bg-yellow-500' : cardColor?.includes('red') ? 'bg-red-500' : 'bg-purple-500'} bg-opacity-20`}>
                        {icon}
                    </div>
                    {alertCondition && (
                        <div className="flex items-center space-x-1 bg-red-100 px-2 py-1 rounded-full">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                            <span className="text-xs font-medium text-red-600">Alert</span>
                        </div>
                    )}
                </div>

                <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-700 leading-tight">{title}</h3>

                    <div className="flex items-baseline space-x-2">
                        <span className={`text-4xl font-bold ${valueClassName || 'text-gray-800'}`}>
                            {typeof value === 'string' && value.includes('%') ? value.replace('%', '') : value}
                        </span>
                        {typeof value === 'string' && value.includes('%') && (
                            <span className="text-xl font-medium text-gray-600">%</span>
                        )}
                    </div>

                    {description && (
                        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
                    )}

                    {alertCondition && alertMessage && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-700 font-medium">{alertMessage}</p>
                        </div>
                    )}
                </div>
            </div>
        );

        return (
            <div className="space-y-10 max-w-7xl mx-auto bg-gradient-to-b from-sky-200 to-cyan-100 p-8 rounded-xl shadow-lg">
                {/* 1. Summary Stats */}
                <section className="space-y-6">
                    {/* First Row - Total Active Assets (Full Width) */}
                    <SummaryCard
                        title="Total Active Assets"
                        value={summaryStats.totalActiveAssets}
                        description={`Weather: ${summaryStats.weather} | Hydromet: ${summaryStats.hydromet} | Env: ${summaryStats.env}`}
                        icon={<Package className="w-8 h-8 text-blue-600" />}
                        cardColor="from-blue-50 to-blue-100"
                        valueClassName="text-blue-600"
                        isExpanded={true}
                    />

                    {/* Second Row - Equipment Health, Due for Maintenance, Missing/Damaged in one row */}
                    <div className="flex flex-col lg:flex-row gap-6">
                        <SummaryCard
                            title="Equipment Health"
                            value={`${summaryStats.equipmentHealthPercent}`}
                            valueClassName={summaryStats.equipmentHealthPercent < 85 ? 'text-red-600' : 'text-green-600'}
                            alertCondition={summaryStats.equipmentHealthPercent < 85}
                            alertMessage="Equipment health below 85%"
                            description="Operational Status"
                            icon={<BarChart3 className="w-8 h-8 text-green-600" />}
                            cardColor="from-green-50 to-green-100"
                        />
                        <SummaryCard
                            title="Due for Maintenance"
                            value={summaryStats.dueForMaintenance}
                            valueClassName={summaryStats.dueForMaintenance > 20 ? 'text-red-600' : 'text-yellow-600'}
                            alertCondition={summaryStats.dueForMaintenance > 20}
                            alertMessage="Maintenance due exceeds 20 devices"
                            description="Devices requiring attention"
                            icon={<SettingsIcon className="w-8 h-8 text-yellow-600" />}
                            cardColor="from-yellow-50 to-yellow-100"
                        />
                        <SummaryCard
                            title="Missing/Damaged"
                            value={summaryStats.missingDamaged}
                            description="Items in last 30 days"
                            icon={<AlertTriangle className="w-8 h-8 text-red-600" />}
                            cardColor="from-red-50 to-red-100"
                            valueClassName="text-red-600"
                        />
                    </div>
                </section>

                {/* 2. Alerts & Notifications */}
                <section className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-6">Alerts & Notifications</h2>
                    <div>
                        <h3 className="font-semibold mb-3">Urgent Alerts</h3>
                        <ul className="list-disc list-inside mb-6 space-y-1">
                            {alerts.urgent.map((alert, idx) => (
                                <li key={idx} className="text-red-600">{alert}</li>
                            ))}
                        </ul>
                        <h3 className="font-semibold mb-3">Upcoming Maintenance</h3>
                        <ul className="list-disc list-inside space-y-1">
                            <li>{alerts.upcomingMaintenance.calibrationsDue} calibrations due this week</li>
                            <li>{alerts.upcomingMaintenance.batteryReplacementsOverdue} battery replacements overdue</li>
                        </ul>
                    </div>
                </section>

                {/* 3. Equipment Health Trends */}
                <section className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-6">Equipment Health Trends</h2>
                    <EquipmentHealthChart />
                    <div className="mt-6">
                        <h3 className="font-semibold mb-3">Top Faulty Devices:</h3>
                        <ol className="list-decimal list-inside space-y-1">
                            {equipmentHealthTrends.topFaultyDevices.map((device, idx) => (
                                <li key={idx}>
                                    {device.id} ({device.type}{device.repairs ? ` - ${device.repairs} repairs in 2024` : device.issue ? ` - ${device.issue}` : ''})
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* 4. Maintenance Activity */}
                <section className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-6">Maintenance Activity</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg shadow-md">
                            <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Asset ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Issue</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {maintenanceActivity.recentWorkOrders.map((order, idx) => (
                                    <tr key={idx} className="hover:bg-gray-100 transition-colors duration-200">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.assetId}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.issue}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">
                        Avg. Repair Time: {maintenanceActivity.avgRepairTime} days (Benchmark: &lt;{maintenanceActivity.benchmarkRepairTime} days)
                    </p>
                </section>

                {/* 5. Inventory Highlights */}
                <section className="bg-white p-8 rounded-lg shadow-md">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-semibold mb-3 text-blue-600">Most Deployed Equipment</h3>
                            <p className="text-gray-700">{inventoryHighlights.mostDeployedEquipment}</p>
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-semibold mb-3 text-blue-600">Oldest Active Device</h3>
                            <p className="text-gray-700">{inventoryHighlights.oldestActiveDevice}</p>
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-semibold mb-3 text-blue-600">Next Retirement Due</h3>
                            <p className="text-gray-700">{inventoryHighlights.nextRetirementDue}</p>
                        </div>
                    </div>
                </section>

                {/* 6. Quick Actions */}
                <section className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-6">Quick Actions</h2>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg shadow-md transition">
                            <Plus className="w-5 h-5" />
                            <span>Add New Asset</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg shadow-md transition">
                            <TrendingUp className="w-5 h-5" />
                            <span>Create Work Order</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg shadow-md transition">
                            <BarChart3 className="w-5 h-5" />
                            <span>Generate Report</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-lg shadow-md transition">
                            <SettingsIcon className="w-5 h-5" />
                            <span>Schedule Calibration</span>
                        </button>
                    </div>
                </section>
            </div>
        );
    };

    const Sidebar = () => {
        const inactiveClass = sidebarMinimized ? 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800';
        const paddingClass = sidebarMinimized ? 'px-3 py-3' : 'px-4 py-3';
        const iconClass = sidebarMinimized ? 'w-7 h-7' : 'w-6 h-6';

        const isActive = (tab) => activeTab === tab;
        const activeHighlightClass = highlightActive && isActive(activeTab) ? 'ring-2 ring-blue-500 animate-pulse' : '';

        return (
            <div className={`${sidebarMinimized ? 'w-16' : 'w-64'} bg-white dark:bg-gray-900 shadow-lg h-screen fixed left-0 top-0 z-50 transition-all duration-300`}>
                <div className="p-4 flex flex-col h-full">
                    <div className="flex items-center mb-8">
                        <img
                            src="/wehlo-logo.png"
                            alt="Wehlo Logo"
                            className={`${sidebarMinimized ? 'w-10 h-10 cursor-pointer' : 'w-20 h-20'} object-contain mx-auto transition-all duration-300`}
                            onClick={handleLogoClick}
                        />
                        {!sidebarMinimized && (
                            <button
                                onClick={() => setSidebarMinimized(true)}
                                className="ml-auto p-1 rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                aria-label="Toggle Sidebar"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    <nav className="space-y-2 flex-1">
                        <button
                            ref={dashboardRef}
                            onClick={() => setActiveTab('dashboard')}
                            title={sidebarMinimized ? "Dashboard" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'dashboard'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <Home className={iconClass} />
                            {!sidebarMinimized && <span>Dashboard</span>}
                        </button>

                        <button
                            ref={assetsRef}
                            onClick={() => setActiveTab('asset')}
                            title={sidebarMinimized ? "Assets" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'asset'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <Package className={iconClass} />
                            {!sidebarMinimized && <span>Assets</span>}
                        </button>

                        <button
                            ref={suppliersRef}
                            onClick={() => setActiveTab('suppliers')}
                            title={sidebarMinimized ? "Suppliers" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'suppliers'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <Package className={iconClass} />
                            {!sidebarMinimized && <span>Suppliers</span>}
                        </button>

                        <button
                            ref={formsRef}
                            onClick={() => setFormsDropdownOpen(!formsDropdownOpen)}
                            title={sidebarMinimized ? "Forms" : ""}
                            className={`w-full flex items-center justify-between ${paddingClass} rounded-lg transition-colors ${(activeTab.startsWith('form') || activeTab === 'forms')
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <Filter className={iconClass} />
                                {!sidebarMinimized && <span>Forms</span>}
                            </div>
                            {!sidebarMinimized && (
                                <svg className={`w-4 h-4 transition-transform ${formsDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            )}
                        </button>
                        {!sidebarMinimized && formsDropdownOpen && (
                            <div className="ml-8 space-y-1">
                                <button
                                    onClick={() => setActiveTab('liquidationForm')}
                                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'liquidationForm'
                                        ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-white'
                                        : 'text-gray-600 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    Liquidation Form
                                </button>
                                <button
                                    onClick={() => setActiveTab('reimbursementForm')}
                                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'reimbursementForm'
                                        ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-white'
                                        : 'text-gray-600 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    Reimbursement Form
                                </button>
                                <button
                                    onClick={() => setActiveTab('cashAdvanceForm')}
                                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'cashAdvanceForm'
                                        ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-white'
                                        : 'text-gray-600 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    Cash Advance Form
                                </button>
                                <button
                                    onClick={() => setActiveTab('purchaseOrderForm')}
                                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'purchaseOrderForm'
                                        ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-white'
                                        : 'text-gray-600 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    Purchase Order Form
                                </button>
                            </div>
                        )}

                        <button
                            ref={purchaseOrdersRef}
                            onClick={() => setActiveTab('purchaseOrders')}
                            title={sidebarMinimized ? "Purchase Orders" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'purchaseOrders'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <TrendingUp className={iconClass} />
                            {!sidebarMinimized && <span>Purchase Orders</span>}
                        </button>

                        <button
                            ref={usersRef}
                            onClick={() => setActiveTab('userManagement')}
                            title={sidebarMinimized ? "Users" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'userManagement'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <Users className={iconClass} />
                            {!sidebarMinimized && <span>Users</span>}
                        </button>

                        <button
                            ref={settingsRef}
                            onClick={() => setActiveTab('settings')}
                            title={sidebarMinimized ? "Settings" : ""}
                            className={`w-full flex items-center space-x-3 ${paddingClass} rounded-lg transition-colors ${activeTab === 'settings'
                                ? `bg-blue-100 text-blue-700 ${activeHighlightClass}`
                                : inactiveClass
                                }`}
                        >
                            <SettingsIcon className={iconClass} />
                            {!sidebarMinimized && <span>Settings</span>}
                        </button>
                    </nav>

                    <div className="mt-auto">
                        <button className={`w-full flex items-center space-x-3 ${paddingClass} ${inactiveClass} rounded-lg transition-colors`}>
                            <LogOut className={iconClass} />
                            {!sidebarMinimized && <span>Logout</span>}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const Header = () => {
        const AlertItem = ({ alert, type }) => {
            const alertColors = {
                critical: 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900 dark:border-red-400 dark:text-red-200',
                warning: 'bg-yellow-100 border-yellow-500 text-yellow-700 dark:bg-yellow-900 dark:border-yellow-400 dark:text-yellow-200',
                info: 'bg-blue-100 border-blue-500 text-blue-700 dark:bg-blue-900 dark:border-blue-400 dark:text-blue-200',
                success: 'bg-green-100 border-green-500 text-green-700 dark:bg-green-900 dark:border-green-400 dark:text-green-200',
            };
            const iconColors = {
                critical: 'text-red-600',
                warning: 'text-yellow-600',
                info: 'text-blue-600',
                success: 'text-green-600',
            };
            const textColors = {
                critical: 'text-red-700 dark:text-red-200',
                warning: 'text-yellow-700 dark:text-yellow-200',
                info: 'text-blue-700 dark:text-blue-200',
                success: 'text-green-700 dark:text-green-200',
            };
            const timeColors = {
                critical: 'text-red-600 dark:text-red-300',
                warning: 'text-yellow-600 dark:text-yellow-300',
                info: 'text-blue-600 dark:text-blue-300',
                success: 'text-green-600 dark:text-green-300',
            };

            return (
                <div className={`p-4 rounded-lg border-l-4 ${alertColors[type]} mb-2`}>
                    <div className="flex items-center">
                        <AlertTriangle className={`w-5 h-5 mr-2 ${iconColors[type]}`} />
                        <span className={`font-medium ${textColors[type]}`}>{alert.message || alert}</span>
                    </div>
                    {alert.time && <p className={`text-sm mt-1 ${timeColors[type]}`}>{alert.time}</p>}
                </div>
            );
        };

        return (
            <div className={`bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4 ${sidebarMinimized ? 'ml-16' : 'ml-64'} transition-all duration-300`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search assets..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
                            />
                        </div>
                        <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <button
                                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg relative"
                            >
                                <Bell className="w-5 h-5" />
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                            </button>
                            {isNotificationsOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        <div className="p-4">
                                            <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">System Notifications</h4>
                                            {alerts.systemNotifications.map((notification, index) => (
                                                <AlertItem key={index} alert={notification} type={notification.type} />
                                            ))}
                                            <h4 className="font-semibold mb-3 mt-6 text-gray-900 dark:text-white">Workflow Alerts</h4>
                                            {alerts.workflowAlerts.map((alert, index) => (
                                                <AlertItem key={index} alert={alert} type={alert.type} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // Filter inventory data based on search term
    const filteredInventoryData = inventoryData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />
            <Header />

            <main className={`${sidebarMinimized ? 'ml-16' : 'ml-64'} p-6 transition-all duration-300`}>
                {activeTab === 'dashboard' && <WehloDashboard />}

                {activeTab === 'asset' && (
                    <div className="p-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex justify-between items-center">
                            Asset Management
                            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition">
                                <Plus className="w-5 h-5" />
                                <span>Add Asset</span>
                            </button>
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md">
                                <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Model/Serial Number</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Asset</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Description</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Cabinet</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Stock Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Current Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Supplier</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Updated By</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Last Updated</th>
                                        <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                                    {filteredInventoryData.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.model}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{item.itemSensor}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 max-w-xs truncate">{item.description}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{item.cabinet}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {item.stock > item.reorderPoint ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">In Stock</span>
                                                ) : item.stock === 0 ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">Out of Stock</span>
                                                ) : (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200">Low Stock</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.stock}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.supplier}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.updatedBy}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.lastUpdated}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                                                <button className="text-blue-600 hover:text-blue-900 font-semibold px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900">Edit</button>
                                                <button className="text-red-600 hover:text-red-900 font-semibold px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {filteredInventoryData.length === 0 && (
                            <div className="text-center py-8">
                                <p className="text-gray-500 dark:text-gray-400">No assets found matching your search criteria.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'suppliers' && (
                    <SuppliersManagement />
                )}

                {activeTab === 'liquidationForm' && (
                    <LiquidationForm />
                )}

                {activeTab === 'reimbursementForm' && (
                    <ReimbursementForm />
                )}

                {activeTab === 'cashAdvanceForm' && (
                    <CashAdvanceForm />
                )}

                {activeTab === 'purchaseOrderForm' && (
                    <PurchaseOrderForm />
                )}

                {activeTab === 'purchaseOrders' && (
                    <PurchaseOrders />
                )}

                {activeTab === 'userManagement' && (
                    <UserManagement />
                )}

                {activeTab === 'settings' && (
                    <Settings />
                )}
            </main>
        </div>
    );
};

export default WeatherInventorySystem;
