import { memo } from 'react';

const McqActiveUserModal = ({ user, onClose }) => {
    if (!user) return null;

    const lastGenerated = user.lastGeneratedAt
        ? new Date(user.lastGeneratedAt).toLocaleString()
        : 'N/A';

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
                {/* Header */}
                <div className="flex justify-between items-start px-6 py-5 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">{user.phoneNumber}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl leading-none font-bold"
                    >
                        &times;
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-5 space-y-5">
                    {/* Basic info */}
                    <div className="grid grid-cols-2 gap-4">
                        <InfoRow label="CA Level" value={user.caLevel} />
                        <InfoRow label="Email" value={user.email} />
                        <InfoRow label="Last Generated" value={lastGenerated} />
                        <InfoRow label="User ID" value={user.userId} small />
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3">
                        <StatBox label="MCQs Generated" value={user.totalMcqsGenerated} color="blue" />
                        <StatBox label="Total Generations" value={user.totalGenerations} color="green" />
                    </div>

                    {/* Levels */}
                    {user.levels.length > 0 && (
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Levels Practiced</p>
                            <div className="flex flex-wrap gap-2">
                                {user.levels.map((l) => (
                                    <span key={l} className="px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-700 font-medium">{l}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Subjects */}
                    {user.subjects.length > 0 && (
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Subjects</p>
                            <div className="flex flex-wrap gap-2">
                                {user.subjects.map((s) => (
                                    <span key={s} className="px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-700 font-medium">{s}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end px-6 py-4 border-t border-gray-100">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

const InfoRow = ({ label, value, small }) => (
    <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</p>
        <p className={`text-gray-800 mt-0.5 ${small ? 'text-xs break-all' : 'text-sm'}`}>{value || 'N/A'}</p>
    </div>
);

const colorMap = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
};

const StatBox = ({ label, value, color }) => (
    <div className={`rounded-lg px-4 py-3 ${colorMap[color]}`}>
        <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
        <p className="text-3xl font-bold mt-0.5">{value.toLocaleString()}</p>
    </div>
);

export default memo(McqActiveUserModal);
