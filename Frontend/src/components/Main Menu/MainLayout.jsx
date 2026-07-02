import React, { useState, useEffect } from 'react';
import {
    Sun, Moon, Search, Bell, ChevronLeft, ChevronDown, ChevronUp,
    LayoutDashboard, Package, DollarSign, Wrench, Users,
    Settings, Building2, User, LogOut
} from 'lucide-react';
import Dashboard from '../Dashboard/Dashboard';
import AssetManagement from '../Inventory/AssetManagement';
import PurchaseOrders from '../Inventory/PurchaseOrders';
import SuppliersManagement from '../Inventory/SuppliersManagement';
import ItemCategories from '../Inventory/ItemCategories';
import DisposalRecords from '../Inventory/DisposalRecords';
import ReimbursementForm from '../Financial/ReimbursementForm';
import LiquidationForm from '../Financial/LiquidationForm';
import CashAdvanceForm from '../Financial/CashAdvanceForm';
import Approvals from '../Financial/Approvals';
import TicketsManagement from '../Maintenance/TicketsManagement';
import RemoteDiagnostics from '../Maintenance/RemoteDiagnostics';
import DecisionEngineAnalytics from '../Maintenance/DecisionEngineAnalytics';
import RouteLogistics from '../Maintenance/RouteLogistics';
import IoTIntegration from '../Maintenance/IoTIntegration';
import MaintenanceReportsAnalytics from '../Maintenance/MaintenanceReportsAnalytics';
import SettingsComponent from '../Settings/Settings';
import UserManagement from '../Users/UserManagement';

const currentUser = {
    name: 'John Doe',
    role: 'System Administrator',
    avatar: 'JD'
};



const WeatherInventorySystem = () => {
    const [activeTab, setActiveTab] = useState('iot-integration');
    const [sidebarMinimized, setSidebarMinimized] = useState(false);
    const [isDarkTheme, setIsDarkTheme] = useState(true);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState({ 'maintenance': true });
    const [showUserMenu, setShowUserMenu] = useState(false);

    // Toggle dark mode class on document element
    useEffect(() => {
        if (isDarkTheme) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkTheme]);



    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        {
            id: 'inventory', label: 'Inventory Management', icon: <Package size={20} />,
            items: [
                { id: 'stock-list', label: 'Stock List' },
                { id: 'item-categories', label: 'Item Categories' },
                { id: 'suppliers', label: 'Suppliers' },
                { id: 'purchase-requests', label: 'Purchase Requests' },
                { id: 'disposal-records', label: 'Disposal Records' },
            ]
        },
        {
            id: 'financial', label: 'Financial Management', icon: <DollarSign size={20} />,
            items: [
                { id: 'liquidation-form', label: 'Liquidation Form' },
                { id: 'reimbursement-form', label: 'Reimbursement Form' },
                { id: 'cash-advance', label: 'Cash Advance Requests' },
                { id: 'approvals', label: 'Approvals' },
            ]
        },
        {
            id: 'maintenance', label: 'Maintenance Management', icon: <Wrench size={20} />,
            items: [
                { id: 'ticket-management', label: 'Ticket / Issue Management' },
                { id: 'remote-diagnostics', label: 'Remote Diagnostics' },
                { id: 'decision-engine-analytics', label: 'Decision Engine & Analytics' },
                { id: 'route-logistics', label: 'Route & Logistics' },
                { id: 'work-orders', label: 'Work Orders' },
                { id: 'preventive-maintenance', label: 'Preventive Maintenance' },
                { id: 'iot-integration', label: 'IoT Device Integration' },
                { id: 'maintenance-reports', label: 'Maintenance Reports' },
            ]
        },
        { id: 'user-management', label: 'User Management', icon: <Users size={20} /> },
        { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    const toggleMenu = (id) => {
        setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // ---------------- Sidebar ----------------
    const Sidebar = () => (
        <div
            className={`${sidebarMinimized ? 'w-20' : 'w-80'} ${isDarkTheme ? 'bg-slate-900 text-white' : 'bg-white text-gray-900 border-r border-gray-200'}
      fixed left-0 top-0 z-30 h-screen flex flex-col transition-all duration-300`}
        >
            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b border-slate-700/50">
                {!sidebarMinimized ? (
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                            <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h1 className={`text-lg font-bold ${isDarkTheme ? 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent' : 'text-gray-900'}`}>
                                Wehlo IMS
                            </h1>
                            <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Inventory & Maintenance Suite</p>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => setSidebarMinimized(false)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600"
                    >
                        <Building2 className="h-6 w-6 text-white" />
                    </button>
                )}

                {!sidebarMinimized && (
                    <button
                        onClick={() => setSidebarMinimized(true)}
                        className="p-2 rounded-lg hover:bg-white/10 transition"
                    >
                        <ChevronLeft size={18} />
                    </button>
                )}
            </div>

            {/* Menu */}
            <nav className="flex-1 overflow-y-auto p-3">
                {menuItems.map(menu => (
                    <div key={menu.id} className="mb-2">
                        <button
                            onClick={() => (menu.items ? toggleMenu(menu.id) : setActiveTab(menu.id))}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${activeTab === menu.id
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                : isDarkTheme
                                    ? 'hover:bg-white/10'
                                    : 'hover:bg-gray-100'
                                }`}
                        >
                            <span>{menu.icon}</span>
                            {!sidebarMinimized && (
                                <>
                                    <span className="flex-1 text-left font-medium">{menu.label}</span>
                                    {menu.items && (expandedMenus[menu.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                                </>
                            )}
                        </button>

                        {!sidebarMinimized && expandedMenus[menu.id] && menu.items && (
                            <div className="ml-5 mt-1 space-y-1">
                                {menu.items.map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`w-full text-left px-3 py-2 text-sm rounded-md transition ${activeTab === item.id
                                            ? 'bg-blue-600 text-white'
                                            : isDarkTheme
                                                ? 'hover:bg-white/10'
                                                : 'hover:bg-gray-100'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-slate-700/50">
                {!sidebarMinimized ? (
                    <div className="relative">
                        <div
                            className="flex items-center gap-3 cursor-pointer hover:bg-white/10 p-2 rounded-lg"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                        >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white">
                                {currentUser.avatar}
                            </div>
                            <div className="flex-1">
                                <div className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{currentUser.name}</div>
                                <div className={`text-xs ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>{currentUser.role}</div>
                            </div>
                            <ChevronDown size={16} className={`transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                        </div>

                        {showUserMenu && (
                            <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800/95 backdrop-blur-sm rounded-lg border border-slate-700/50 shadow-xl">
                                <button className="w-full text-left px-4 py-2 hover:bg-white/10 flex items-center gap-2 rounded-t-lg">
                                    <User size={16} /> Profile
                                </button>
                                <button className="w-full text-left px-4 py-2 hover:bg-white/10 flex items-center gap-2">
                                    <Settings size={16} /> Settings
                                </button>
                                <button className="w-full text-left px-4 py-2 hover:bg-red-500/20 text-red-400 flex items-center gap-2 rounded-b-lg">
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex justify-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white">
                            {currentUser.avatar}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // ---------------- Header ----------------
    const Header = () => (
        <div
            className={`fixed top-0 right-0 h-20 ${isDarkTheme ? 'bg-gray-800/90' : 'bg-white/90'
                } border-b ${isDarkTheme ? 'border-slate-700/50' : 'border-gray-200'
                } backdrop-blur-sm shadow-lg flex items-center justify-end px-6 transition-all duration-300 z-20`}
            style={{ left: sidebarMinimized ? '5rem' : '20rem' }}
        >
            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
                {/* Search */}
                {!showSearch ? (
                    <button
                        onClick={() => setShowSearch(true)}
                        className={`p-2 rounded-lg ${isDarkTheme ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'} transition`}
                    >
                        <Search size={20} className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'} />
                    </button>
                ) : (
                    <div className={`flex items-center ${isDarkTheme ? 'bg-slate-700/50' : 'bg-gray-100'} px-3 py-2 rounded-lg`}>
                        <Search size={18} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            autoFocus
                            onBlur={() => setShowSearch(false)}
                            className={`ml-2 bg-transparent outline-none w-64 ${isDarkTheme ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
                        />
                    </div>
                )}

                {/* Theme Toggle */}
                <button
                    onClick={() => setIsDarkTheme(!isDarkTheme)}
                    className={`p-2 rounded-lg ${isDarkTheme ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'} transition`}
                >
                    {isDarkTheme ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-700" />}
                </button>

                {/* Notifications */}
                <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative p-2 rounded-lg ${isDarkTheme ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'} transition`}
                >
                    <Bell size={18} className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
            </div>
        </div>
    );

    // ---------------- Content Rendering ----------------
    const renderActivePage = () => {
        switch (activeTab) {
            case 'dashboard':
                return <Dashboard />;
            case 'inventory':
            case 'stock-list':
                return <AssetManagement isDarkTheme={isDarkTheme} />;
            case 'suppliers':
                return <SuppliersManagement isDarkTheme={isDarkTheme} />;
            case 'liquidation-form':
                return <LiquidationForm isDarkTheme={isDarkTheme} />;
            case 'reimbursement-form':
                return <ReimbursementForm isDarkTheme={isDarkTheme} />;
            case 'cash-advance':
                return <CashAdvanceForm isDarkTheme={isDarkTheme} />;
            case 'approvals':
                return <Approvals isDarkTheme={isDarkTheme} />;
            case 'purchase-requests':
                return <PurchaseOrders isDarkTheme={isDarkTheme} />;
            case 'item-categories':
                return <ItemCategories isDarkTheme={isDarkTheme} />;
            case 'disposal-records':
                return <DisposalRecords isDarkTheme={isDarkTheme} />;
            case 'ticket-management':
                return <TicketsManagement isDarkTheme={isDarkTheme} />;
            case 'remote-diagnostics':
                return <RemoteDiagnostics isDarkTheme={isDarkTheme} />;
            case 'decision-engine-analytics':
                return <DecisionEngineAnalytics isDarkTheme={isDarkTheme} />;
            case 'route-logistics':
                return <RouteLogistics isDarkTheme={isDarkTheme} />;
            case 'iot-integration':
                return <IoTIntegration isDarkTheme={isDarkTheme} />;
            case 'maintenance-reports':
                return <MaintenanceReportsAnalytics isDarkTheme={isDarkTheme} />;
            case 'user-management':
                return <UserManagement isDarkTheme={isDarkTheme} />;
            case 'settings':
                return <SettingsComponent isDarkTheme={isDarkTheme} />;
            default:
                return <Dashboard />;
        }
    };

    // ---------------- Layout ----------------
    return (
        <div className={`min-h-screen ${isDarkTheme ? 'bg-slate-950' : 'bg-gray-50'}`}>
            <Sidebar />
            <Header />
            <main
                className={`${sidebarMinimized ? 'ml-20' : 'ml-80'} pt-24 p-6 transition-all duration-300`}
            >
                {renderActivePage()}
            </main>
        </div>
    );
};

export default WeatherInventorySystem;
