import React from 'react';
import {
    TrendingUp,
    BarChart3,
    Settings

const WehloDashboard = ({ inventoryData }) => {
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

    // Placeholder for Map Overview (could be replaced with a real map component)
    const MapOverview = () => (
        <div className="border rounded-lg p-4 h-64 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400">
            Interactive GIS Map Placeholder
        </div>
    );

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
            <svg width={width} height={height} className="bg-white dark:bg-gray-700 rounded shadow p-2">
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
                <text x={width - 95} y={padding + 10} fontSize="10" className="text-gray-900 dark:text-gray-200">Operational</text>
                <rect x={width - 110} y={padding + 15} width={10} height={10} fill="orange" />
                <text x={width - 95} y={padding + 25} fontSize="10" className="text-gray-900 dark:text-gray-200">Maintenance</text>
                <rect x={width - 110} y={padding + 30} width={10} height={10} fill="red" />
                <text x={width - 95} y={padding + 40} fontSize="10" className="text-gray-900 dark:text-gray-200">Downtime</text>
            </svg>
        );
    };

    const SummaryCard = ({ title, value, description, alertMessage, alertCondition, valueClassName }) => (
        <div className="bg-white dark:bg-gray-900 bg-opacity-90 backdrop-filter backdrop-blur-lg p-6 rounded-xl shadow-lg flex flex-col justify-between items-center space-y-4 border-l-8 border-[#FF8A65] flex-1 text-center md:text-left min-w-[220px]">
            <h2 className="text-2xl font-bold mb-3 text-[#FF8A65] tracking-wide flex items-center space-x-2">
                <span>{title}</span>
            </h2>
            <p className={`text-5xl font-extrabold ${valueClassName || 'text-[#FF8A65]'}`}>{value}</p>
            {description && <p className="text-lg text-gray-700 dark:text-gray-300 mt-2">{description}</p>}
            {alertCondition && alertMessage && (
                <p className="text-red-700 dark:text-red-400 font-semibold mt-2">{alertMessage}</p>
            )}
        </div>
    );

    return (
        <div className="space-y-10 max-w-7xl mx-auto font-montserrat bg-gradient-to-b from-[#87CEEB] to-[#E0F7FA] dark:from-gray-900 dark:to-gray-800 p-8 rounded-xl shadow-lg">
            {/* 1. Summary Stats */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 md:space-x-8">
                <SummaryCard
                    title="Total Active Assets"
                    value={summaryStats.totalActiveAssets}
                    description={`(Weather: ${summaryStats.weather} | Hydromet: ${summaryStats.hydromet} | Env: ${summaryStats.env})`}
                />
                <SummaryCard
                    title="Equipment Health"
                    value={`${summaryStats.equipmentHealthPercent}% Operational`}
                    valueClassName={summaryStats.equipmentHealthPercent < 85 ? 'text-red-700' : 'text-[#FF8A65]'}
                    alertCondition={summaryStats.equipmentHealthPercent < 85}
                    alertMessage="Alert: Equipment health below 85%"
                />
                <SummaryCard
                    title="Due for Maintenance"
                    value={`${summaryStats.dueForMaintenance} devices`}
                    valueClassName={summaryStats.dueForMaintenance > 20 ? 'text-red-700' : 'text-gray-900'}
                    alertCondition={summaryStats.dueForMaintenance > 20}
                    alertMessage="Red flag: Maintenance due exceeds 20 devices"
                />
                <SummaryCard
                    title="Missing/Damaged"
                    value={`${summaryStats.missingDamaged} items`}
                    description="Last 30 days"
                />
            </section>

            {/* 2. Map Overview */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-6">Map Overview</h2>
                <MapOverview />
                <div className="mt-4 text-sm text-gray-500 space-y-1">
                    <p>All deployed sensors (color-coded by type)</p>
                    <p>Status indicators (Green=OK, Yellow=Needs Check, Red=Down)</p>
                    <p>Clickable pins for site details</p>
                </div>
            </section>
            {/* 3. Alerts & Notifications */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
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

            {/* 4. Equipment Health Trends */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-6">Equipment Health Trends</h2>
                <EquipmentHealthChart />
                <div className="mt-6">
                    <h3 className="font-semibold mb-3">Top 3 Faulty Devices:</h3>
                    <ol className="list-decimal list-inside space-y-1">
                        {equipmentHealthTrends.topFaultyDevices.map((device, idx) => (
                            <li key={idx}>
                                {device.id} ({device.type}{device.repairs ? ` - ${device.repairs} repairs in 2024` : device.issue ? ` - ${device.issue}` : ''})
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 5. Maintenance Activity */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-6">Maintenance Activity</h2>
                <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg shadow-md">
                    <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Asset ID</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Issue</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {maintenanceActivity.recentWorkOrders.map((order, idx) => (
                            <tr key={idx} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{order.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{order.assetId}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{order.issue}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">{order.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {`Avg. Repair Time: ${maintenanceActivity.avgRepairTime} days (Benchmark: <${maintenanceActivity.benchmarkRepairTime} days)`}
                </p>
            </section>

            {/* 6. Inventory Highlights */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md flex flex-col md:flex-row justify-between space-y-6 md:space-y-0 md:space-x-8">
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-gray-200">Most Deployed Equipment</h2>
                    <p className="text-gray-700 dark:text-gray-300">{inventoryHighlights.mostDeployedEquipment}</p>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-gray-200">Oldest Active Device</h2>
                    <p className="text-gray-700 dark:text-gray-300">{inventoryHighlights.oldestActiveDevice}</p>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-gray-200">Next Retirement Due</h2>
                    <p className="text-gray-700 dark:text-gray-300">{inventoryHighlights.nextRetirementDue}</p>
                </div>
            </section>

            {/* 7. Quick Actions */}
            <section className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md flex flex-wrap gap-6 justify-center md:justify-start">
                <button className="flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition">
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-lg font-semibold">Add New Asset</span>
                </button>
                <button className="flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-md transition">
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-lg font-semibold">Create Work Order</span>
                </button>
                <button className="flex items-center space-x-3 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg shadow-md transition">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-lg font-semibold">Generate Inventory Report</span>
                </button>
                <button className="flex items-center space-x-3 bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg shadow-md transition">
                    <Settings className="w-6 h-6" />
                    <span className="text-lg font-semibold">Calibration Schedule</span>
                </button>
            </section>
        </div>
    );
};

export default WehloDashboard;
