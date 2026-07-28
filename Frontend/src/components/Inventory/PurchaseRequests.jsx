import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, X, Trash2, Edit, FileText } from 'lucide-react';

const PurchaseRequests = ({ isDarkTheme }) => {
    const [loading, setLoading] = useState(true);
    const [requests, setRequests] = useState([]);
    const [vendors, setVendors] = useState([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);

    const [formData, setFormData] = useState({
        request_number: '',
        vendor_id: '',
        requested_by: '',
        status: 'pending',
        notes: '',
        requested_date: '',
    });

    const [errorMessage, setErrorMessage] = useState('');
    const [reportModalOpen, setReportModalOpen] = useState(false);
    const [reportText, setReportText] = useState('');

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const [rRes, vRes] = await Promise.all([
                    fetch('/api/purchase-requests'),
                    fetch('/api/vendors'),
                ]);

                const parseJsonOrThrow = async (res) => {
                    const contentType = res.headers.get('content-type') || '';
                    if (!contentType.includes('application/json')) {
                        const text = await res.text();
                        throw new Error(`Non-JSON response (status ${res.status}): ${text.slice(0, 200)}`);
                    }
                    return res.json();
                };

                const rJson = await parseJsonOrThrow(rRes);
                const vJson = await parseJsonOrThrow(vRes);
                setRequests(rJson);
                setVendors(vJson);
            } catch (e) {
                console.error(e);
                setErrorMessage('Failed to load purchase requests/vendors.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const vendorById = useMemo(() => {
        const map = {};
        for (const v of vendors) map[v.id] = v;
        return map;
    }, [vendors]);

    const filtered = useMemo(() => {
        const t = searchTerm.trim().toLowerCase();
        return requests.filter((r) => {
            const matchesSearch =
                (r.request_number || '').toLowerCase().includes(t) ||
                (vendorById[r.vendor_id]?.name || '').toLowerCase().includes(t) ||
                (r.status || '').toLowerCase().includes(t);
            const matchesStatus = statusFilter === 'all' || (r.status || '').toLowerCase() === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [requests, searchTerm, statusFilter, vendorById]);

    const statusPill = (status) => {
        const s = (status || '').toLowerCase();
        if (s === 'pending') return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        if (s === 'approved') return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
        if (s === 'rejected') return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
        if (s === 'completed') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    };

    const resetForm = () => {
        setEditing(null);
        setFormData({
            request_number: '',
            vendor_id: '',
            requested_by: '',
            status: 'pending',
            notes: '',
            requested_date: new Date().toISOString().slice(0, 10),
        });
    };

    const openCreate = () => {
        setErrorMessage('');
        resetForm();
        setShowModal(true);
    };

    const openEdit = (row) => {
        setErrorMessage('');
        setEditing(row);
        setFormData({
            request_number: row.request_number || '',
            vendor_id: row.vendor_id || '',
            requested_by: row.requested_by || '',
            status: row.status || 'pending',
            notes: row.notes || '',
            requested_date: row.requested_date || '',
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this purchase request?')) return;
        try {
            const res = await fetch(`/api/purchase-requests/${id}`, { method: 'DELETE' });
            if (!res.ok) {
                const contentType = res.headers.get('content-type') || '';
                let j = {};
                try {
                    if (contentType.includes('application/json')) j = await res.json();
                    else j = { message: await res.text() };
                } catch (_) { }
                throw new Error(j.message || 'Delete failed');
            }
            setRequests((prev) => prev.filter((r) => r.id !== id));
        } catch (e) {
            console.error(e);
            alert(e.message || 'Delete failed');
        }
    };

    const save = async () => {
        setErrorMessage('');

        if (!formData.request_number.trim()) return setErrorMessage('Request number is required.');
        if (!formData.vendor_id) return setErrorMessage('Vendor is required.');

        const payload = {
            ...formData,
            vendor_id: Number(formData.vendor_id),
        };

        try {
            const url = editing ? `/api/purchase-requests/${editing.id}` : '/api/purchase-requests';
            const method = editing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const contentType = res.headers.get('content-type') || '';
            let j = {};
            try {
                if (contentType.includes('application/json')) j = await res.json();
                else j = { message: await res.text() };
            } catch (_) { }
            if (!res.ok) throw new Error(j.message || 'Failed to save');

            const refreshed = editing ? requests.map((r) => (r.id === editing.id ? j : r)) : [j, ...requests];
            setRequests(refreshed);
            setShowModal(false);
        } catch (e) {
            console.error(e);
            // Laravel validation errors shape: { errors: { field: [..] } }
            if (e?.message) setErrorMessage(e.message);
            else setErrorMessage('Failed to save purchase request.');
        }
    };

    const generateReport = (row) => {
        const v = vendorById[row.vendor_id];
        const text = `Purchase Request Report\n=======================\n\n` +
            `Request #: ${row.request_number}\n` +
            `Vendor: ${v ? v.name : row.vendor_id}\n` +
            `Requested By: ${row.requested_by || '-'}\n` +
            `Status: ${row.status || '-'}\n` +
            `Requested Date: ${row.requested_date || '-'}\n` +
            `Notes: ${row.notes || '-'}\n\n` +
            `Generated At: ${new Date().toLocaleString()}\n`;
        setReportText(text);
        setReportModalOpen(true);
    };

    return (
        <div className={`p-6 min-h-full ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Purchase Requests</h2>
                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm`}>Create and manage procurement requests to vendors.</p>
                    </div>
                    <button
                        onClick={openCreate}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                    >
                        <Plus size={18} />
                        New Request
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 relative">
                        <Search className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`} />
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by request # / vendor / status..."
                            className={`w-full pl-10 pr-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={`w-full py-2 px-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    >
                        <option value="all">All Status</option>
                        <option value="pending">pending</option>
                        <option value="approved">approved</option>
                        <option value="rejected">rejected</option>
                        <option value="completed">completed</option>
                    </select>
                </div>

                {loading ? (
                    <div className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>Loading...</div>
                ) : (
                    <div className={`${isDarkTheme ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-gray-200'} rounded-xl shadow-md overflow-hidden`}>
                        <div className={`px-6 py-4 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                            <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Requests</h3>
                            <button
                                onClick={() => alert('TODO: add bulk report export')}
                                className={`flex items-center gap-2 px-3 py-1 rounded-md ${isDarkTheme ? 'bg-green-600 hover:bg-green-700' : 'bg-green-600 hover:bg-green-700'} text-white text-sm`}
                            >
                                <FileText className="w-4 h-4" />
                                Bulk Report
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className={`${isDarkTheme ? 'bg-slate-800' : 'bg-gray-50'} ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Request #</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Vendor</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Requested By</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className={`${isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}`}>
                                    {filtered.length ? (
                                        filtered.map((r) => (
                                            <tr key={r.id} className={isDarkTheme ? 'hover:bg-slate-800/40' : 'hover:bg-gray-50'}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{r.request_number}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">
                                                    {vendorById[r.vendor_id]?.name || r.vendor_id}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">{r.requested_by || '-'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusPill(r.status)}`}>{r.status || '-'}</span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">{r.requested_date || '-'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                                    <div className="inline-flex items-center gap-2">
                                                        <button
                                                            onClick={() => generateReport(r)}
                                                            className={`text-green-600 hover:text-green-900 ${isDarkTheme ? 'dark:hover:text-green-300' : ''}`}
                                                            title="Report"
                                                        >
                                                            <FileText className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => openEdit(r)}
                                                            className="text-blue-600 hover:text-blue-900"
                                                            title="Edit"
                                                        >
                                                            <Edit className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(r.id)}
                                                            className="text-red-600 hover:text-red-900"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-10 text-center text-sm text-gray-500">
                                                No purchase requests found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Create/Edit Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className={`${isDarkTheme ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-gray-900 border-gray-200'} border rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto`}>
                            <div className={`p-6 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                                <h3 className="text-xl font-bold">{editing ? 'Edit Purchase Request' : 'New Purchase Request'}</h3>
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
                                        <label className="block text-sm font-medium mb-1">Request Number *</label>
                                        <input
                                            value={formData.request_number}
                                            onChange={(e) => setFormData((p) => ({ ...p, request_number: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                            placeholder="e.g., PR-2026-0001"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Vendor *</label>
                                        <select
                                            value={formData.vendor_id}
                                            onChange={(e) => setFormData((p) => ({ ...p, vendor_id: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                        >
                                            <option value="">Select vendor...</option>
                                            {vendors.map((v) => (
                                                <option key={v.id} value={v.id}>
                                                    {v.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Requested By</label>
                                        <input
                                            value={formData.requested_by}
                                            onChange={(e) => setFormData((p) => ({ ...p, requested_by: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                            placeholder="Name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Status</label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                        >
                                            <option value="pending">pending</option>
                                            <option value="approved">approved</option>
                                            <option value="rejected">rejected</option>
                                            <option value="completed">completed</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Requested Date</label>
                                        <input
                                            type="date"
                                            value={formData.requested_date}
                                            onChange={(e) => setFormData((p) => ({ ...p, requested_date: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Notes</label>
                                        <input
                                            value={formData.notes}
                                            onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                                            className={`w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                                            placeholder="Optional"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-3 border-t">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className={`px-4 py-2 rounded-lg border ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white hover:bg-slate-900' : 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50'}`}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={save}
                                        className={`px-4 py-2 rounded-lg text-white ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                                    >
                                        {editing ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Report Modal */}
                {reportModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className={`${isDarkTheme ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-gray-900 border-gray-200'} border rounded-xl shadow-xl w-full max-w-2xl`}>
                            <div className={`p-6 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                                <h3 className="text-xl font-bold">Purchase Request Report</h3>
                                <button onClick={() => setReportModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            <div className="p-6">
                                <pre className={`whitespace-pre-wrap text-sm ${isDarkTheme ? 'text-gray-200' : 'text-gray-800'} font-mono`}>{reportText}</pre>
                            </div>
                            <div className="p-6 border-t flex justify-end gap-3">
                                <button
                                    onClick={() => setReportModalOpen(false)}
                                    className={`px-4 py-2 rounded-lg border ${isDarkTheme ? 'bg-slate-950 border-slate-700 text-white hover:bg-slate-900' : 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50'}`}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PurchaseRequests;

