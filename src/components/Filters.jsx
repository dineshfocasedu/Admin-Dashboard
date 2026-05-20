import { memo, useState } from 'react';

const Filters = ({ onFilterChange, usersCount = 0 }) => {
    const [phoneSearch, setPhoneSearch] = useState('');
    const [phoneOnly, setPhoneOnly] = useState(false);
    const [caLevel, setCaLevel] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [attemptGiven, setAttemptGiven] = useState('');  // ← new

    const caLevels = ['CA Foundation', 'CA Intermediate', 'CA Final'];
    const attemptOptions = [                                // ← new
        'Sep -2026',
        'Jan -2027',
    ];

    const handleApplyFilters = () => {
        onFilterChange({
            phone: phoneSearch,
            phoneOnly,
            caLevel,
            dateFrom,
            dateTo,
            attemptGiven  // ← new
        });
    };

    const handleClearFilters = () => {
        setPhoneSearch('');
        setPhoneOnly(false);
        setCaLevel('');
        setDateFrom('');
        setDateTo('');
        setAttemptGiven('');  // ← new
        onFilterChange({
            phone: '',
            phoneOnly: false,
            caLevel: '',
            dateFrom: '',
            dateTo: '',
            attemptGiven: ''  // ← new
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-lg px-4 py-2">
                    <span className="text-sm text-gray-500 font-medium">Total Users</span>
                    <span className="text-2xl font-bold text-blue-600">{usersCount}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Phone Search */}
                <div>
                    <label htmlFor="phoneSearch" className="block text-sm font-medium text-gray-700 mb-2">
                        Search by Phone
                    </label>
                    <input
                        type="text"
                        id="phoneSearch"
                        value={phoneSearch}
                        onChange={(e) => setPhoneSearch(e.target.value)}
                        placeholder="Enter phone number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* CA Level Filter */}
                <div>
                    <label htmlFor="caLevel" className="block text-sm font-medium text-gray-700 mb-2">
                        CA Level
                    </label>
                    <select
                        id="caLevel"
                        value={caLevel}
                        onChange={(e) => setCaLevel(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Levels</option>
                        {caLevels.map(level => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                {/* Attempt Given Filter — new */}
                <div>
                    <label htmlFor="attemptGiven" className="block text-sm font-medium text-gray-700 mb-2">
                        Attempt Given
                    </label>
                    <select
                        id="attemptGiven"
                        value={attemptGiven}
                        onChange={(e) => setAttemptGiven(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Attempts</option>
                        {attemptOptions.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>

                {/* Phone Only Checkbox */}
                <div className="flex items-end">
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={phoneOnly}
                            onChange={(e) => setPhoneOnly(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm font-medium text-gray-700">
                            Phone Number Only
                        </span>
                    </label>
                </div>

                {/* Date From */}
                <div>
                    <label htmlFor="dateFrom" className="block text-sm font-medium text-gray-700 mb-2">
                        Date From
                    </label>
                    <input
                        type="date"
                        id="dateFrom"
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Date To */}
                <div>
                    <label htmlFor="dateTo" className="block text-sm font-medium text-gray-700 mb-2">
                        Date To
                    </label>
                    <input
                        type="date"
                        id="dateTo"
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
                <button
                    onClick={handleApplyFilters}
                    className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 font-medium"
                >
                    Apply Filters
                </button>
                <button
                    onClick={handleClearFilters}
                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 font-medium"
                >
                    Clear Filters
                </button>
            </div>
        </div>
    );
};

export default memo(Filters);