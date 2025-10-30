import React from 'react';

const UserManagement = ({ isDarkTheme }) => (
    <div className="space-y-4">
        <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>User Management</h1>
        <div className={`rounded-xl p-6 ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
            <p>User management interface coming soon...</p>
        </div>
    </div>
);

export default UserManagement;
