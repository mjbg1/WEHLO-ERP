import React, { useState } from 'react';
import {
    Sun, Cloud, CloudRain, CloudSnow, Eye,
    Package, TrendingUp, TrendingDown, AlertTriangle,
    Search, Filter, Plus, MoreVertical, Bell,
    Home, BarChart3, Settings, Users, LogOut
} from 'lucide-react';

const WeatherInventorySystem = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchTerm, setSearchTerm] = useState('');
    const [sidebarMinimized, setSidebarMinimized] = useState(false);
    const [formsDropdownOpen, setFormsDropdownOpen] = useState(false);

    // Sample inventory data with weather conditions and deployment/retirement dates
    const inventoryData = [
        {
            id: 1,
            model: "MBP16-2021",
            itemSensor: "Sensor-A1",
            description: "High performance laptop",
            cabinet: "Cabinet 1A",
            supplier: "Apple Inc.",
            updatedBy: "John Doe",
            lastUpdated: "2024-06-01 10:15:00",
            name: "MacBook Pro 16\"",
            category: "Electronics",
            stock: 85,
            reorderPoint: 20,
            demand: 'hot',
            weather: 'sunny',
            image: "📱",
            deploymentDate: "2021-01-15",
            retirementDate: "2026-01-15"
        },
        {
            id: 2,
            model: "OC-1234",
            itemSensor: "Sensor-B2",
            description: "Ergonomic office chair",
            cabinet: "Cabinet 2B",
            supplier: "OfficeCo",
            updatedBy: "Jane Smith",
            lastUpdated: "2024-06-02 14:30:00",
            name: "Office Chair",
            category: "Furniture",
            stock: 45,
            reorderPoint: 15,
            demand: 'warm',
            weather: 'cloudy',
            image: "🪑",
            deploymentDate: "2019-11-20",
            retirementDate: "2024-12-01"
        },
        {
            id: 3,
            model: "CB-5678",
            itemSensor: "Sensor-C3",
            description: "Premium coffee beans",
            cabinet: "Cabinet 3C",
            supplier: "CoffeeBeans Ltd.",
            updatedBy: "Alice Johnson",
            lastUpdated: "2024-06-03 09:45:00",
            name: "Coffee Beans",
            category: "Food",
            stock: 12,
            reorderPoint: 25,
            demand: 'cold',
            weather: 'rainy',
            image: "☕",
            deploymentDate: "2022-05-10",
            retirementDate: "2027-05-10"
        },
        {
            id: 4,
            model: "PP-9012",
            itemSensor: "Sensor-D4",
            description: "A4 printer paper pack",
            cabinet: "Cabinet 4D",
            supplier: "Paper Supplies",
            updatedBy: "Bob Brown",
            lastUpdated: "2024-06-04 11:20:00",
            name: "Printer Paper",
            category: "Office Supplies",
            stock: 2,
            reorderPoint: 50,
            demand: 'freezing',
            weather: 'stormy',
            image: "📄",
            deploymentDate: "2020-08-01",
            retirementDate: "2025-08-01"
        },
        {
            id: 5,
            model: "WM-3456",
            itemSensor: "Sensor-E5",
            description: "Wireless ergonomic mouse",
            cabinet: "Cabinet 5E",
            supplier: "TechGear",
            updatedBy: "Carol White",
            lastUpdated: "2024-06-05 16:10:00",
            name: "Wireless Mouse",
            category: "Electronics",
            stock: 0,
            reorderPoint: 10,
            demand: 'cold',
            weather: 'foggy',
            image: "🖱️",
            deploymentDate: "2018-03-15",
            retirementDate: "2023-03-15"
        },
        {
            id: 6,
            model: "DL-7890",
            itemSensor: "Sensor-F6",
            description: "LED desk lamp",
            cabinet: "Cabinet 6F",
            supplier: "LightCo",
            updatedBy: "David Green",
            lastUpdated: "2024-06-06 13:55:00",
            name: "Desk Lamp",
            category: "Furniture",
            stock: 67,
            reorderPoint: 15,
            demand: 'warm',
            weather: 'partly-cloudy',
            image: "💡",
            deploymentDate: "2021-09-10",
            retirementDate: "2026-09-10"
        }
    ];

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
            <div className={`bg-gradient-to-br ${cardColor || 'from-blue-50 to-blue-100'} p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex-1 min-w-[280px] border border-white border-opacity-20`}>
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
                            icon={<Settings className="w-8 h-8 text-yellow-600" />}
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
                            <Settings className="w-5 h-5" />
                            <span>Schedule Calibration</span>
                        </button>
                    </div>
                </section>
            </div>
        );
    };

    const Sidebar = () => (
        <div className={`${sidebarMinimized ? 'w-16' : 'w-64'} bg-white shadow-lg h-screen fixed left-0 top-0 z-50 transition-all duration-300`}>
            <div className="p-4 flex flex-col h-full">
                <div className="flex items-center space-x-3 mb-8">
                    <div
                        className={`${sidebarMinimized ? 'w-10 h-10 cursor-pointer' : 'w-16 h-16'} rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-2xl transition-all duration-300`}
                        onClick={() => {
                            if (sidebarMinimized) setSidebarMinimized(false);
                        }}
                    >
                        W
                    </div>
                    {!sidebarMinimized && (
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">WEHLO</h1>
                            <p className="text-sm text-gray-500">Inventory System</p>
                        </div>
                    )}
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
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Home className="w-5 h-5" />
                        {!sidebarMinimized && <span>Dashboard</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('asset')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'asset'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Package className="w-5 h-5" />
                        {!sidebarMinimized && <span>Assets</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('suppliers')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'suppliers'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Package className="w-5 h-5" />
                        {!sidebarMinimized && <span>Suppliers</span>}
                    </button>

                    <button
                        onClick={() => setFormsDropdownOpen(!formsDropdownOpen)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${activeTab.startsWith('form') || activeTab === 'forms'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <div className="flex items-center space-x-3">
                            <Filter className="w-5 h-5" />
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
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Liquidation Form
                            </button>
                            <button
                                onClick={() => setActiveTab('reimbursementForm')}
                                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'reimbursementForm'
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Reimbursement Form
                            </button>
                            <button
                                onClick={() => setActiveTab('cashAdvanceForm')}
                                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'cashAdvanceForm'
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Cash Advance Form
                            </button>
                            <button
                                onClick={() => setActiveTab('purchaseOrderForm')}
                                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === 'purchaseOrderForm'
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                Purchase Order Form
                            </button>
                        </div>
                    )}

                    <button
                        onClick={() => setActiveTab('purchaseOrders')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'purchaseOrders'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <TrendingUp className="w-5 h-5" />
                        {!sidebarMinimized && <span>Purchase Orders</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('userManagement')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'userManagement'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Users className="w-5 h-5" />
                        {!sidebarMinimized && <span>Users</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Settings className="w-5 h-5" />
                        {!sidebarMinimized && <span>Settings</span>}
                    </button>
                </nav>

                <div className="mt-auto">
                    <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                        <LogOut className="w-5 h-5" />
                        {!sidebarMinimized && <span>Logout</span>}
                    </button>
                </div>
            </div>
        </div>
    );

    const Header = () => (
        <div className={`bg-white shadow-sm border-b border-gray-200 px-6 py-4 ${sidebarMinimized ? 'ml-16' : 'ml-64'} transition-all duration-300`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search assets..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center space-x-4">
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                    </button>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                        <Plus className="w-4 h-4" />
                        <span>Add Asset</span>
                    </button>
                </div>
            </div>
        </div>
    );

    // Filter inventory data based on search term
    const filteredInventoryData = inventoryData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar />
            <Header />

            <main className={`${sidebarMinimized ? 'ml-16' : 'ml-64'} p-6 transition-all duration-300`}>
                {activeTab === 'dashboard' && <WehloDashboard />}

                {activeTab === 'asset' && (
                    <div className="p-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Asset Management</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg shadow-md">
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
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredInventoryData.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-100 transition-colors duration-200">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.model}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.itemSensor}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">{item.description}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.cabinet}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {item.stock > item.reorderPoint ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">In Stock</span>
                                                ) : item.stock === 0 ? (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Out of Stock</span>
                                                ) : (
                                                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Low Stock</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.stock}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.supplier}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.updatedBy}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.lastUpdated}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                                                <button className="text-blue-600 hover:text-blue-900 font-semibold px-2 py-1 rounded hover:bg-blue-50">Edit</button>
                                                <button className="text-red-600 hover:text-red-900 font-semibold px-2 py-1 rounded hover:bg-red-50">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {filteredInventoryData.length === 0 && (
                            <div className="text-center py-8">
                                <p className="text-gray-500">No assets found matching your search criteria.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'suppliers' && (
                    <div className="text-center py-12">
                        <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Supplier Management</h2>
                        <p className="text-gray-600">Manage suppliers and related information</p>
                    </div>
                )}

                {activeTab === 'forms' && (
                    <div className="text-center py-12">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Forms</h2>
                        <p className="text-gray-600">Manage and submit various forms</p>
                    </div>
                )}

                {activeTab === 'liquidationForm' && (
                    <div className="text-center py-12">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Liquidation Form</h2>
                        <p className="text-gray-600">Manage and submit liquidation forms</p>
                    </div>
                )}

                {activeTab === 'reimbursementForm' && (
                    <div className="text-center py-12">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Reimbursement Form</h2>
                        <p className="text-gray-600">Manage and submit reimbursement forms</p>
                    </div>
                )}

                {activeTab === 'cashAdvanceForm' && (
                    <div className="text-center py-12">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Cash Advance Form</h2>
                        <p className="text-gray-600">Manage and submit cash advance forms</p>
                    </div>
                )}

                {activeTab === 'purchaseOrderForm' && (
                    <div className="text-center py-12">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Purchase Order Form</h2>
                        <p className="text-gray-600">Manage and submit purchase order forms</p>
                    </div>
                )}

                {activeTab === 'purchaseOrders' && (
                    <div className="text-center py-12">
                        <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Purchase Orders</h2>
                        <p className="text-gray-600">Manage purchase orders and track status</p>
                    </div>
                )}

                {activeTab === 'userManagement' && (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">User Management</h2>
                        <p className="text-gray-600">Manage user accounts and permissions</p>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="text-center py-12">
                        <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">System Settings</h2>
                        <p className="text-gray-600">Configure your weather-themed inventory system</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default WeatherInventorySystem;