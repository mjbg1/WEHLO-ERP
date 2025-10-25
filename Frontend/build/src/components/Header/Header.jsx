// Header.jsx
import React from 'react';
import { Search, Filter, Bell, Plus } from 'lucide-react';

export default function Header({ sidebarMinimized, searchTerm, setSearchTerm }) {
    return (
        <div
            className={`bg-white shadow-sm border-b border-gray-200 px-6 py-4 ${
                sidebarMinimized ? 'ml-16' : 'ml-64'
            } transition-all duration-300`}
        >
            <div className="flex items-center justify-between">
                {/* Search + Filter */}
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

                {/* Notifications + Add Asset */}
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
}
