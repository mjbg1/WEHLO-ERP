import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, X, MapPin, Tag, AlertCircle } from 'lucide-react';

const InventoryManagement = () => {
    const [inventoryItems, setInventoryItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    const [formData, setFormData] = useState({
        itemName: '',
        model: '',
        category: '',
        location: '',
        status: 'active',
        lastMaintenance: '',
        nextCalibration: '',
        currentValue: ''
    });

    useEffect(() => {
        const initialInventoryItems = [
            {
                id: 1,
                itemName: 'Weather Station WTH-001',
                model: 'WS-5000',
                category: 'Weather Monitoring',
                location: 'Manila',
                status: 'active',
                lastMaintenance: '2024-05-15',
                nextCalibration: '2024-08-15',
                currentValue: '15000'
            },
            {
                id: 2,
                itemName: 'Hydrological Sensor HYD-045',
                model: 'HS-3000',
                category: 'Water Monitoring',
                location: 'Cebu City',
                status: 'active',
                lastMaintenance: '2024-06-01',
                nextCalibration: '2024-09-01',
                currentValue: '8500'
            },
            {
                id: 3,
                itemName: 'Environmental Monitor ENV-112',
                model: 'EM-2500',
                category: 'Environmental',
                location: 'Davao City',
                status: 'inactive',
                lastMaintenance: '2024-04-20',
                nextCalibration: '2024-07-20',
                currentValue: '12000'
            },
            {
                id: 4,
                itemName: 'Air Quality Monitor AQM-089',
                model: 'AQ-7500',
                category: 'Environmental',
                location: 'Quezon City',
                status: 'maintenance',
                lastMaintenance: '2024-06-10',
                nextCalibration: '2024-09-10',
                currentValue: '18000'
            }
        ];
        setInventoryItems(initialInventoryItems);
    }, []);

    const filteredInventoryItems = inventoryItems.filter(item => {
        const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.location.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = filterStatus === 'all' || item.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this inventory item?')) {
            setInventoryItems(inventoryItems.filter(item => item.id !== id));
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData(item);
        setShowModal(true);
    };

    const handleAddInventoryItem = () => {
        setEditingItem(null);
        setFormData({
            itemName: '',
            model: '',
            category: '',
            location: '',
            status: 'active',
            lastMaintenance: '',
            nextCalibration: '',
            currentValue: ''
        });
        setShowModal(true);
    };

    const handleSubmit = () => {
        if (!formData.itemName || !formData.model || !formData.category || !formData.location) {
            alert('Please fill in all required fields');
            return;
        }

        if (editingItem) {
            setInventoryItems(inventoryItems.map(item =>
                item.id === editingItem.id ? { ...formData, id: item.id } : item
            ));
        } else {
            const newItem = {
                ...formData,
                id: Math.max(...inventoryItems.map(i => i.id), 0) + 1
            };
            setInventoryItems([...inventoryItems, newItem]);
        }
        setShowModal(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'inactive': return 'bg-red-100 text-red-800';
            case 'maintenance': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const stats = {
        total: inventoryItems.length,
        active: inventoryItems.filter(i => i.status === 'active').length,
        inactive: inventoryItems.filter(i => i.status === 'inactive').length,
        maintenance: inventoryItems.filter(i => i.status === 'maintenance').length,
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
                    <p className="text-gray-600">Monitor and manage your environmental monitoring inventory</p>
                </div>

                {/* Stats Cards */}
                <div className="flex flex-row gap-4 mb-6">
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between flex-1">
                        <div>
                            <p className="text-sm text-gray-600">Total Inventory Items</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <Tag className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between flex-1">
                        <div>
                            <p className="text-sm text-gray-600">Active</p>
                            <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                        </div>
                        <div className="bg-green-100 p-3 rounded-lg">
                            <AlertCircle className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between flex-1">
                        <div>
                            <p className="text-sm text-gray-600">Inactive</p>
                            <p className="text-2xl font-bold text-red-600">{stats.inactive}</p>
                        </div>
                        <div className="bg-red-100 p-3 rounded-lg">
                            <AlertCircle className="w-6 h-6 text-red-600" />
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between flex-1">
                        <div>
                            <p className="text-sm text-gray-600">Maintenance</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.maintenance}</p>
                        </div>
                        <div className="bg-yellow-100 p-3 rounded-lg">
                            <AlertCircle className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search inventory items by name, model, category, or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="maintenance">Maintenance</option>
                    </select>
                    <button
                        onClick={handleAddInventoryItem}
                        className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Inventory Item</span>
                    </button>
                </div>

                {/* Inventory Items Table */}
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inventory Item Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Maintenance</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Calibration</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredInventoryItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{item.itemName}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {item.model}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {item.category}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            <div className="flex items-center">
                                                <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                                                {item.location}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {item.lastMaintenance}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {item.nextCalibration}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            ${parseInt(item.currentValue).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="text-blue-600 hover:text-blue-900 transition-colors"
                                                    title="Edit inventory item"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="text-red-600 hover:text-red-900 transition-colors"
                                                    title="Delete inventory item"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Empty State */}
                        {filteredInventoryItems.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-gray-400 mb-4">
                                    <Search className="w-12 h-12 mx-auto" />
                                </div>
                                <p className="text-gray-500 text-lg font-medium">No inventory items found</p>
                                <p className="text-gray-400 mt-2">
                                    {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first inventory item'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900">
                                {editingItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Inventory Item Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="itemName"
                                        value={formData.itemName}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., Weather Station WTH-001"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Model *
                                    </label>
                                    <input
                                        type="text"
                                        name="model"
                                        value={formData.model}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., WS-5000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Category *
                                    </label>
                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., Weather Monitoring"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Location *
                                    </label>
                                    <select
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Select Location</option>
                                        <option value="Location 1">Location 1</option>
                                        <option value="Location 2">Location 2</option>
                                        <option value="Manila">Manila</option>
                                        <option value="Cebu">Cebu</option>
                                        <option value="Davao">Davao</option>
                                        <option value="Quezon City">Quezon City</option>
                                        <option value="Makati">Makati</option>
                                        <option value="Pasig">Pasig</option>
                                        <option value="Taguig">Taguig</option>
                                        <option value="Baguio">Baguio</option>
                                        <option value="Iloilo">Iloilo</option>
                                        <option value="Zamboanga">Zamboanga</option>
                                        <option value="Bacolod">Bacolod</option>
                                        <option value="Cagayan de Oro">Cagayan de Oro</option>
                                        <option value="General Santos">General Santos</option>
                                        <option value="Butuan">Butuan</option>
                                        <option value="Tacloban">Tacloban</option>
                                        <option value="Dumaguete">Dumaguete</option>
                                        <option value="Baybay">Baybay</option>
                                        <option value="Ormoc">Ormoc</option>
                                        <option value="Calbayog">Calbayog</option>
                                        <option value="Catbalogan">Catbalogan</option>
                                        <option value="Maasin">Maasin</option>
                                        <option value="Bayugan">Bayugan</option>
                                        <option value="Surigao">Surigao</option>
                                        <option value="Tandag">Tandag</option>
                                        <option value="Bislig">Bislig</option>
                                        <option value="Dapitan">Dapitan</option>
                                        <option value="Dipolog">Dipolog</option>
                                        <option value="Isabela">Isabela</option>
                                        <option value="Pagadian">Pagadian</option>
                                        <option value="Tangub">Tangub</option>
                                        <option value="Ozamis">Ozamis</option>
                                        <option value="Oroquieta">Oroquieta</option>
                                        <option value="Tanjay">Tanjay</option>
                                        <option value="Bais">Bais</option>
                                        <option value="Canlaon">Canlaon</option>
                                        <option value="Guihulngan">Guihulngan</option>
                                        <option value="Himamaylan">Himamaylan</option>
                                        <option value="Kabankalan">Kabankalan</option>
                                        <option value="La Carlota">La Carlota</option>
                                        <option value="Passi">Passi</option>
                                        <option value="Roxas">Roxas</option>
                                        <option value="San Carlos">San Carlos</option>
                                        <option value="Silay">Silay</option>
                                        <option value="Talisay">Talisay</option>
                                        <option value="Victorias">Victorias</option>
                                        <option value="Cadiz">Cadiz</option>
                                        <option value="Escalante">Escalante</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Status *
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="maintenance">Maintenance</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Current Value ($) *
                                    </label>
                                    <input
                                        type="number"
                                        name="currentValue"
                                        value={formData.currentValue}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., 15000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Last Maintenance *
                                    </label>
                                    <input
                                        type="date"
                                        name="lastMaintenance"
                                        value={formData.lastMaintenance}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Next Calibration *
                                    </label>
                                    <input
                                        type="date"
                                        name="nextCalibration"
                                        value={formData.nextCalibration}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    {editingItem ? 'Update Inventory Item' : 'Add Inventory Item'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InventoryManagement;
