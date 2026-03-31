import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const today = () => new Date().toISOString().split('T')[0];

const McqStats = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedDate, setSelectedDate] = useState(today());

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

    // Always load today on mount
    useEffect(() => {
        fetchStats(today());
    }, [fetchStats]);

    const handleDateChange = (e) => {
        setSelectedDate(e.target.value);
    };

    const handleFilter = () => {
        fetchStats(selectedDate);
    };

    const handleResetToday = () => {
        const t = today();
        setSelectedDate(t);
        fetchStats(t);
    };

    const isToday = stats?.isToday;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">MCQ Generation Stats</h2>
                    {stats && (
                        <p className="text-sm text-gray-500 mt-0.5">
                            {isToday ? "Today's stats" : `Stats for ${stats.date}`}
                        </p>
                    )}
                </div>
                <button
                    onClick={() => navigate('/mcq-stats')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                >
                    View Full Report
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Date filter */}
                <div className="flex items-center gap-2">
                    <input
                        type="date"
                        value={selectedDate}
                        max={today()}
                        onChange={handleDateChange}
                        className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={handleFilter}
                        disabled={loading}
                        className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? 'Loading…' : 'Filter'}
                    </button>
                    {!isToday && (
                        <button
                            onClick={handleResetToday}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200"
                        >
                            Today
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            {loading && !stats && (
                <p className="text-gray-400 text-sm">Loading stats…</p>
            )}

            {stats && (
                <>
                    {/* Summary cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <StatCard
                            label="MCQs Generated"
                            value={stats.summary.totalMcqsGenerated}
                            color="blue"
                        />
                        <StatCard
                            label="Total Generations"
                            value={stats.summary.totalGenerations}
                            color="green"
                        />
                        <StatCard
                            label="Active Users"
                            value={stats.summary.dailyActiveUsers}
                            color="purple"
                        />
                    </div>

                    {/* Level-wise breakdown */}
                    {stats.levelWiseBreakdown.length > 0 ? (
                        <div>
                            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
                                Level-wise Breakdown
                            </h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead>
                                        <tr className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                                            <th className="px-4 py-2 text-left rounded-l-md">Level</th>
                                            <th className="px-4 py-2 text-right">MCQs</th>
                                            <th className="px-4 py-2 text-right">Generations</th>
                                            <th className="px-4 py-2 text-right rounded-r-md">Unique Users</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {stats.levelWiseBreakdown.map((row) => (
                                            <tr key={row.level} className="hover:bg-gray-50">
                                                <td className="px-4 py-2.5 font-medium text-gray-800">{row.level}</td>
                                                <td className="px-4 py-2.5 text-right text-gray-700">{row.totalMcqs.toLocaleString()}</td>
                                                <td className="px-4 py-2.5 text-right text-gray-700">{row.totalGenerations.toLocaleString()}</td>
                                                <td className="px-4 py-2.5 text-right text-gray-700">{row.uniqueUsers.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 text-center py-4">No data for this date.</p>
                    )}
                </>
            )}
        </div>
    );
};

const colorMap = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    green: 'bg-green-50 text-green-700 border-green-100',
    purple: 'bg-purple-50 text-purple-700 border-purple-100',
};

const StatCard = ({ label, value, color }) => (
    <div className={`rounded-lg border px-5 py-4 ${colorMap[color]}`}>
        <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
        <p className="text-3xl font-bold mt-1">{value.toLocaleString()}</p>
    </div>
);

export default McqStats;
