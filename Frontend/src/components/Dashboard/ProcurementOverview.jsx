import React, { useEffect, useState } from 'react';
import { Package, Users, AlertTriangle, Receipt, RefreshCcw } from 'lucide-react';

const ProcurementOverview = ({ isDarkTheme }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [data, setData] = useState(null);

    const theme = {
        bg: isDarkTheme ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900',
        card: isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-gray-200',
        card2: isDarkTheme ? 'bg-slate-900/40 border-slate-800' : 'bg-gray-50 border-gray-200',
        border: isDarkTheme ? 'border-slate-800' : 'border-gray-200',
        textSecondary: isDarkTheme ? 'text-gray-300' : 'text-gray-600',
        textTertiary: isDarkTheme ? 'text-gray-400' : 'text-gray-500',
        shadow: 'shadow-sm',
    };

    useEffect(() => {
        const fetchOverview = async () => {
            try {
                setLoading(true);
                setError('');
                // Assumes Laravel serves API at /api/*
                const res = await fetch('/api/dashboard/procurement');
                const contentType = res.headers.get('content-type') || '';

                // Avoid crashing on proxy/HTML responses; log what we actually received.
                let json = null;
                try {
                    if (contentType.includes('application/json')) {
                        json = await res.json();
                    } else {
                        const text = await res.text();
                        throw new Error(`Non-JSON response from /api/dashboard/procurement (status ${res.status}): ${text.slice(0, 200)}`);
                    }
                } catch (err) {
                    // If res.json() fails, try reading text for debugging.
                    const text = await res.text().catch(() => '');
                    throw new Error(err.message || `Failed to parse JSON. Response head: ${text.slice(0, 200)}`);
                }

                if (!res.ok) throw new Error(json?.message || 'Failed to load procurement overview');
                setData(json);
            } catch (e) {
                setError(e.message || 'Failed to load procurement overview');
            } finally {
                setLoading(false);
            }
        };

        fetchOverview();
    }, []);

    return (
        <div className={`min-h-screen p-4 sm:p-6 ${theme.bg}`}>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Procurement Overview</h2>
                        <p className={theme.textSecondary}>Procurement signals based on your inventory & supplier records.</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${theme.card2} ${theme.border} ${theme.shadow}`}>
                        <RefreshCcw size={16} className={theme.textTertiary} />
                        <span className={theme.textTertiary} style={{ fontSize: 13 }}>Live</span>
                    </div>
                </div>

                {loading && (
                    <div className={`rounded-xl p-6 ${theme.card} ${theme.border} ${theme.shadow}`}>
                        <div className={theme.textSecondary}>Loading...</div>
                    </div>
                )}

                {!loading && error && (
                    <div className={`rounded-xl p-6 border border-red-200 bg-red-50 text-red-800`}>
                        {error}
                    </div>
                )}

                {!loading && !error && data && (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <div className="flex items-center justify-between">
                                    <span className={theme.textSecondary}>Total Inventory Items</span>
                                    <Package size={18} className={isDarkTheme ? 'text-blue-400' : 'text-blue-600'} />
                                </div>
                                <div className="mt-2 text-3xl font-bold">{data?.counts?.inventoryCount ?? 0}</div>
                            </div>

                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <div className="flex items-center justify-between">
                                    <span className={theme.textSecondary}>Low Stock Items</span>
                                    <AlertTriangle size={18} className={isDarkTheme ? 'text-red-400' : 'text-red-600'} />
                                </div>
                                <div className="mt-2 text-3xl font-bold">{data?.counts?.lowStockCount ?? 0}</div>
                            </div>

                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <div className="flex items-center justify-between">
                                    <span className={theme.textSecondary}>Suppliers</span>
                                    <Users size={18} className={isDarkTheme ? 'text-emerald-400' : 'text-emerald-600'} />
                                </div>
                                <div className="mt-2 text-3xl font-bold">{data?.counts?.supplierCount ?? 0}</div>
                            </div>

                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <div className="flex items-center justify-between">
                                    <span className={theme.textSecondary}>Active Suppliers</span>
                                    <Receipt size={18} className={isDarkTheme ? 'text-purple-400' : 'text-purple-600'} />
                                </div>
                                <div className="mt-2 text-3xl font-bold">{data?.counts?.activeSupplierCount ?? 0}</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Top Low-Stock Items</h3>
                                <p className={theme.textTertiary} style={{ fontSize: 13 }}>
                                    Sorted by (reorder_level - quantity_on_hand). Items are strongest procurement candidates.
                                </p>

                                <div className="mt-4 overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                                <th className="text-left p-2">Item</th>
                                                <th className="text-left p-2">SKU</th>
                                                <th className="text-left p-2">On Hand</th>
                                                <th className="text-left p-2">Reorder</th>
                                            </tr>
                                        </thead>
                                        <tbody className={isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}>
                                            {data.topLowStock?.length ? (
                                                data.topLowStock.map((it) => (
                                                    <tr key={it.id} className={isDarkTheme ? 'hover:bg-slate-800/50' : 'hover:bg-gray-100'}>
                                                        <td className={theme.textSecondary} style={{ padding: 8 }}>{it.item_name}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.sku}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.quantity_on_hand}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.reorder_level ?? 0}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr><td colSpan={4} className={theme.textTertiary} style={{ padding: 10 }}>No data</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className={`rounded-xl p-4 ${theme.card} ${theme.border} ${theme.shadow}`}>
                                <h3 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>Recent Inventory Additions</h3>
                                <p className={theme.textTertiary} style={{ fontSize: 13 }}>
                                    Latest created records (helps identify new items that may need supplier follow-up).
                                </p>

                                <div className="mt-4 overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                                <th className="text-left p-2">Item</th>
                                                <th className="text-left p-2">Category</th>
                                                <th className="text-left p-2">On Hand</th>
                                                <th className="text-left p-2">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className={isDarkTheme ? 'divide-y divide-slate-800' : 'divide-y divide-gray-200'}>
                                            {data.recentInventories?.length ? (
                                                data.recentInventories.map((it) => (
                                                    <tr key={it.id} className={isDarkTheme ? 'hover:bg-slate-800/50' : 'hover:bg-gray-100'}>
                                                        <td className={theme.textSecondary} style={{ padding: 8 }}>{it.item_name}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.category}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.quantity_on_hand}</td>
                                                        <td className={theme.textTertiary} style={{ padding: 8 }}>{it.status}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr><td colSpan={4} className={theme.textTertiary} style={{ padding: 10 }}>No data</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ProcurementOverview;

