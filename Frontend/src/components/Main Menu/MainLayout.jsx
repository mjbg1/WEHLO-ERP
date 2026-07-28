import React, { useState, useEffect } from 'react';
import {
    Moon, Sun, Search, Bell, ChevronLeft, ChevronDown, ChevronUp,
    LayoutDashboard, Package, DollarSign, Wrench, Users,
    Settings, Building2, User, LogOut
} from 'lucide-react';



import Dashboard from '../Dashboard/Dashboard';
import ProcurementOverview from '../Dashboard/ProcurementOverview';
import AssetManagement from '../Inventory/AssetManagement';

import PurchaseOrders from '../Procurement/PurchaseOrders';
import PurchaseRequests from '../Inventory/PurchaseRequests';
import ProcurementApprovals from '../Procurement/ProcurementApprovals';
import VendorsRFQQuotations from '../Procurement/VendorsRFQQuotations';


import VendorsManagement from '../Inventory/VendorsManagement';

import SuppliersManagement from '../Inventory/SuppliersManagement';

import ItemCategories from '../Inventory/ItemCategories';
import DisposalRecords from '../Inventory/DisposalRecords';
import ReimbursementForm from '../Financial/ReimbursementForm';
import LiquidationForm from '../Financial/LiquidationForm';
import CashAdvanceForm from '../Financial/CashAdvanceForm';
import Approvals from '../Financial/Approvals';

import SettingsComponent from '../Settings/Settings';
import UserManagement from '../Users/UserManagement';
import TicketsManagement from '../Maintenance/TicketsManagement';
import WorkOrders from '../Maintenance/WorkOrders';
import ClientsManagement from '../Maintenance/ClientsManagement';





const currentUser = {
    name: 'John Doe',
    role: 'System Administrator',
    avatar: 'JD'
};



const WeatherInventorySystem = () => {
    const [activeTab, setActiveTab] = useState('iot-integration');
    const [sidebarMinimized, setSidebarMinimized] = useState(false);
    const [isDarkTheme, setIsDarkTheme] = useState(false);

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
            id: 'maintenance', label: 'Maintenance Management', icon: <Wrench size={20} />,
            items: [
                { id: 'ticket-management', label: 'Ticket Management' },
                { id: 'work-orders', label: 'Work Orders' },
                { id: 'clients', label: 'Clients' },
                { id: 'generate-report', label: 'Generate Report' },
            ]
        },
        { id: 'user-management', label: 'User Management', icon: <Users size={20} /> },
        {
            id: 'procurement',
            label: 'Procurement',
            icon: <Package size={20} />,
            items: [
                { id: 'procurement-overview', label: 'Overview' },
                { id: 'purchase-orders', label: 'Purchase Orders' },
                { id: 'procurement-approvals', label: 'Approvals' },
                { id: 'vendors-rfq-quotations', label: 'Vendors RFQ / Quotations' },
            ]
        },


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
                                Wehlo ERP
                            </h1>
                            <p className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>ERP Suite</p>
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
                return <Dashboard isDarkTheme={isDarkTheme} />;
            case 'procurement-overview':
                return <ProcurementOverview isDarkTheme={isDarkTheme} />;
            case 'purchase-orders':
                return <PurchaseOrders isDarkTheme={isDarkTheme} />;
            case 'procurement-approvals':
                return <ProcurementApprovals isDarkTheme={isDarkTheme} />;
            case 'vendors-rfq-quotations':
                return <VendorsRFQQuotations isDarkTheme={isDarkTheme} />;


            case 'inventory':
            case 'stock-list':
                return <AssetManagement isDarkTheme={isDarkTheme} />;
            case 'suppliers':
                return <SuppliersManagement isDarkTheme={isDarkTheme} />;
            case 'vendors':
                return <VendorsManagement isDarkTheme={isDarkTheme} />;



            case 'liquidation-form':
                return <LiquidationForm isDarkTheme={isDarkTheme} />;
            case 'reimbursement-form':
                return <ReimbursementForm isDarkTheme={isDarkTheme} />;
            case 'cash-advance':
                return <CashAdvanceForm isDarkTheme={isDarkTheme} />;
            case 'approvals':
                return <Approvals isDarkTheme={isDarkTheme} />;
            case 'purchase-requests':
                return <PurchaseRequests isDarkTheme={isDarkTheme} />;

            case 'item-categories':
                return <ItemCategories isDarkTheme={isDarkTheme} />;
            case 'disposal-records':
                return <DisposalRecords isDarkTheme={isDarkTheme} />;

            case 'user-management':
                return <UserManagement isDarkTheme={isDarkTheme} />;
            case 'ticket-management':
                return <TicketsManagement isDarkTheme={isDarkTheme} />;
            case 'work-orders':
                return <WorkOrders isDarkTheme={isDarkTheme} />;
            case 'clients':
                return <ClientsManagement isDarkTheme={isDarkTheme} />;

            case 'generate-report':
                return (
                    <div className="min-h-[70vh] flex items-center justify-center">
                        <div className={`max-w-xl w-full rounded-xl p-6 shadow-lg border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-200'}`}>
                            <h2 className="text-2xl font-bold mb-3">Generate Report</h2>
                            <p className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                Fill out the maintenance field-visit details and generate a printable report.
                            </p>

                            <div className={`mt-5 p-4 rounded-lg border ${isDarkTheme ? 'border-gray-700 bg-gray-700/30' : 'border-gray-200 bg-gray-50'}`}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Work Order ID</label>
                                        <input id="repWorkOrderId" type="text" placeholder="e.g., WO-2024-0101" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Client</label>
                                        <input id="repClient" type="text" placeholder="e.g., City of Makati - Operations" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Asset</label>
                                        <input id="repAsset" type="text" placeholder="e.g., Weather Station Alpha" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Location</label>
                                        <input id="repLocation" type="text" placeholder="e.g., Downtown Office" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Technician</label>
                                        <input id="repTechnician" type="text" placeholder="e.g., John Smith" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Field Visit Date</label>
                                        <input id="repVisitDate" type="date" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Priority</label>
                                        <select id="repPriority" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`}>
                                            <option value="Low">Low</option>
                                            <option value="Medium" selected>Medium</option>
                                            <option value="High">High</option>
                                            <option value="Critical">Critical</option>
                                        </select>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Findings</label>
                                        <textarea id="repFindings" rows={4} placeholder="Describe the issue observed during the field visit..." className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Before Photos (URLs or filenames, comma-separated)</label>
                                        <input id="repBeforePhotos" type="text" placeholder="e.g., ws-alpha-before-1.jpg, ws-alpha-before-2.jpg" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>After Photos (URLs or filenames, comma-separated)</label>
                                        <input id="repAfterPhotos" type="text" placeholder="e.g., ws-alpha-after-1.jpg" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Actions Taken</label>
                                        <textarea id="repActions" rows={3} placeholder="What corrective actions did you perform?" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-1`}>Cost (optional)</label>
                                        <input id="repCost" type="number" min="0" step="0.01" placeholder="e.g., 1250.00" className={`w-full px-3 py-2 rounded-lg outline-none border ${isDarkTheme ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-300'} focus:ring-2 focus:ring-blue-500`} />
                                    </div>
                                </div>

                                <div className="mt-4 flex gap-3 flex-wrap">
                                    <button
                                        className={`px-4 py-2 rounded-lg text-white ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'}`}
                                        onClick={() => {
                                            const getVal = (id) => (document.getElementById(id)?.value || '').trim();
                                            const required = ['repClient', 'repAsset', 'repLocation', 'repTechnician', 'repVisitDate', 'repFindings', 'repActions'];
                                            const missing = required.filter((id) => !getVal(id));
                                            if (missing.length) {
                                                alert('Please fill out all required fields. Missing: ' + missing.join(', '));
                                                return;
                                            }

                                            const w = window.open('', '_blank');
                                            if (!w) return;

                                            const now = new Date();
                                            const client = getVal('repClient');
                                            const asset = getVal('repAsset');
                                            const location = getVal('repLocation');
                                            const technician = getVal('repTechnician');
                                            const visitDate = getVal('repVisitDate');
                                            const priority = getVal('repPriority') || 'Medium';
                                            const findings = getVal('repFindings');
                                            const actions = getVal('repActions');
                                            const costRaw = getVal('repCost');
                                            const cost = costRaw ? `₱${Number(costRaw).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—';
                                            const beforePhotos = getVal('repBeforePhotos');
                                            const afterPhotos = getVal('repAfterPhotos');

                                            const toList = (s) => {
                                                if (!s) return ['—'];
                                                return s.split(',').map(x => x.trim()).filter(Boolean);
                                            };

                                            const beforeList = toList(beforePhotos);
                                            const afterList = toList(afterPhotos);

                                            w.document.write(`
                                                <html>
                                                <head>
                                                    <title>Wehlo ERP - Maintenance Report</title>
                                                    <style>
                                                        body{font-family:Arial,Helvetica,sans-serif; padding:24px;}
                                                        h1{font-size:22px; margin:0 0 6px 0;}
                                                        .meta{color:#555; margin-bottom:16px;}
                                                        .grid{display:grid; grid-template-columns: 1fr 1fr; gap:12px;}
                                                        .card{border:1px solid #ddd; border-radius:8px; padding:12px;}
                                                        h2{font-size:16px; margin-top:18px;}
                                                        p{font-size:13px; color:#222; white-space:pre-wrap;}
                                                        ul{margin:8px 0 0 18px; font-size:13px;}
                                                        li{margin:2px 0;}
                                                        .photos{display:flex; gap:14px;}
                                                        .photos .col{flex:1;}
                                                        .small{font-size:12px; color:#666;}
                                                    </style>
                                                </head>
                                                <body>
                                                    <h1>Wehlo ERP</h1>
                                                    <div class="meta">Generated: ${now.toLocaleString()}</div>

                                                    <div class="grid">
                                                        <div class="card"><div class="small">Client</div><div style="font-weight:bold">${client}</div></div>
                                                        <div class="card"><div class="small">Priority</div><div style="font-weight:bold">${priority}</div></div>
                                                        <div class="card"><div class="small">Asset</div><div style="font-weight:bold">${asset}</div></div>
                                                        <div class="card"><div class="small">Technician</div><div style="font-weight:bold">${technician}</div></div>
                                                        <div class="card"><div class="small">Location</div><div style="font-weight:bold">${location}</div></div>
                                                        <div class="card"><div class="small">Field Visit Date</div><div style="font-weight:bold">${visitDate}</div></div>
                                                        <div class="card" style="grid-column: span 2"><div class="small">Cost</div><div style="font-weight:bold; font-size:16px">${cost}</div></div>
                                                    </div>

                                                    <h2>Findings</h2>
                                                    <div class="card"><p>${findings}</p></div>

                                                    <h2>Actions Taken</h2>
                                                    <div class="card"><p>${actions}</p></div>

                                                    <h2>Photos</h2>
                                                    <div class="photos">
                                                        <div class="col card">
                                                            <div class="small">Before Photos</div>
                                                            <ul>${beforeList.map(x => `<li>${x}</li>`).join('')}</ul>
                                                        </div>
                                                        <div class="col card">
                                                            <div class="small">After Photos</div>
                                                            <ul>${afterList.map(x => `<li>${x}</li>`).join('')}</ul>
                                                        </div>
                                                    </div>

                                                    <div style="margin-top:18px" class="small">
                                                        Note: This printable report uses the provided field-visit details. Uploading actual image files can be added later.
                                                    </div>
                                                </body>
                                                </html>
                                            `);

                                            w.document.close();
                                            w.focus();
                                            w.print();
                                        }}
                                    >
                                        Generate & Print
                                    </button>
                                    <button
                                        className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}
                                        onClick={() => {
                                            const getVal = (id) => (document.getElementById(id)?.value || '').trim();
                                            const client = getVal('repClient');
                                            const asset = getVal('repAsset');
                                            const now = new Date();

                                            const w = window.open('', '_blank');
                                            if (!w) return;

                                            w.document.write(`
                                                <html><head><title>Wehlo ERP - Report Preview</title></head>
                                                <body style="font-family:Arial,Helvetica,sans-serif; padding:24px;">
                                                    <h1 style="margin:0 0 6px;">Wehlo ERP</h1>
                                                    <div style="color:#555; margin-bottom:18px;">Generated: ${now.toLocaleString()}</div>
                                                    <h2 style="font-size:16px; margin:0 0 10px;">Preview</h2>
                                                    <p style="font-size:13px; color:#222;"><b>Client:</b> ${client || '—'}<br/>
                                                    <b>Asset:</b> ${asset || '—'}<br/>
                                                    <span style="color:#666; font-size:12px;">Use “Generate & Print” for the full printable report.</span></p>
                                                </body></html>
                                            `);
                                            w.document.close();
                                        }}
                                    >
                                        Preview
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );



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
