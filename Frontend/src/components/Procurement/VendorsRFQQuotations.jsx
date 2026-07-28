import React, { useMemo, useState } from 'react';
import { FileText, Search, ShieldCheck, Timer } from 'lucide-react';

const VendorsRFQQuotations = ({ isDarkTheme }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all'); // all | rfq | quotation

    const records = useMemo(
        () => [
            {
                id: 'RFQ-1001',
                type: 'rfq',
                vendor: 'Acme Supplies',
                title: 'Office Supplies Q3',
                status: 'sent',
                due_date: '2026-07-20',
            },
            {
                id: 'QTN-2001',
                type: 'quotation',
                vendor: 'Global Traders',
                title: 'Warehouse Consumables',
                status: 'quoted',
                due_date: '2026-07-18',
            },
            {
                id: 'RFQ-1002',
                type: 'rfq',
                vendor: 'Industrial Parts Co.',
                title: 'Spare Parts - July',
                status: 'draft',
                due_date: '2026-07-25',
            },
        ],
        []
    );

    const filtered = useMemo(() => {
        const t = searchTerm.trim().toLowerCase();
        return records.filter((r) => {
            const matchesSearch =
                (r.id || '').toLowerCase().includes(t) ||
                (r.vendor || '').toLowerCase().includes(t) ||
                (r.title || '').toLowerCase().includes(t) ||
                (r.status || '').toLowerCase().includes(t);

            const matchesType = typeFilter === 'all' || r.type === typeFilter;
            return matchesSearch && matchesType;
        });
    }, [records, searchTerm, typeFilter]);

    const statusPill = (status) => {
        const s = (status || '').toLowerCase();
        if (s === 'quoted' || s === 'approved') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
        if (s === 'sent') return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
        if (s === 'draft') return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    };

    const typeLabel = (type) => (type === 'rfq' ? 'RFQ' : 'Quotation');

    return (
        <div className={`p-6 min-h-full ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Vendors RFQ / Quotations</h2>
                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                            Request for quotation and quotation tracking (stub UI).
                        </p>
                    </div>
                    <button
                        onClick={() => alert('TODO: Create RFQ / Quotation')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                    >
                        <Timer size={18} />
                        New RFQ
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 relative">
                        <Search
                            className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}
                        />
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by ID / vendor / title / status..."
                            className={`w-full pl-10 pr-4 py-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                        />
                    </div>

                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className={`w-full py-2 px-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    >
                        <option value="all">All Types</option>
                        <option value="rfq">RFQ</option>
                        <option value="quotation">Quotations</option>
                    </select>
                </div>

                <div className={`${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'} border rounded-xl shadow-md overflow-hidden`}>
                    <div className={`px-6 py-4 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'} flex items-center justify-between`}>
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Requests & Quotes</h3>
                        <div className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'} text-sm flex items-center gap-2`}>
                            <ShieldCheck size={16} />
                            Stub records
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className={isDarkTheme ? 'bg-slate-800 text-gray-300' : 'bg-gray-50 text-gray-600'}>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Title</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className={isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}>
                                {filtered.length ? (
                                    filtered.map((r) => (
                                        <tr key={r.id} className={isDarkTheme ? 'hover:bg-slate-800/40' : 'hover:bg-gray-50'}>
                                            <td className="px-6 py-4 whitespace-nowrap font-medium">{typeLabel(r.type)}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{r.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{r.vendor}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{r.title}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusPill(r.status)}`}>{r.status}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{r.due_date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        className={`text-green-600 hover:text-green-900 ${isDarkTheme ? 'dark:hover:text-green-300' : ''}`}
                                                        title="Generate Summary"
                                                        onClick={() => alert(`TODO: Generate summary for ${r.id}`)}
                                                    >
                                                        <FileText className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        className={`text-blue-600 hover:text-blue-900`}
                                                        title="Open"
                                                        onClick={() => alert(`TODO: Open ${r.id}`)}
                                                    >
                                                        Open
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className={`px-6 py-10 text-center text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                            No RFQ/quotations found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-xs`}>
                    Wire these tables to backend RFQ/quotation endpoints when you add them.
                </div>
            </div>
        </div>
    );
};

export default VendorsRFQQuotations;

