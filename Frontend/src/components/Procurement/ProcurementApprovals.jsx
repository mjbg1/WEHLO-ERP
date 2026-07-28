import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Search, XCircle } from 'lucide-react';

const ProcurementApprovals = ({ isDarkTheme }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Stub data (will later be driven by backend approval/workflow endpoints)
    const approvals = useMemo(
        () => [
            {
                id: 'APR-0001',
                request_number: 'PR-2026-0001',
                vendor: 'Acme Supplies',
                status: 'pending',
                requested_date: '2026-07-06',
            },
            {
                id: 'APR-0002',
                request_number: 'PR-2026-0002',
                vendor: 'Global Traders',
                status: 'approved',
                requested_date: '2026-07-05',
            },
            {
                id: 'APR-0003',
                request_number: 'PR-2026-0003',
                vendor: 'Industrial Parts Co.',
                status: 'rejected',
                requested_date: '2026-07-04',
            },
        ],
        []
    );

    const filtered = useMemo(() => {
        const t = searchTerm.trim().toLowerCase();
        return approvals.filter((a) => {
            const matchesSearch =
                (a.request_number || '').toLowerCase().includes(t) ||
                (a.vendor || '').toLowerCase().includes(t) ||
                (a.status || '').toLowerCase().includes(t) ||
                (a.id || '').toLowerCase().includes(t);

            const matchesStatus = statusFilter === 'all' || (a.status || '').toLowerCase() === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [approvals, searchTerm, statusFilter]);

    const statusPill = (status) => {
        const s = (status || '').toLowerCase();
        if (s === 'pending') return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        if (s === 'approved') return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
        if (s === 'rejected') return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    };

    const statusIcon = (status) => {
        const s = (status || '').toLowerCase();
        if (s === 'approved') return <CheckCircle2 size={16} className={isDarkTheme ? 'text-green-300' : 'text-green-600'} />;
        if (s === 'rejected') return <XCircle size={16} className={isDarkTheme ? 'text-red-300' : 'text-red-600'} />;
        return <Clock size={16} className={isDarkTheme ? 'text-yellow-300' : 'text-yellow-600'} />;
    };

    return (
        <div className={`p-6 min-h-full ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Procurement Approvals</h2>
                        <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm`}>Approval workflow tracking for purchase requests.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 relative">
                        <Search
                            className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${isDarkTheme ? 'text-gray-500' : 'text-gray-400'}`}
                        />
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by approval ID / request # / vendor / status..."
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
                    </select>
                </div>

                <div className={`${isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'} border rounded-xl shadow-md overflow-hidden`}>
                    <div className={`px-6 py-4 border-b ${isDarkTheme ? 'border-slate-800' : 'border-gray-200'}`}>
                        <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Approval Queue</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className={isDarkTheme ? 'bg-slate-800 text-gray-300' : 'bg-gray-50 text-gray-600'}>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Approval ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Request #</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className={isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}>
                                {filtered.length ? (
                                    filtered.map((a) => (
                                        <tr key={a.id} className={isDarkTheme ? 'hover:bg-slate-800/40' : 'hover:bg-gray-50'}>
                                            <td className="px-6 py-4 whitespace-nowrap font-medium">{a.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{a.request_number}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{a.vendor}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className={`inline-flex items-center gap-2 ${statusPill(a.status)}`} style={{ padding: '2px 8px', borderRadius: 999 }}>
                                                    {statusIcon(a.status)}
                                                    <span className="text-xs font-semibold">{a.status}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200">{a.requested_date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        className={`px-3 py-1 rounded-md text-xs ${isDarkTheme ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                                                        onClick={() => alert(`TODO: Review approval ${a.id}`)}
                                                    >
                                                        Review
                                                    </button>
                                                    <button
                                                        className={`px-3 py-1 rounded-md text-xs ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} text-gray-900 dark:text-white`}
                                                        onClick={() => alert(`TODO: View details for ${a.id}`)}
                                                    >
                                                        Details
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className={`px-6 py-10 text-center text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'}`}>
                                            No approvals found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-xs`}>This workflow UI is stubbed; wire it to backend approval endpoints when available.</div>
            </div>
        </div>
    );
};

export default ProcurementApprovals;

