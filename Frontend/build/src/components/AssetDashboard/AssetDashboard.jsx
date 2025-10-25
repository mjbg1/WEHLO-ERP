// src/components/AssetDashboard.jsx

import React from 'react';

const AssetDashboard = ({ inventoryData }) => {
  // Summary Stats
  const summaryStats = {
    totalActiveAssets: 247,
    weather: 112,
    hydromet: 85,
    env: 50,
    equipmentHealthPercent: 92,
    dueForMaintenance: 15,
    missingDamaged: 3,
  };

  // Alerts Data
  const alerts = {
    urgent: ["Anemometer WTH-012 offline >24hrs"],
    upcomingMaintenance: {
      calibrationsDue: 5,
      batteryReplacementsOverdue: 2,
    },
  };

  // Equipment Health Trends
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

  // Maintenance Activity
  const maintenanceActivity = {
    recentWorkOrders: [
      { date: "2024-06-05", assetId: "WTH-101", issue: "Battery replaced", status: "Completed" },
      { date: "2024-06-03", assetId: "ENV-205", issue: "Soil sensor recalibrated", status: "Pending" },
    ],
    avgRepairTime: 2.3,
    benchmarkRepairTime: 3,
  };

  // Inventory Highlights
  const mostDeployedEquipment = (() => {
    if (inventoryData.length === 0) return "N/A";
    const maxStockItem = inventoryData.reduce((maxItem, item) =>
      item.stock > (maxItem?.stock || 0) ? item : maxItem,
      inventoryData[0]
    );
    return maxStockItem ? `${maxStockItem.name} (${maxStockItem.stock} units)` : "N/A";
  })();

  const oldestActiveDevice = (() => {
    if (inventoryData.length === 0) return "N/A";
    const activeDevices = inventoryData.filter(item => item.deploymentDate && item.stock > 0);
    if (activeDevices.length === 0) return "N/A";
    const oldest = activeDevices.reduce((oldest, item) =>
      new Date(item.deploymentDate) < new Date(oldest.deploymentDate) ? item : oldest,
      activeDevices[0]
    );
    return `${oldest.name} (Deployed: ${oldest.deploymentDate})`;
  })();

  const nextRetirementDue = (() => {
    if (inventoryData.length === 0) return "N/A";
    const now = new Date();
    const upcoming = inventoryData.filter(item => item.retirementDate && new Date(item.retirementDate) > now);
    if (upcoming.length === 0) return "N/A";
    const next = upcoming.reduce((soonest, item) =>
      new Date(item.retirementDate) < new Date(soonest.retirementDate) ? item : soonest,
      upcoming[0]
    );
    return `${next.name} (EOL: ${next.retirementDate})`;
  })();

  return (
    <div>
      {/* You can now use all this data to render the visual dashboard UI */}
      {/* This is just a placeholder to show usage */}
      <h1 className="text-2xl font-bold mb-4">Asset Dashboard</h1>
      <p><strong>Most Deployed:</strong> {mostDeployedEquipment}</p>
      <p><strong>Oldest Active Device:</strong> {oldestActiveDevice}</p>
      <p><strong>Next Retirement:</strong> {nextRetirementDue}</p>

      {/* Pass these to child components as needed */}
      {/* Example: <SummaryCards stats={summaryStats} /> */}
    </div>
  );
};

export default AssetDashboard;
