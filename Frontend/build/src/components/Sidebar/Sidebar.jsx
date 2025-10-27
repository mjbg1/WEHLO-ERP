import React from 'react';
import { Home, Package, Filter, TrendingUp, Users, Settings, LogOut } from 'lucide-react';

export default function Sidebar({
  sidebarMinimized,
  setSidebarMinimized,
  activeTab,
  setActiveTab,
  formsDropdownOpen,
  setFormsDropdownOpen,
}) {
  return (
    <div
      className={`${sidebarMinimized ? 'w-16' : 'w-64'} bg-white shadow-lg h-screen fixed left-0 top-0 z-50 transition-all duration-300`}
    >
      <div className="p-4 flex flex-col h-full">
        <div className="flex items-center space-x-3 mb-8">
          <div
            className={`${
              sidebarMinimized ? 'w-10 h-10 cursor-pointer' : 'w-16 h-16'
            } rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-2xl transition-all duration-300`}
            onClick={() => {
              if (sidebarMinimized) setSidebarMinimized(false);
            }}
          >
            W
          </div>
          {!sidebarMinimized && (
            <>
              <div>
                <h1 className="text-xl font-bold text-gray-800">WEHLO</h1>
                <p className="text-sm text-gray-500">Inventory System</p>
              </div>
              <button
                onClick={() => setSidebarMinimized(true)}
                className="ml-auto p-1 rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Toggle Sidebar"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </>
          )}
        </div>

        <nav className="space-y-2 flex-1">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'dashboard' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Home className="w-5 h-5" />
            {!sidebarMinimized && <span>Dashboard</span>}
          </button>

          <button
            onClick={() => setActiveTab('asset')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'asset' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Package className="w-5 h-5" />
            {!sidebarMinimized && <span>Assets</span>}
          </button>

          <button
            onClick={() => setActiveTab('suppliers')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'suppliers' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Package className="w-5 h-5" />
            {!sidebarMinimized && <span>Suppliers</span>}
          </button>

          <button
            onClick={() => setFormsDropdownOpen(!formsDropdownOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
              activeTab.startsWith('form') || activeTab === 'forms'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5" />
              {!sidebarMinimized && <span>Forms</span>}
            </div>
            {!sidebarMinimized && (
              <svg
                className={`w-4 h-4 transition-transform ${formsDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>

          {!sidebarMinimized && formsDropdownOpen && (
            <div className="ml-8 space-y-1">
              <button
                onClick={() => setActiveTab('liquidationForm')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'liquidationForm' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Liquidation Form
              </button>
              <button
                onClick={() => setActiveTab('reimbursementForm')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'reimbursementForm' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Reimbursement Form
              </button>
              <button
                onClick={() => setActiveTab('cashAdvanceForm')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'cashAdvanceForm' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Cash Advance Form
              </button>
              <button
                onClick={() => setActiveTab('purchaseOrderForm')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'purchaseOrderForm' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Purchase Order Form
              </button>
            </div>
          )}

          <button
            onClick={() => setActiveTab('purchaseOrders')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'purchaseOrders' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            {!sidebarMinimized && <span>Purchase Orders</span>}
          </button>

          <button
            onClick={() => setActiveTab('userManagement')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'userManagement' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users className="w-5 h-5" />
            {!sidebarMinimized && <span>Users</span>}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'settings' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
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
}
