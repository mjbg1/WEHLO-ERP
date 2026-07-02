import React, { useState, useEffect } from 'react';
import {
    MapPin, Navigation, Users, Clock, Truck,
    Plus, Edit, CheckCircle, AlertTriangle, Route,
    Calendar, User, Settings, RefreshCw
} from 'lucide-react';

const RouteLogistics = ({ isDarkTheme }) => {
    const [selectedTab, setSelectedTab] = useState('map');
    const [technicians, setTechnicians] = useState([]);
    const [stations, setStations] = useState([]);
    const [routes, setRoutes] = useState([]);
    const [selectedTechnician, setSelectedTechnician] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [showRouteModal, setShowRouteModal] = useState(false);
    const [routeData, setRouteData] = useState({
        technician: '',
        stations: [],
        estimatedTime: '',
        distance: '',
        priority: 'normal'
    });

    useEffect(() => {
        // Mock data for technicians
        const mockTechnicians = [
            {
                id: 1,
                name: 'Juan Dela Cruz',
                status: 'available',
                location: { lat: 14.5995, lng: 120.9842 }, // Manila
                currentRoute: null,
                skills: ['Electrical', 'Mechanical']
            },
            {
                id: 2,
                name: 'Maria Santos',
                status: 'on_route',
                location: { lat: 14.6760, lng: 121.0437 }, // Quezon City
                currentRoute: 'RT-2024-001',
                skills: ['Communication', 'Sensors']
            },
            {
                id: 3,
                name: 'Pedro Reyes',
                status: 'maintenance',
                location: { lat: 14.5547, lng: 121.0244 }, // Makati
                currentRoute: null,
                skills: ['Power Systems', 'Calibration']
            },
            {
                id: 4,
                name: 'Ana Garcia',
                status: 'available',
                location: { lat: 14.6091, lng: 121.0223 }, // Pasig
                currentRoute: null,
                skills: ['All Systems']
            }
        ];

        // Mock data for weather stations
        const mockStations = [
            {
                id: 'WS-101',
                name: 'Weather Station Alpha',
                location: { lat: 14.5995, lng: 120.9842 },
                status: 'operational',
                priority: 'high',
                lastVisit: '2024-01-15'
            },
            {
                id: 'WS-102',
                name: 'Weather Station Beta',
                location: { lat: 14.6760, lng: 121.0437 },
                status: 'maintenance_required',
                priority: 'medium',
                lastVisit: '2024-01-10'
            },
            {
                id: 'WS-103',
                name: 'Weather Station Gamma',
                location: { lat: 14.5547, lng: 121.0244 },
                status: 'operational',
                priority: 'low',
                lastVisit: '2024-01-12'
            },
            {
                id: 'WS-104',
                name: 'Weather Station Delta',
                location: { lat: 14.6091, lng: 121.0223 },
                status: 'critical',
                priority: 'high',
                lastVisit: '2024-01-08'
            }
        ];

        // Mock routes
        const mockRoutes = [
            {
                id: 'RT-2024-001',
                technician: 'Maria Santos',
                stations: ['WS-102', 'WS-103'],
                status: 'in_progress',
                estimatedTime: '4 hours',
                distance: '45 km',
                priority: 'high',
                startTime: '2024-01-15 09:00'
            },
            {
                id: 'RT-2024-002',
                technician: 'Juan Dela Cruz',
                stations: ['WS-101'],
                status: 'scheduled',
                estimatedTime: '2 hours',
                distance: '15 km',
                priority: 'medium',
                startTime: '2024-01-16 14:00'
            }
        ];

        setTechnicians(mockTechnicians);
        setStations(mockStations);
        setRoutes(mockRoutes);
    }, []);

    const handleAssignTechnician = (technician) => {
        setSelectedTechnician(technician);
        setShowAssignModal(true);
    };

    const handleCreateRoute = () => {
        if (!routeData.technician || routeData.stations.length === 0) {
            alert('Please select a technician and at least one station');
            return;
        }

        const newRoute = {
            id: `RT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
            technician: routeData.technician,
            stations: routeData.stations,
            status: 'scheduled',
            estimatedTime: routeData.estimatedTime,
            distance: routeData.distance,
            priority: routeData.priority,
            startTime: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };

        setRoutes([...routes, newRoute]);
        setRouteData({
            technician: '',
            stations: [],
            estimatedTime: '',
            distance: '',
            priority: 'normal'
        });
        setShowRouteModal(false);
        alert('Route created successfully!');
    };

    const handleStationToggle = (stationId) => {
        setRouteData(prev => ({
            ...prev,
            stations: prev.stations.includes(stationId)
                ? prev.stations.filter(id => id !== stationId)
                : [...prev.stations, stationId]
        }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'available': return 'bg-green-100 text-green-800';
            case 'on_route': return 'bg-blue-100 text-blue-800';
            case 'maintenance': return 'bg-yellow-100 text-yellow-800';
            case 'operational': return 'bg-green-100 text-green-800';
            case 'maintenance_required': return 'bg-orange-100 text-orange-800';
            case 'critical': return 'bg-red-100 text-red-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'scheduled': return 'bg-purple-100 text-purple-800';
            case 'completed': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const MapView = () => (
        <div className={`p-6 rounded-xl ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <div className="flex justify-between items-center mb-6">
                <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    Live Location Map
                </h3>
                <button
                    onClick={() => window.location.reload()}
                    className={`p-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    title="Refresh Map"
                >
                    <RefreshCw size={16} />
                </button>
            </div>

            {/* Mock Map Container */}
            <div className={`relative h-96 rounded-lg overflow-hidden ${isDarkTheme ? 'bg-gray-900' : 'bg-gray-100'}`}>
                {/* Mock Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-green-200 dark:from-blue-900 dark:to-green-900">
                    {/* Grid lines for map effect */}
                    <div className="absolute inset-0 opacity-20">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={`h-${i}`} className="absolute w-full h-px bg-gray-400" style={{ top: `${i * 10}%` }} />
                        ))}
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={`v-${i}`} className="absolute h-full w-px bg-gray-400" style={{ left: `${i * 10}%` }} />
                        ))}
                    </div>

                    {/* Stations */}
                    {stations.map(station => (
                        <div
                            key={station.id}
                            className={`absolute w-4 h-4 rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${station.status === 'critical' ? 'bg-red-500 border-red-700' :
                                    station.status === 'maintenance_required' ? 'bg-orange-500 border-orange-700' :
                                        'bg-green-500 border-green-700'
                                }`}
                            style={{
                                left: `${((station.location.lng - 120.9) / 0.1) * 100}%`,
                                top: `${((14.7 - station.location.lat) / 0.1) * 100}%`
                            }}
                            title={`${station.name} - ${station.status}`}
                        >
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow">
                                {station.id}
                            </div>
                        </div>
                    ))}

                    {/* Technicians */}
                    {technicians.map(tech => (
                        <div
                            key={tech.id}
                            className={`absolute w-3 h-3 rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${tech.status === 'available' ? 'bg-green-400 border-green-600' :
                                    tech.status === 'on_route' ? 'bg-blue-400 border-blue-600' :
                                        'bg-yellow-400 border-yellow-600'
                                }`}
                            style={{
                                left: `${((tech.location.lng - 120.9) / 0.1) * 100}%`,
                                top: `${((14.7 - tech.location.lat) / 0.1) * 100}%`
                            }}
                            title={`${tech.name} - ${tech.status}`}
                        >
                            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 px-1 py-0.5 rounded shadow">
                                {tech.name.split(' ')[0]}
                            </div>
                        </div>
                    ))}

                    {/* Routes (simplified lines) */}
                    {routes.filter(route => route.status === 'in_progress').map(route => {
                        const tech = technicians.find(t => t.name === route.technician);
                        if (!tech) return null;

                        return route.stations.map(stationId => {
                            const station = stations.find(s => s.id === stationId);
                            if (!station) return null;

                            return (
                                <svg key={`${route.id}-${stationId}`} className="absolute inset-0 w-full h-full pointer-events-none">
                                    <line
                                        x1={`${((tech.location.lng - 120.9) / 0.1) * 100}%`}
                                        y1={`${((14.7 - tech.location.lat) / 0.1) * 100}%`}
                                        x2={`${((station.location.lng - 120.9) / 0.1) * 100}%`}
                                        y2={`${((14.7 - station.location.lat) / 0.1) * 100}%`}
                                        stroke="#3b82f6"
                                        strokeWidth="2"
                                        strokeDasharray="5,5"
                                    />
                                </svg>
                            );
                        });
                    })}
                </div>

                {/* Map Legend */}
                <div className={`absolute top-4 right-4 p-3 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h4 className={`text-sm font-semibold mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Legend</h4>
                    <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>Operational Station</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                            <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>Maintenance Required</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>Critical Station</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>Available Technician</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                            <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>On Route</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const RoutesManagement = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    Route Management
                </h3>
                <button
                    onClick={() => setShowRouteModal(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg"
                >
                    <Plus size={20} />
                    Create Route
                </button>
            </div>

            <div className={`rounded-xl overflow-hidden shadow-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className={`${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                            <tr>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Route ID
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Technician
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Stations
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Status
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Est. Time
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Distance
                                </th>
                            </tr>
                        </thead>
                        <tbody className={`divide-y ${isDarkTheme ? 'divide-gray-700' : 'divide-gray-200'}`}>
                            {routes.map(route => (
                                <tr key={route.id} className={`${isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        {route.id}
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        {route.technician}
                                    </td>
                                    <td className={`px-6 py-4 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        {route.stations.join(', ')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(route.status)}`}>
                                            {route.status}
                                        </span>
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        {route.estimatedTime}
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                        {route.distance}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const TechniciansOverview = () => (
        <div className="space-y-6">
            <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Technicians Overview
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {technicians.map(tech => (
                    <div key={tech.id} className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${isDarkTheme ? 'border-gray-700' : 'border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tech.status === 'available' ? 'bg-green-100' : tech.status === 'on_route' ? 'bg-blue-100' : 'bg-yellow-100'}`}>
                                    <User size={20} className={tech.status === 'available' ? 'text-green-600' : tech.status === 'on_route' ? 'text-blue-600' : 'text-yellow-600'} />
                                </div>
                                <div>
                                    <h4 className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{tech.name}</h4>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>{tech.skills.join(', ')}</p>
                                </div>
                            </div>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tech.status)}`}>
                                {tech.status}
                            </span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                                <MapPin size={14} className={isDarkTheme ? 'text-gray-400' : 'text-gray-500'} />
                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                    {tech.location.lat.toFixed(4)}, {tech.location.lng.toFixed(4)}
                                </span>
                            </div>
                            {tech.currentRoute && (
                                <div className="flex items-center gap-2 text-sm">
                                    <Route size={14} className={isDarkTheme ? 'text-gray-400' : 'text-gray-500'} />
                                    <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                        Route: {tech.currentRoute}
                                    </span>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => handleAssignTechnician(tech)}
                            className="mt-3 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                            Assign Route
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Route & Logistics
                    </h1>
                    <p className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'}>
                        Optimize technician routes and manage logistics operations
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}>Live Tracking Active</span>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className={`p-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                        title="Refresh Data"
                    >
                        <RefreshCw size={16} />
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className={`rounded-xl p-1 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="flex gap-1">
                    {[
                        { id: 'map', label: 'Live Map', icon: MapPin },
                        { id: 'routes', label: 'Route Management', icon: Route },
                        { id: 'technicians', label: 'Technicians', icon: Users }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setSelectedTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition ${selectedTab === tab.id
                                ? 'bg-blue-600 text-white shadow-lg'
                                : isDarkTheme ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            {selectedTab === 'map' && <MapView />}
            {selectedTab === 'routes' && <RoutesManagement />}
            {selectedTab === 'technicians' && <TechniciansOverview />}

            {/* Assign Technician Modal */}
            {showAssignModal && selectedTechnician && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-md w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Assign Route to {selectedTechnician.name}</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Select Route</label>
                                    <select className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}>
                                        <option value="">Choose a route...</option>
                                        {routes.filter(r => r.status === 'scheduled').map(route => (
                                            <option key={route.id} value={route.id}>{route.id} - {route.stations.join(', ')}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowAssignModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setShowAssignModal(false);
                                        alert('Technician assigned successfully!');
                                    }}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Assign
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Route Modal */}
            {showRouteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Create New Route</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Technician *</label>
                                    <select
                                        value={routeData.technician}
                                        onChange={(e) => setRouteData({ ...routeData, technician: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="">Select Technician</option>
                                        {technicians.filter(t => t.status === 'available').map(tech => (
                                            <option key={tech.id} value={tech.name}>{tech.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Stations *</label>
                                    <div className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border`}>
                                        <div className="space-y-2 max-h-32 overflow-y-auto">
                                            {stations.map(station => (
                                                <label key={station.id} className="flex items-center gap-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={routeData.stations.includes(station.id)}
                                                        onChange={() => handleStationToggle(station.id)}
                                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                    />
                                                    <span className="text-sm">{station.name} ({station.id})</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Estimated Time</label>
                                        <input
                                            type="text"
                                            value={routeData.estimatedTime}
                                            onChange={(e) => setRouteData({ ...routeData, estimatedTime: e.target.value })}
                                            placeholder="e.g., 4 hours"
                                            className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Distance</label>
                                        <input
                                            type="text"
                                            value={routeData.distance}
                                            onChange={(e) => setRouteData({ ...routeData, distance: e.target.value })}
                                            placeholder="e.g., 45 km"
                                            className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={routeData.priority}
                                        onChange={(e) => setRouteData({ ...routeData, priority: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="low">Low</option>
                                        <option value="normal">Normal</option>
                                        <option value="high">High</option>
                                        <option value="critical">Critical</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowRouteModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateRoute}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Create Route
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RouteLogistics;
