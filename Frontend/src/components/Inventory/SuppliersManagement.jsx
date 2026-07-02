import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, X, MapPin, Tag, AlertCircle } from 'lucide-react';

const SuppliersManagement = ({ isDarkTheme }) => {
    const [suppliers, setSuppliers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [errorMessage, setErrorMessage] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        code: '',
        contact_person: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        state: '',
        postal_code: '',
        country: '',
        notes: '',
        status: 'active'
    });

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const fetchSuppliers = async () => {
        try {
            const response = await fetch('/api/suppliers');
            const data = await response.json();
            setSuppliers(data);
        } catch (error) {
            console.error('Error fetching suppliers:', error);
        }
    };

    const filteredSuppliers = suppliers.filter(supplier => {
        const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.country.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = filterStatus === 'all' || supplier.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this supplier?')) {
            try {
                await fetch(`/api/suppliers/${id}`, { method: 'DELETE' });
                fetchSuppliers();
            } catch (error) {
                console.error('Error deleting supplier:', error);
            }
        }
    };

    const handleEdit = (supplier) => {
        setEditingSupplier(supplier);
        setFormData(supplier);
        setShowModal(true);
    };

    const handleAddSupplier = () => {
        setEditingSupplier(null);
        setFormData({
            name: '',
            code: '',
            contact_person: '',
            phone: '',
            email: '',
            address: '',
            city: '',
            state: '',
            postal_code: '',
            country: '',
            notes: '',
            status: 'active'
        });
        setShowModal(true);
    };

    const handleSubmit = async () => {
        setErrorMessage('');
        if (!formData.name) {
            setErrorMessage('Please fill in the required fields');
            return;
        }

        try {
            const method = editingSupplier ? 'PUT' : 'POST';
            const url = editingSupplier ? `/api/suppliers/${editingSupplier.id}` : '/api/suppliers';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                fetchSuppliers();
                setShowModal(false);
                setErrorMessage('');
            } else {
                const errorData = await response.json();
                if (errorData.errors) {
                    const messages = Object.values(errorData.errors).flat().join(', ');
                    setErrorMessage(messages);
                } else {
                    setErrorMessage(errorData.message || 'Error saving supplier');
                }
            }
        } catch (error) {
            setErrorMessage('Network error. Please try again.');
            console.error('Error saving supplier:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'inactive': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const stats = {
        total: suppliers.length,
        active: suppliers.filter(s => s.status === 'active').length,
        inactive: suppliers.filter(s => s.status === 'inactive').length,
    };

    return (
        <div className={`min-h-screen p-6 ${isDarkTheme ? 'bg-slate-950' : 'bg-gray-50'}`}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className={`text-3xl font-bold mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Suppliers Management</h1>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Manage your suppliers and their information</p>
                </div>

                {/* Stats Cards */}
                <div className="flex flex-row gap-4 mb-6">
                    <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} p-4 rounded-lg border shadow-sm flex items-center justify-between flex-1`}>
                        <div>
                            <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Total Suppliers</p>
                            <p className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{stats.total}</p>
                        </div>
                        <div className={`${isDarkTheme ? 'bg-blue-900' : 'bg-blue-100'} p-3 rounded-lg`}>
                            <Tag className={`w-6 h-6 ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`} />
                        </div>
                    </div>
                    <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} p-4 rounded-lg border shadow-sm flex items-center justify-between flex-1`}>
                        <div>
                            <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Active</p>
                            <p className={`text-2xl font-bold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>{stats.active}</p>
                        </div>
                        <div className={`${isDarkTheme ? 'bg-green-900' : 'bg-green-100'} p-3 rounded-lg`}>
                            <AlertCircle className={`w-6 h-6 ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`} />
                        </div>
                    </div>
                    <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} p-4 rounded-lg border shadow-sm flex items-center justify-between flex-1`}>
                        <div>
                            <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>Inactive</p>
                            <p className={`text-2xl font-bold ${isDarkTheme ? 'text-red-400' : 'text-red-600'}`}>{stats.inactive}</p>
                        </div>
                        <div className={`${isDarkTheme ? 'bg-red-900' : 'bg-red-100'} p-3 rounded-lg`}>
                            <AlertCircle className={`w-6 h-6 ${isDarkTheme ? 'text-red-400' : 'text-red-600'}`} />
                        </div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className={`w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`} />
                        <input
                            type="text"
                            placeholder="Search suppliers by name, code, city, or country..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${isDarkTheme ? 'bg-slate-800 border-slate-600 text-white placeholder-gray-400' : 'border-gray-300 bg-white text-gray-900'}`}
                        />
                    </div>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${isDarkTheme ? 'bg-slate-800 border-slate-600 text-white' : 'border-gray-300 bg-white text-gray-900'}`}
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <button
                        onClick={handleAddSupplier}
                        className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Supplier</span>
                    </button>
                </div>

                {/* Suppliers Table */}
                <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border rounded-lg overflow-hidden shadow-sm`}>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className={`${isDarkTheme ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-200'}`}>
                                <tr>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Name</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Code</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Contact Person</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Phone</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Email</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Location</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Status</th>
                                    <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>Actions</th>
                                </tr>
                            </thead>
                            <tbody className={`${isDarkTheme ? 'bg-slate-800 divide-slate-700' : 'bg-white divide-gray-200'} divide-y`}>
                                {filteredSuppliers.map((supplier) => (
                                    <tr key={supplier.id} className={`${isDarkTheme ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} transition-colors`}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{supplier.name}</div>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {supplier.code}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {supplier.contact_person}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {supplier.phone}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {supplier.email}
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                            <div className="flex items-center">
                                                <MapPin className={`w-3 h-3 mr-1 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`} />
                                                {supplier.city}, {supplier.country}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(supplier.status)}`}>
                                                {supplier.status}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                            <div className="flex items-center space-x-3">
                                                <button
                                                    onClick={() => handleEdit(supplier)}
                                                    className="text-blue-600 hover:text-blue-900 transition-colors"
                                                    title="Edit supplier"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(supplier.id)}
                                                    className="text-red-600 hover:text-red-900 transition-colors"
                                                    title="Delete supplier"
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
                        {filteredSuppliers.length === 0 && (
                            <div className="text-center py-12">
                                <div className={`mb-4 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                                    <Search className="w-12 h-12 mx-auto" />
                                </div>
                                <p className={`text-lg font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>No suppliers found</p>
                                <p className={`mt-2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}>
                                    {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first supplier'}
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
                                {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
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
                                        Supplier Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., ABC Supplies Inc."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Supplier Code
                                    </label>
                                    <input
                                        type="text"
                                        name="code"
                                        value={formData.code}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., SUP-001"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Contact Person
                                    </label>
                                    <input
                                        type="text"
                                        name="contact_person"
                                        value={formData.contact_person}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., +1-555-123-4567"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., contact@supplier.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Status
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Address
                                    </label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Street address"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        City
                                    </label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., Manila"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        State/Province
                                    </label>
                                    <input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., Metro Manila"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Postal Code
                                    </label>
                                    <input
                                        type="text"
                                        name="postal_code"
                                        value={formData.postal_code}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., 1000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Country
                                    </label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="e.g., Philippines"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Notes
                                    </label>
                                    <textarea
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleInputChange}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Additional notes about the supplier"
                                    />
                                </div>
                            </div>

                            {errorMessage && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                    <div className="flex">
                                        <AlertCircle className="w-5 h-5 text-red-400" />
                                        <div className="ml-3">
                                            <p className="text-sm text-red-800">{errorMessage}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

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
                                    {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SuppliersManagement;
