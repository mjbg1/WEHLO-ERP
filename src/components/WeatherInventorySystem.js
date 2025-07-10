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

    // Sample inventory data with weather conditions
    const inventoryData = [
        {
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
            image: "📱"
        },
        {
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
            image: "🪑"
        },
        {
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
            image: "☕"
        },
        {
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
            image: "📄"
        },
        {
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
            image: "🖱️"
        },
        {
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
            image: "💡"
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

    const WeatherDashboard = () => (
        <div className="space-y-6">
            {/* Weather Overview */}
            <div className="bg-gradient-to-r from-blue-400 to-purple-500 p-6 rounded-2xl text-white">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-2xl font-bold">Inventory Weather Forecast</h2>
                        <p className="text-blue-100">Current conditions and 7-day outlook</p>
                    </div>
                    <Sun className="w-12 h-12 text-yellow-300" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                    <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <Sun className="w-5 h-5 text-yellow-300" />
                            <span className="text-sm">Sunny Products</span>
                        </div>
                        <p className="text-2xl font-bold">24</p>
                    </div>
                    <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <CloudRain className="w-5 h-5 text-blue-300" />
                            <span className="text-sm">Low Stock</span>
                        </div>
                        <p className="text-2xl font-bold">8</p>
                    </div>
                    <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <AlertTriangle className="w-5 h-5 text-red-300" />
                            <span className="text-sm">Storm Alerts</span>
                        </div>
                        <p className="text-2xl font-bold">3</p>
                    </div>
                    <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                            <TrendingUp className="w-5 h-5 text-green-300" />
                            <span className="text-sm">Hot Products</span>
                        </div>
                        <p className="text-2xl font-bold">12</p>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inventoryData.map(item => (
                    <WeatherCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );

    const Sidebar = () => (
        <div className={`${sidebarMinimized ? 'w-16' : 'w-64'} bg-white shadow-lg h-screen fixed left-0 top-0 z-50 transition-width duration-300`}>
            <div className="p-4 flex flex-col h-full">
                <div className="flex items-center space-x-3 mb-8">
                    <img
                        src="/wehlo-logo.png"
                        alt="Wehlo Logo"
                        className={`${sidebarMinimized ? 'w-10 h-10 cursor-pointer' : 'w-16 h-16'} rounded-lg object-contain transition-all duration-300`}
                        onClick={() => {
                            if (sidebarMinimized) setSidebarMinimized(false);
                        }}
                    />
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
                        onClick={() => setActiveTab('products')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Package className="w-5 h-5" />
                        {!sidebarMinimized && <span>Products</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'analytics'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <BarChart3 className="w-5 h-5" />
                        {!sidebarMinimized && <span>Weather Analytics</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('team')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'team'
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <Users className="w-5 h-5" />
                        {!sidebarMinimized && <span>Team</span>}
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
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 ml-64">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search products..."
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
                        <span>Add Product</span>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar />
            <Header />

            <main className="ml-64 p-6">
                {activeTab === 'dashboard' && <WeatherDashboard />}
                {activeTab === 'products' && (
                    <div className="p-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Products Management</h2>
                        <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg shadow-md">
                            <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Model/Serial Number</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">ITEM/SENSOR</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Description</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Cabinet</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Stock Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Current Stock Quantity</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Supplier</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Updated By</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider">Last Updated</th>
                                    <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {inventoryData.map(item => (
                                    <tr key={item.id} className="hover:bg-gray-100 transition-colors duration-200">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.model}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.itemSensor}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.description}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.cabinet}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {item.stock > item.reorderPoint ? (
                                                <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">In Stock</span>
                                            ) : (
                                                <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Low Stock</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.stock}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.supplier}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.updatedBy}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.lastUpdated}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm space-x-2">
                                            <button className="text-blue-600 hover:text-blue-900 font-semibold">Edit</button>
                                            <button className="text-red-600 hover:text-red-900 font-semibold">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeTab === 'analytics' && (
                    <div className="text-center py-12">
                        <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Weather Analytics</h2>
                        <p className="text-gray-600">View inventory trends and forecasts</p>
                    </div>
                )}
                {activeTab === 'team' && (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Team Management</h2>
                        <p className="text-gray-600">Manage user access and permissions</p>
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
