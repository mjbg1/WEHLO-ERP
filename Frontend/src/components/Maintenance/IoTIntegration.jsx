import React, { useState } from 'react';
import {
    Cpu, Settings, FileText, Map, Wifi, WifiOff,
    AlertTriangle, CheckCircle, RefreshCw, Edit, Plus
} from 'lucide-react';

const IoTIntegration = ({ isDarkTheme }) => {
    const [activeTab, setActiveTab] = useState('registry');
    const [selectedDevice, setSelectedDevice] = useState(null);

    // Sample IoT devices data
    const sampleDevices = [
        {
            id: 'WS-001',
            name: 'Weather Station Alpha',
            type: 'Multi-sensor',
            serial: 'WS2024001',
            location: 'Downtown Office',
            status: 'online',
            lastSeen: '2024-01-15 14:30',
            firmware: 'v2.1.4',
            sensors: ['Temperature', 'Humidity', 'Wind Speed', 'Rainfall']
        },
        {
            id: 'WS-002',
            name: 'Weather Station Beta',
            type: 'Basic',
            serial: 'WS2024002',
            location: 'Airport',
            status: 'offline',
            lastSeen: '2024-01-14 09:15',
            firmware: 'v2.0.8',
            sensors: ['Temperature', 'Humidity']
        },
        {
            id: 'WS-003',
            name: 'Weather Station Gamma',
            type: 'Advanced',
            serial: 'WS2024003',
            location: 'Industrial Park',
            status: 'maintenance',
            lastSeen: '2024-01-15 12:45',
            firmware: 'v2.1.6',
            sensors: ['Temperature', 'Humidity', 'Wind Speed', 'Rainfall', 'Pressure']
        }
    ];

    const tabs = [
        { id: 'registry', label: 'Device Registry', icon: <Cpu size={18} /> },
        { id: 'configuration', label: 'Device Configuration', icon: <Settings size={18} /> },
        { id: 'firmware', label: 'Firmware & Updates', icon: <FileText size={18} /> },
        { id: 'connectivity', label: 'Connectivity Map', icon: <Map size={18} /> }
    ];

    const renderRegistry = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    IoT Device Registry
                </h2>
                <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                    } text-white transition`}>
                    <Plus size={18} />
                    Add Device
                </button>
            </div>

            <div className={`rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className={`${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                            <tr>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Station ID
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Name
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Type
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Serial Number
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Location
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Status
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Last Seen
                                </th>
                                <th className={`px-4 py-3 text-left text-sm font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className={`${isDarkTheme ? 'divide-slate-700' : 'divide-gray-200'} divide-y`}>
                            {sampleDevices.map((device) => (
                                <tr key={device.id} className={`${isDarkTheme ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} transition`}>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        {device.id}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        {device.name}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {device.type}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {device.serial}
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {device.location}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${device.status === 'online' ? 'bg-green-100 text-green-800' :
                                            device.status === 'offline' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {device.status === 'online' ? <Wifi size={12} className="mr-1" /> :
                                                device.status === 'offline' ? <WifiOff size={12} className="mr-1" /> :
                                                    <AlertTriangle size={12} className="mr-1" />}
                                            {device.status}
                                        </span>
                                    </td>
                                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {device.lastSeen}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => setSelectedDevice(device)}
                                                className={`p-1 rounded ${isDarkTheme ? 'hover:bg-slate-600' : 'hover:bg-gray-200'} transition`}
                                            >
                                                <Edit size={16} className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'} />
                                            </button>
                                            <button className={`p-1 rounded ${isDarkTheme ? 'hover:bg-slate-600' : 'hover:bg-gray-200'} transition`}>
                                                <RefreshCw size={16} className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const renderConfiguration = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    Device Configuration
                </h2>
                <div className="flex gap-2">
                    <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'
                        } text-white transition`}>
                        <CheckCircle size={18} />
                        Apply to All
                    </button>
                    <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                        } text-white transition`}>
                        <Settings size={18} />
                        Bulk Config
                    </button>
                </div>
            </div>

            {selectedDevice ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Device Info Panel */}
                    <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Device Information
                        </h3>
                        <div className="space-y-3">
                            <div>
                                <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Device ID
                                </label>
                                <p className={`text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedDevice.id}
                                </p>
                            </div>
                            <div>
                                <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Serial Number
                                </label>
                                <p className={`text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedDevice.serial}
                                </p>
                            </div>
                            <div>
                                <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Current Firmware
                                </label>
                                <p className={`text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedDevice.firmware}
                                </p>
                            </div>
                            <div>
                                <label className={`block text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Active Sensors
                                </label>
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {selectedDevice.sensors.map((sensor, index) => (
                                        <span key={index} className={`px-2 py-1 rounded text-xs ${isDarkTheme ? 'bg-slate-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                                            {sensor}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Configuration Panel */}
                    <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Communication Settings
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Update Frequency
                                </label>
                                <select className={`w-full px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                    }`}>
                                    <option>Every 1 minute</option>
                                    <option>Every 5 minutes</option>
                                    <option>Every 15 minutes</option>
                                    <option>Every 30 minutes</option>
                                    <option>Every hour</option>
                                </select>
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Transmission Protocol
                                </label>
                                <select className={`w-full px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                    }`}>
                                    <option>MQTT</option>
                                    <option>HTTP</option>
                                    <option>CoAP</option>
                                    <option>LoRaWAN</option>
                                </select>
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Data Encryption
                                </label>
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" defaultChecked className="rounded" />
                                    <span className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Enable TLS/SSL
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Backup Frequency
                                </label>
                                <select className={`w-full px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                    }`}>
                                    <option>Daily</option>
                                    <option>Weekly</option>
                                    <option>Monthly</option>
                                    <option>Never</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Sensor Thresholds Panel */}
                    <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Sensor Thresholds
                        </h3>
                        <div className="space-y-4">
                            {selectedDevice.sensors.includes('Temperature') && (
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Temperature Alert (°C)
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            defaultValue="-10"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            defaultValue="45"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                    </div>
                                </div>
                            )}

                            {selectedDevice.sensors.includes('Humidity') && (
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Humidity Alert (%)
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            defaultValue="20"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            defaultValue="90"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                    </div>
                                </div>
                            )}

                            {selectedDevice.sensors.includes('Wind Speed') && (
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Wind Speed Alert (km/h)
                                    </label>
                                    <input
                                        type="number"
                                        defaultValue="60"
                                        className={`w-full px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                            }`}
                                    />
                                </div>
                            )}

                            {selectedDevice.sensors.includes('Rainfall') && (
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Rainfall Alert (mm/h)
                                    </label>
                                    <input
                                        type="number"
                                        defaultValue="50"
                                        className={`w-full px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                            }`}
                                    />
                                </div>
                            )}

                            {selectedDevice.sensors.includes('Pressure') && (
                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Pressure Alert (hPa)
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            defaultValue="950"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            defaultValue="1050"
                                            className={`flex-1 px-3 py-2 border rounded-lg ${isDarkTheme ? 'border-slate-600 bg-slate-700 text-white' : 'border-gray-300 bg-white text-gray-900'
                                                }`}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="lg:col-span-3 flex justify-end gap-4 mt-6">
                        <button className={`px-6 py-2 rounded-lg ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'
                            } text-white transition`}>
                            Save Configuration
                        </button>
                        <button className={`px-6 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                            } text-white transition`}>
                            Test Connection
                        </button>
                        <button
                            onClick={() => setSelectedDevice(null)}
                            className={`px-6 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-600 hover:bg-gray-700' : 'bg-gray-500 hover:bg-gray-600'
                                } text-white transition`}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div className={`p-8 text-center rounded-lg border-2 border-dashed ${isDarkTheme ? 'border-slate-600 text-gray-400' : 'border-gray-300 text-gray-500'
                    }`}>
                    <Settings size={48} className="mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">No Device Selected</p>
                    <p>Select a device from the registry to configure its settings</p>
                </div>
            )}
        </div>
    );

    const renderFirmware = () => (
        <div className="space-y-6">
            <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Firmware & Update Logs
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Current Firmware Versions
                    </h3>

                    <div className="space-y-4">
                        {sampleDevices.map((device) => (
                            <div key={device.id} className={`p-4 rounded-lg ${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            {device.name}
                                        </p>
                                        <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            ID: {device.id}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            {device.firmware}
                                        </p>
                                        <p className={`text-sm ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>
                                            Up to date
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Update History
                    </h3>

                    <div className="space-y-4">
                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        Firmware Update v2.1.6
                                    </p>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        Applied to WS-003 on 2024-01-15 10:30
                                    </p>
                                </div>
                                <CheckCircle size={20} className="text-green-500" />
                            </div>
                        </div>

                        <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        Firmware Update v2.1.4
                                    </p>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        Applied to WS-001 on 2024-01-10 14:15
                                    </p>
                                </div>
                                <CheckCircle size={20} className="text-green-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderConnectivity = () => {
        // Sample connectivity data
        const connectivityData = {
            networkStats: {
                totalDevices: sampleDevices.length,
                onlineDevices: sampleDevices.filter(d => d.status === 'online').length,
                offlineDevices: sampleDevices.filter(d => d.status === 'offline').length,
                maintenanceDevices: sampleDevices.filter(d => d.status === 'maintenance').length,
                averageLatency: '45ms',
                networkUptime: '99.8%'
            },
            connections: [
                { from: 'WS-001', to: 'Gateway-A', strength: 'Excellent', protocol: 'MQTT' },
                { from: 'WS-002', to: 'Gateway-B', strength: 'Good', protocol: 'HTTP' },
                { from: 'WS-003', to: 'Gateway-A', strength: 'Fair', protocol: 'MQTT' }
            ]
        };

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Device Connectivity Map
                    </h2>
                    <div className="flex gap-2">
                        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
                            } text-white transition`}>
                            <RefreshCw size={18} />
                            Refresh Map
                        </button>
                        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'
                            } text-white transition`}>
                            <CheckCircle size={18} />
                            Test All
                        </button>
                    </div>
                </div>

                {/* Network Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <Cpu size={20} className={isDarkTheme ? 'text-blue-400' : 'text-blue-600'} />
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Total Devices
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.totalDevices}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <Wifi size={20} className="text-green-500" />
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Online
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.onlineDevices}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <WifiOff size={20} className="text-red-500" />
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Offline
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.offlineDevices}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <AlertTriangle size={20} className="text-yellow-500" />
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Maintenance
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.maintenanceDevices}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-purple-500"></div>
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Avg Latency
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.averageLatency}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`p-4 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={20} className="text-green-500" />
                            <div>
                                <p className={`text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Network Uptime
                                </p>
                                <p className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {connectivityData.networkStats.networkUptime}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Visualization */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Network Topology */}
                    <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Network Topology
                        </h3>
                        <div className="relative h-64 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-700 dark:to-slate-800 rounded-lg overflow-hidden">
                            {/* Simplified network visualization */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <Map size={48} className={`mx-auto mb-2 ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`} />
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        Interactive Network Map
                                    </p>
                                </div>
                            </div>

                            {/* Device nodes */}
                            <div className="absolute top-4 left-4">
                                <div className="flex items-center gap-2 bg-white dark:bg-slate-600 px-3 py-2 rounded-lg shadow">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-sm font-medium">Gateway-A</span>
                                </div>
                            </div>

                            <div className="absolute top-4 right-4">
                                <div className="flex items-center gap-2 bg-white dark:bg-slate-600 px-3 py-2 rounded-lg shadow">
                                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                    <span className="text-sm font-medium">Gateway-B</span>
                                </div>
                            </div>

                            <div className="absolute bottom-4 left-1/4">
                                <div className="flex items-center gap-2 bg-white dark:bg-slate-600 px-3 py-2 rounded-lg shadow">
                                    <Wifi size={16} className="text-green-500" />
                                    <span className="text-sm font-medium">WS-001</span>
                                </div>
                            </div>

                            <div className="absolute bottom-4 right-1/4">
                                <div className="flex items-center gap-2 bg-white dark:bg-slate-600 px-3 py-2 rounded-lg shadow">
                                    <WifiOff size={16} className="text-red-500" />
                                    <span className="text-sm font-medium">WS-002</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Connection Details */}
                    <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                        <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Connection Details
                        </h3>
                        <div className="space-y-4">
                            {connectivityData.connections.map((conn, index) => (
                                <div key={index} className={`p-4 rounded-lg ${isDarkTheme ? 'bg-slate-700' : 'bg-gray-50'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                                {conn.from} → {conn.to}
                                            </p>
                                            <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                                Protocol: {conn.protocol}
                                            </p>
                                        </div>
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${conn.strength === 'Excellent' ? 'bg-green-100 text-green-800' :
                                                conn.strength === 'Good' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {conn.strength}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                                            <div className={`h-2 rounded-full ${conn.strength === 'Excellent' ? 'bg-green-500 w-4/5' :
                                                    conn.strength === 'Good' ? 'bg-blue-500 w-3/5' :
                                                        'bg-yellow-500 w-2/5'
                                                }`}></div>
                                        </div>
                                        <span className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {conn.strength === 'Excellent' ? '85%' :
                                                conn.strength === 'Good' ? '65%' : '45%'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Device Status Grid */}
                <div className={`p-6 rounded-lg border ${isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <h3 className={`text-lg font-semibold mb-4 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Device Status Overview
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {sampleDevices.map((device) => (
                            <div key={device.id} className={`p-4 rounded-lg border ${device.status === 'online' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                                    device.status === 'offline' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                                        'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                                }`}>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        {device.status === 'online' ? <Wifi size={20} className="text-green-600" /> :
                                            device.status === 'offline' ? <WifiOff size={20} className="text-red-600" /> :
                                                <AlertTriangle size={20} className="text-yellow-600" />}
                                        <span className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            {device.name}
                                        </span>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${device.status === 'online' ? 'bg-green-100 text-green-800' :
                                            device.status === 'offline' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {device.status}
                                    </span>
                                </div>
                                <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {device.location}
                                </p>
                                <p className={`text-xs mt-1 ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Last seen: {device.lastSeen}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${activeTab === tab.id
                            ? isDarkTheme ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                            : isDarkTheme ? 'bg-slate-700 text-gray-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="mt-6">
                {activeTab === 'registry' && renderRegistry()}
                {activeTab === 'configuration' && renderConfiguration()}
                {activeTab === 'firmware' && renderFirmware()}
                {activeTab === 'connectivity' && renderConnectivity()}
            </div>
        </div>
    );
};

export default IoTIntegration;
