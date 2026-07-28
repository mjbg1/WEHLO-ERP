import React from 'react';
import { FileText, Plus } from 'lucide-react';

const PurchaseOrders = ({ isDarkTheme }) => {
    return (
        <div className={`p-6 min-h-full ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Purchase Orders</h2>
                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                            Create and manage purchase orders converted from approved purchase requests.
                        </p>
                    </div>
                    <button
                        onClick={() => alert('TODO: Create Purchase Order')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                    >
                        <Plus size={18} />
                        New PO
                    </button>
                </div>

                <div className={`${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'} border rounded-xl shadow-md overflow-hidden`}>
                    <div className={`px-6 py-4 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>PO List</h3>
                        <button
                            onClick={() => alert('TODO: Export Purchase Orders')}
                            className={`flex items-center gap-2 px-3 py-1 rounded-md ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-600 hover:bg-green-700'} text-white text-sm`}
                        >
                            <FileText className="w-4 h-4" />
                            Export
                        </button>
                    </div>

                    <div className="p-6">
                        <div className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                            This page is stubbed. Once backend endpoints for purchase orders are added, it will load and display real PO records here.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrders;

