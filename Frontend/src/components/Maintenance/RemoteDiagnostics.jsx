import React, { useState, useEffect } from 'react';
import {
    Wifi, WifiOff, Activity, Zap, Thermometer, Droplets, Wind,
    Eye, Settings, Play, Square, RefreshCw, AlertTriangle,
    CheckCircle, Clock, MapPin, Signal, Cpu, HardDrive,
    Battery, Gauge, TrendingUp, TrendingDown, Minus
} from 'lucide-react';

const RemoteDiagnostics = ({ isDarkTheme }) => {
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [diagnosticMode, setDiagnosticMode] = useState('overview');
    const [isRunningTest, setIsRunningTest] = useState(false);
    const [testResults, setTestResults] = useState({});

    // Mock device data
    const [devices, setDevices] = useState([
        {
            id: 'WS-101',
            name: 'Weather Station Alpha',
            location: 'Manila, Philippines',
            status: 'online',
            lastPing: '2024-01-15 14:30:00',
            batteryLevel: 85,
            signalStrength: 95,
            sensors: {
                temperature: { value: 28.5, unit: '°C', status: 'normal' },
                humidity: { value: 65, unit: '%', status: 'normal' },
                pressure: { value: 1013.2, unit: 'hPa', status: 'normal' },
                windSpeed: { value: 12.3, unit: 'km/h', status: 'normal' },
                windDirection: { value: 180, unit: '°', status: 'normal' },
                rainfall: { value: 0, unit: 'mm', status: 'normal' }
            },
            systemHealth: {
                cpu: 45,
                memory: 62,
                storage: 78,
                uptime: '15d 4h 23m'
            }
        },
        {
            id: 'WS-102',
            name: 'Weather Station Beta',
            location: 'Cebu, Philippines',
            status: 'online',
            lastPing: '2024-01-15 14:29:45',
            batteryLevel: 92,
            signalStrength: 88,
            sensors: {
                temperature: { value: 31.2, unit: '°C', status: 'normal' },
                humidity: { value: 72, unit: '%', status: 'normal' },
                pressure: { value: 1011.8, unit: 'hPa', status: 'normal' },
                windSpeed: { value: 8.7, unit: 'km/h', status: 'normal' },
                windDirection: { value: 135, unit: '°', status: 'normal' },
                rainfall: { value: 2.5, unit: 'mm', status: 'warning' }
            },
            systemHealth: {
                cpu: 38,
                memory: 55,
                storage: 82,
                uptime: '22d 12h 45m'
            }
        },
        {
            id: 'WS-103',
            name: 'Weather Station Gamma',
            location: 'Davao, Philippines',
            status: 'offline',
            lastPing: '2024-01-15 12:15:30',
            batteryLevel: 15,
            signalStrength: 0,
            sensors: {
                temperature: { value: null, unit: '°C', status: 'offline' },
                humidity: { value: null, unit: '%', status: 'offline' },
                pressure: { value: null, unit: 'hPa', status: 'offline' },
                windSpeed: { value: null, unit: 'km/h', status: 'offline' },
                windDirection: { value: null, unit: '°', status: 'offline' },
                rainfall: { value: null, unit: 'mm', status: 'offline' }
            },
            systemHealth: {
                cpu: 0,
                memory: 0,
                storage: 0,
                uptime: '0d 0h 0m'
            }
        },
        {
            id: 'WS-104',
            name: 'Weather Station Delta',
            location: 'Baguio, Philippines',
            status: 'maintenance',
            lastPing: '2024-01-15 13:45:12',
            batteryLevel: 67,
            signalStrength: 76,
            sensors: {
                temperature: { value: 18.3, unit: '°C', status: 'normal' },
                humidity: { value: 85, unit: '%', status: 'warning' },
                pressure: { value: 1025.4, unit: 'hPa', status: 'normal' },
                windSpeed: { value: 25.6, unit: 'km/h', status: 'warning' },
                windDirection: { value: 270, unit: '°', status: 'normal' },
                rainfall: { value: 15.2, unit: 'mm', status: 'normal' }
            },
            systemHealth: {
                cpu: 72,
                memory: 89,
                storage: 91,
                uptime: '8d 16h 33m'
            }
        }
    ]);

    const statusColors = {
        online: 'text-green-400',
        offline: 'text-red-400',
        maintenance: 'text-yellow-400'
    };

    const statusIcons = {
        online: <Wifi size={16} className="text-green-400" />,
        offline: <WifiOff size={16} className="text-red-400" />,
        maintenance: <Settings size={16} className="text-yellow-400" />
    };

    const sensorIcons = {
        temperature: <Thermometer size={20} />,
        humidity: <Droplets size={20} />,
        pressure: <Gauge size={20} />,
        windSpeed: <Wind size={20} />,
        windDirection: <Wind size={20} />,
        rainfall: <Droplets size={20} />
    };

    const sensorStatusColors = {
        normal: 'text-green-400',
        warning: 'text-yellow-400',
        critical: 'text-red-400',
        offline: 'text-gray-400'
    };

    const runDiagnosticTest = async (deviceId, testType) => {
        setIsRunningTest(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        const results = {
            connectivity: Math.random() > 0.1 ? 'passed' : 'failed',
            sensorCalibration: Math.random() > 0.15 ? 'passed' : 'failed',
            powerSupply: Math.random() > 0.05 ? 'passed' : 'failed',
            dataTransmission: Math.random() > 0.1 ? 'passed' : 'failed'
        };

        setTestResults(prev => ({ ...prev, [deviceId]: { ...prev[deviceId], [testType]: results } }));
        setIsRunningTest(false);
    };

    const sendRemoteCommand = async (deviceId, command) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert(`Command "${command}" sent to ${deviceId}`);
    };

    const DeviceCard = ({ device }) => {
        const statusStyles = {
            online: isDarkTheme ? 'border-green-500 bg-green-500/10' : 'border-green-500 bg-green-50',
            offline: isDarkTheme ? 'border-red-500 bg-red-500/10' : 'border-red-500 bg-red-50',
            maintenance: isDarkTheme ? 'border-yellow-500 bg-yellow-500/10' : 'border-yellow-500 bg-yellow-50'
        };

        return (
            <div
                className={`p-4 rounded-lg cursor-pointer transition-all border-2 ${statusStyles[device.status]} ${selectedDevice?.id === device.id
                    ? 'ring-2 ring-blue-500 shadow-lg'
                    : 'shadow-md'
                    }`}
                onClick={() => setSelectedDevice(device)}
            >
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                        {statusIcons[device.status]}
                        <div>
                            <h3 className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                {device.name}
                            </h3>
                            <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                                {device.id} • {device.location}
                            </p>
                        </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[device.status]} bg-current bg-opacity-10`}>
                        {device.status.toUpperCase()}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Battery size={14} className="text-green-400" />
                        <span>{device.batteryLevel}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Signal size={14} className="text-blue-400" />
                        <span>{device.signalStrength}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={14} className="text-gray-400" />
                        <span>{device.lastPing.split(' ')[1]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Activity size={14} className="text-purple-400" />
                        <span>{device.systemHealth.uptime}</span>
                    </div>
                </div>
            </div>
        );
    };

    const SensorGrid = ({ sensors }) => {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(sensors).map(([key, sensor]) => (
                    <div key={key} className={`p-3 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                {sensorIcons[key]}
                                <span className={`font-medium capitalize ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {key.replace(/([A-Z])/g, ' $1')}
                                </span>
                            </div>
                            <div className={`text-sm font-semibold ${sensorStatusColors[sensor.status]}`}>
                                {sensor.value !== null ? `${sensor.value} ${sensor.unit}` : 'N/A'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    // Calculate status counts
    const statusCounts = devices.reduce((acc, device) => {
        acc[device.status] = (acc[device.status] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className={`min-h-screen p-6 ${isDarkTheme ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Remote Diagnostics</h1>

                {/* Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                        <div className="flex items-center gap-3">
                            {statusIcons.online}
                            <div>
                                <div className={`text-2xl font-bold ${statusColors.online}`}>{statusCounts.online || 0}</div>
                                <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Online</div>
                            </div>
                        </div>
                    </div>
                    <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                        <div className="flex items-center gap-3">
                            {statusIcons.offline}
                            <div>
                                <div className={`text-2xl font-bold ${statusColors.offline}`}>{statusCounts.offline || 0}</div>
                                <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Offline</div>
                            </div>
                        </div>
                    </div>
                    <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                        <div className="flex items-center gap-3">
                            {statusIcons.maintenance}
                            <div>
                                <div className={`text-2xl font-bold ${statusColors.maintenance}`}>{statusCounts.maintenance || 0}</div>
                                <div className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Maintenance</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {devices.map(device => <DeviceCard key={device.id} device={device} />)}
                </div>

                {selectedDevice && (
                    <div className={`p-6 rounded-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-gray-50'}`}>
                        <h2 className="text-xl font-semibold mb-4">{selectedDevice.name} - Detailed Diagnostics</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-lg font-medium mb-3">Sensor Readings</h3>
                                <SensorGrid sensors={selectedDevice.sensors} />
                            </div>

                            <div>
                                <h3 className="text-lg font-medium mb-3">System Health</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span>CPU Usage:</span>
                                        <span>{selectedDevice.systemHealth.cpu}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Memory:</span>
                                        <span>{selectedDevice.systemHealth.memory}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Storage:</span>
                                        <span>{selectedDevice.systemHealth.storage}%</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Uptime:</span>
                                        <span>{selectedDevice.systemHealth.uptime}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h3 className="text-lg font-medium mb-3">Diagnostic Controls</h3>
                            <div className="flex gap-4">
                                <button
                                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                    onClick={() => runDiagnosticTest(selectedDevice.id, 'full')}
                                    disabled={isRunningTest}
                                >
                                    {isRunningTest ? 'Running...' : 'Run Full Diagnostics'}
                                </button>
                                <button
                                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                    onClick={() => sendRemoteCommand(selectedDevice.id, 'reboot')}
                                >
                                    Reboot Device
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RemoteDiagnostics;
