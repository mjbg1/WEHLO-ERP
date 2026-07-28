import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2, Edit, X, MapPin, AlertCircle, Building2 } from 'lucide-react';

const VendorsManagement = ({ isDarkTheme }) => {
    const [loading, setLoading] = useState(false);
    const [vendors, setVendors] = useState([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // all | active | inactive

    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);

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
        status: 'active',
    });

    const fetchVendors = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/vendors');
            const data = await res.json();
            setVendors(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error(e);
            setErrorMessage('Failed to load vendors.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVendors();
    }, []);

    const filtered = useMemo(() => {
        const t = searchTerm.trim().toLowerCase();
        return vendors.filter((v) => {
            const matchesSearch =
                (v.name || '').toLowerCase().includes(t) ||
                (v.code || '').toLowerCase().includes(t) ||
                (v.city || '').toLowerCase().includes(t) ||
                (v.country || '').toLowerCase().includes(t);
            const matchesStatus = filterStatus === 'all' || (v.status || 'active') === filterStatus;
            return matchesSearch && matchesStatus;
        });
    }, [vendors, searchTerm, filterStatus]);

    const stats = useMemo(() => {
        const active = vendors.filter((v) => (v.status || 'active') === 'active').length;
        const inactive = vendors.filter((v) => (v.status || 'active') === 'inactive').length;
        return { total: vendors.length, active, inactive };
    }, [vendors]);

    const openCreate = () => {
        setEditing(null);
        setErrorMessage('');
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
            status: 'active',
        });
        setShowModal(true);
    };

    const openEdit = (row) => {
        setEditing(row);
        setErrorMessage('');
        setFormData({
            name: row.name || '',
            code: row.code || '',
            contact_person: row.contact_person || '',
            phone: row.phone || '',
            email: row.email || '',
            address: row.address || '',
            city: row.city || '',
            state: row.state || '',
            postal_code: row.postal_code || '',
            country: row.country || '',
            notes: row.notes || '',
            status: row.status || 'active',
        });
        setShowModal(true);
    };

    const save = async () => {
        setErrorMessage('');

        if (!formData.name.trim()) {
            setErrorMessage('Vendor name is required.');
            return;
        }

        try {
            const payload = {
                ...formData,
                code: formData.code.trim() || null,
                status: formData.status || 'active',
            };

            const url = editing ? `/api/vendors/${editing.id}` : '/api/vendors';
            const method = editing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const j = await res.json().catch(() => ({}));
            if (!res.ok) {
                const msg = j?.message || 'Failed to save vendor.';
                const errors = j?.errors ? Object.values(j.errors).flat().join(', ') : '';
                throw new Error(errors || msg);
            }

            await fetchVendors();
            setShowModal(false);
        } catch (e) {
            console.error(e);
            setErrorMessage(e.message || 'Failed to save vendor.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this vendor?')) return;
        try {
            const res = await fetch(`/api/vendors/${id}`, { method: 'DELETE' });
            if (!res.ok) {
                const j = await res.json().catch(() => ({}));
                throw new Error(j?.message || 'Delete failed');
            }
            setVendors((prev) => prev.filter((v) => v.id !== id));
        } catch (e) {
            console.error(e);
            alert(e.message || 'Delete failed');
        }
    };

    const statusColor = (status) => {
        const s = (status || 'active').toLowerCase();
        if (s === 'active') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
        if (s === 'inactive') return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    };

    return (
        <div className={`p-6 min-h-full ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Vendors</h2>
                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm`}>Manage procurement vendors.</p>
                    </div>

                    <button
                        onClick={openCreate}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                    >
                        <Plus size={18} />
                        New Vendor
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`md:col-span-2 relative`}>
                        <Search className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`} />
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by name, code, city or country..."
                            className={`w-full pl-10 pr-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                        />
                    </div>
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className={`w-full py-2 px-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                        >
                            <option value="all">All Status</option>
                            <option value="active">active</option>
                            <option value="inactive">inactive</option>
                        </select>
                    </div>
                </div>

                {errorMessage && (
                    <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 text-sm">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errorMessage}</span>
                        </div>
                    </div>
                )}

                {loading ? (
                    <div className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>Loading vendors...</div>
                ) : (
                    <div className={`${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'} border rounded-xl shadow-md overflow-hidden`}>
                        <div className={`px-6 py-4 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                            <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Vendor List</h3>
                            <div className="flex items-center gap-2 text-sm">
                                <span className={isDarkTheme ? 'text-gray-400' : 'text-gray-600'}>{stats.total} total</span>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className={`${isDarkTheme ? 'bg-slate-800' : 'bg-gray-50'} ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Code</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Contact</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className={`${isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}`}>
                                    {filtered.length ? (
                                        filtered.map((v) => (
                                            <tr key={v.id} className={isDarkTheme ? 'hover:bg-slate-800/40' : 'hover:bg-gray-50'}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center gap-2">
                                                        <Building2 className="w-4 h-4 text-blue-500" />
                                                        <span className={`text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>{v.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">{v.code || '-'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">{v.contact_person || '-'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className={`w-4 h-4 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`} />
                                                        <span>{[v.city, v.country].filter(Boolean).join(', ') || '-'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColor(v.status)}`}>{v.status}</span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                                                    <div className="inline-flex items-center gap-2">
                                                        <button onClick={() => openEdit(v)} className="text-blue-600 hover:text-blue-900" title="Edit">
                                                            <Edit className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleDelete(v.id)} className="text-red-600 hover:text-red-900" title="Delete">
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className={`px-6 py-10 text-center text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                                No vendors found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className={`${isDarkTheme ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-gray-900 border-gray-200'} border rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`}>
                            <div className={`p-6 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                                <h3 className="text-xl font-bold">{editing ? 'Edit Vendor' : 'New Vendor'}</h3>
                                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                {errorMessage && (
                                    <div className="rounded-lg p-3 bg-red-50 border border-red-200 text-red-800 text-sm">
                                        {errorMessage}
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Name *</label>
                                        <input value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Code</label>
                                        <input value={formData.code} onChange={(e) => setFormData((p) => ({ ...p, code: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Contact Person</label>
                                        <input value={formData.contact_person} onChange={(e) => setFormData((p) => ({ ...p, contact_person: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Phone</label>
                                        <input value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Email</label>
                                        <input value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Status</label>
                                        <select value={formData.status} onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
                                            <option value="active">active</option>
                                            <option value="inactive">inactive</option>
                                        </select>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium mb-1">Address</label>
                                        <textarea rows={3} value={formData.address} onChange={(e) => setFormData((p) => ({ ...p, address: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">City</label>
                                        <input value={formData.city} onChange={(e) => setFormData((p) => ({ ...p, city: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Country</label>
                                        <input value={formData.country} onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">State</label>
                                        <input value={formData.state} onChange={(e) => setFormData((p) => ({ ...p, state: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Postal Code</label>
                                        <input value={formData.postal_code} onChange={(e) => setFormData((p) => ({ ...p, postal_code: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium mb-1">Notes</label>
                                        <textarea rows={3} value={formData.notes} onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))} className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`} />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-3 border-t">
                                    <button onClick={() => setShowModal(false)} className={`px-4 py-2 rounded-lg border ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white hover:bg-slate-900' : 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50'}`}>
                                        Cancel
                                    </button>
                                    <button onClick={save} className={`px-4 py-2 rounded-lg text-white ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
                                        {editing ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VendorsManagement;

