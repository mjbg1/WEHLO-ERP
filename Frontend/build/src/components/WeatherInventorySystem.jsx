import React, { useState } from 'react';
import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import SidebarContent from "./Sidebar/SidebarContent/SidebarContent"
import SummaryCard from "./SummaryCard/SummaryCard"
import WeatherCard from "./WeatherCard/WeatherCard"
import EquipmentHealthChart from './EquipmentHealthChart/EquipmentHealthChart';
import {
    Sun, Cloud, CloudRain, CloudSnow, Eye,
    Package, TrendingUp, TrendingDown, AlertTriangle,
    Search, Filter, Plus, MoreVertical, Bell,
    Home, BarChart3, Settings, Users, LogOut
} from 'lucide-react';




//HEADER
const [sidebarMinimized, setSidebarMinimized] = useState(false);
const [searchTerm, setSearchTerm] = useState('');

//SIDEBAR
const [activeTab, setActiveTab] = useState('dashboard');
const [formsDropdownOpen, setFormsDropdownOpen] = useState(false);

//SIDEBAR CONTENT
const [filteredInventoryData, setFilteredInventoryData] = useState([]);

//Inventory Highlights
const inventoryHighlights = {
    mostDeployedEquipment,
    oldestActiveDevice,
    nextRetirementDue,
    };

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
    


        // Simple line chart for Equipment Health Trends using SVG
     
    }
       


    <>

    {/*EQUIPMENT HEALTH CHART*/}
    <EquipmentHealthChart dataPoints={equipmentHealthTrends.dataPoints} />

    {/*WEATHER CARD*/}
    {weatherData.map((item) => (
        <WeatherCard key={item.id} item={item} />
    ))}

     {/*HEADER*/}
    <Header
        sidebarMinimized={sidebarMinimized}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
    />

     {/*SIDEBAR*/}
      <Sidebar
        sidebarMinimized={sidebarMinimized}
        setSidebarMinimized={setSidebarMinimized}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        formsDropdownOpen={formsDropdownOpen}
        setFormsDropdownOpen={setFormsDropdownOpen}
      />
        {/* SIDEBAR CONTENT FORMS > Liquidation, Reimbursement, Cash Advance*/}
      <SidebarContent
        sidebarMinimized={sidebarMinimized}
        activeTab={activeTab}
        filteredInventoryData={filteredInventoryData}
      />
       {/*SUMMARY CARD*/}
      <SummaryCard
        title="Total Active Assets"
        value={summaryStats.totalActiveAssets}
        description={`Weather: ${summaryStats.weather} | Hydromet: ${summaryStats.hydromet} | Env: ${summaryStats.env}`}
        icon={<Package className="w-8 h-8 text-blue-600" />}
        cardColor="from-blue-50 to-blue-100"
        valueClassName="text-blue-600"
       />
     
</>


    // Filter inventory data based on search term
    const filteredInventoryData = inventoryData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    );

   
 

export default WeatherInventorySystem;