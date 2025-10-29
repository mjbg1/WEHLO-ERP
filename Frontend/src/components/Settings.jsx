import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Palette, User, Mail } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const Settings = () => {
    const [theme, setTheme] = useTheme();

    const [settings, setSettings] = React.useState({
        notifications: {
            email: true,
            push: false,
            sms: false
        },
        language: 'en',
        timezone: 'UTC',
        dateFormat: 'MM/DD/YYYY',
        currency: 'PHP'
    });

    const handleSettingChange = (category, key, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value
            }
        }));
    };

    const handleSave = () => {
        alert('Settings saved successfully!');
    };

    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-full">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">System Settings</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Notifications Settings */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center mb-4">
                        <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Notifications</h3>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                checked={settings.notifications.email}
                                onChange={(e) => handleSettingChange('notifications', 'email', e.target.checked)}
                                className="mr-2 rounded border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            />
                            <span className="text-gray-700 dark:text-gray-300">Email notifications</span>
                        </label>

                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                checked={settings.notifications.push}
                                onChange={(e) => handleSettingChange('notifications', 'push', e.target.checked)}
                                className="mr-2 rounded border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            />
                            <span className="text-gray-700 dark:text-gray-300">Push notifications</span>
                        </label>

                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                checked={settings.notifications.sms}
                                onChange={(e) => handleSettingChange('notifications', 'sms', e.target.checked)}
                                className="mr-2 rounded border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            />
                            <span className="text-gray-700 dark:text-gray-300">SMS notifications</span>
                        </label>
                    </div>
                </div>

                {/* Appearance Settings */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center mb-4">
                        <Palette className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Appearance</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Theme</label>
                            <select
                                value={theme}
                                onChange={(e) => setTheme(e.target.value)}
                                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                                <option value="auto">Auto</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Language</label>
                            <select
                                value={settings.language}
                                onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            >
                                <option value="en">English</option>
                                <option value="es">Spanish</option>
                                <option value="fr">French</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Regional Settings */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center mb-4">
                        <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Regional</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timezone</label>
                            <select
                                value={settings.timezone}
                                onChange={(e) => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            >
                                <option value="UTC">UTC</option>
                                <option value="EST">EST</option>
                                <option value="PST">PST</option>
                                <option value="GMT">GMT</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Format</label>
                            <select
                                value={settings.dateFormat}
                                onChange={(e) => setSettings(prev => ({ ...prev, dateFormat: e.target.value }))}
                                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            >
                                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                            <select
                                value={settings.currency}
                                onChange={(e) => setSettings(prev => ({ ...prev, currency: e.target.value }))}
                                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                            >
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (&#8364;)</option>
                                <option value="GBP">GBP (&#163;)</option>
                                <option value="PHP">PHP (&#8369;)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center mb-4">
                        <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Security</h3>
                    </div>

                    <div className="space-y-4">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white py-2 px-4 rounded-md transition">
                            Change Password
                        </button>
                        <button className="w-full bg-gray-600 hover:bg-gray-700 dark:hover:bg-gray-500 text-white py-2 px-4 rounded-md transition">
                            Enable Two-Factor Authentication
                        </button>
                        <button className="w-full bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 text-white py-2 px-4 rounded-md transition">
                            Log Out All Devices
                        </button>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="mt-6">
                <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white px-6 py-2 rounded-md shadow-md transition"
                >
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default Settings;
