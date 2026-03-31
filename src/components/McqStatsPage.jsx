import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import McqActiveUserModal from './McqActiveUserModal';

const today = () => new Date().toISOString().split('T')[0];

const McqStatsPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedDate, setSelectedDate] = useState(today());
    const [selectedUser, setSelectedUser] = useState(null);

    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_BACKEND_API || 'http://localhost:3000';

    const fetchStats = useCallback(async (date) => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('adminToken');
            const params = new URLSearchParams();
            if (date) params.append('date', date);

            const response = await axios.get(`${API_URL}/api/admin/mcq-stats?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(response.data);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('adminToken');
                navigate('/login');
            } else {
                setError(err.response?.data?.error || 'Failed to load MCQ stats');
            }
        } finally {
            setLoading(false);
        }
    }, [API_URL, navigate]);

    useEffect(() => {
        fetchStats(today());
    }, [fetchStats]);

    const handleFilter = () => fetchStats(selectedDate);

    const handleResetToday = () => {
        const t = today();
        setSelectedDate(t);
        fetchStats(t);
    };

    const isToday = stats?.isToday;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-1.5 text-gray-500 hover:text-gray-800 text-sm font-medium"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back
                    </button>
                    <div className="h-5 w-px bg-gray-300" />
                    <h1 className="text-xl font-bold text-gray-800">MCQ Generation Stats</h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-6">
                {/* Date filter bar */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-gray-700">
                            {stats
                                ? isToday
                                    ? "Showing today's stats"
                                    : `Showing stats for ${stats.date}`
                                : 'Select a date to view stats'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <input
                            type="date"
                            value={selectedDate}
                            max={today()}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={handleFilter}
                            disabled={loading}
                            className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Loading…' : 'Filter'}
                        </button>
                        {!isToday && (
                            <button
                                onClick={handleResetToday}
                                className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200"
                            >
                                Today
                            </button>
                        )}
                    </div>
                </div>

                {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                )}

                {loading && !stats && (
                    <p className="text-gray-400 text-sm text-center py-12">Loading stats…</p>
                )}

                {stats && (
                    <>
                        {/* Summary cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <SummaryCard label="MCQs Generated" value={stats.summary.totalMcqsGenerated} color="blue" />
                            <SummaryCard label="Total Generations" value={stats.summary.totalGenerations} color="green" />
                            <SummaryCard label="Active Users" value={stats.summary.dailyActiveUsers} color="purple" />
                        </div>

                        {/* Level-wise breakdown */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">
                                Level-wise Breakdown
                            </h2>
                            {stats.levelWiseBreakdown.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm">
                                        <thead>
                                            <tr className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                                                <th className="px-4 py-2.5 text-left rounded-l-md">Level</th>
                                                <th className="px-4 py-2.5 text-right">MCQs</th>
                                                <th className="px-4 py-2.5 text-right">Generations</th>
                                                <th className="px-4 py-2.5 text-right rounded-r-md">Unique Users</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {stats.levelWiseBreakdown.map((row) => (
                                                <tr key={row.level} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 font-medium text-gray-800">{row.level}</td>
                                                    <td className="px-4 py-3 text-right text-gray-700">{row.totalMcqs.toLocaleString()}</td>
                                                    <td className="px-4 py-3 text-right text-gray-700">{row.totalGenerations.toLocaleString()}</td>
                                                    <td className="px-4 py-3 text-right text-gray-700">{row.uniqueUsers.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-400 text-center py-6">No level data for this date.</p>
                            )}
                        </div>

                        {/* Active Users table */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">
                                Active Users
                                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 normal-case tracking-normal">
                                    {stats.activeUsers?.length || 0}
                                </span>
                            </h2>
                            {stats.activeUsers?.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm">
                                        <thead>
                                            <tr className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                                                <th className="px-4 py-2.5 text-left rounded-l-md">#</th>
                                                <th className="px-4 py-2.5 text-left">Name</th>
                                                <th className="px-4 py-2.5 text-left">Phone</th>
                                                <th className="px-4 py-2.5 text-left">CA Level</th>
                                                <th className="px-4 py-2.5 text-left">Levels</th>
                                                <th className="px-4 py-2.5 text-left">Subjects</th>
                                                <th className="px-4 py-2.5 text-right">MCQs</th>
                                                <th className="px-4 py-2.5 text-right rounded-r-md">Generations</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {stats.activeUsers.map((user, idx) => (
                                                <tr
                                                    key={user.userId}
                                                    onClick={() => setSelectedUser(user)}
                                                    className="hover:bg-blue-50 cursor-pointer transition-colors"
                                                >
                                                    <td className="px-4 py-3 text-gray-500">{idx + 1}</td>
                                                    <td className="px-4 py-3 font-medium text-gray-900">{user.name}</td>
                                                    <td className="px-4 py-3 text-gray-700">{user.phoneNumber}</td>
                                                    <td className="px-4 py-3 text-gray-700">{user.caLevel}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex flex-wrap gap-1">
                                                            {user.levels.map((l) => (
                                                                <span key={l} className="px-2 py-0.5 rounded-full text-xs bg-indigo-100 text-indigo-700 font-medium">{l}</span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex flex-wrap gap-1">
                                                            {user.subjects.map((s) => (
                                                                <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-700 font-medium">{s}</span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-semibold text-blue-700">{user.totalMcqsGenerated}</td>
                                                    <td className="px-4 py-3 text-right text-gray-700">{user.totalGenerations}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-400 text-center py-6">No active users for this date.</p>
                            )}
                        </div>
                    </>
                )}
            </main>

            {selectedUser && (
                <McqActiveUserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
            )}
        </div>
    );
};

const colorMap = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    green: 'bg-green-50 text-green-700 border-green-100',
    purple: 'bg-purple-50 text-purple-700 border-purple-100',
};

const SummaryCard = ({ label, value, color }) => (
    <div className={`rounded-xl border px-6 py-5 ${colorMap[color]}`}>
        <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
        <p className="text-4xl font-bold mt-1">{value.toLocaleString()}</p>
    </div>
);

export default McqStatsPage;
