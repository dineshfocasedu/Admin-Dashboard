import { memo } from 'react';
import { formatDate } from '../utils/date';

const UserDetailModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">User Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                    >
                        &times;
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Basic Information */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b">Basic Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem label="Name" value={user.name} />
                            <DetailItem label="Email" value={user.email} />
                            <DetailItem label="Phone Number" value={user.phoneNumber} />
                            <DetailItem label="CA Level" value={user.caLevel} />
                            <DetailItem
                                label="Registration Date"
                                value={formatDate(user.createdAt)}
                            />
                            <DetailItem label="User ID" value={user.userId} />
                        </div>
                    </div>

                    {/* MCQ Generation Stats */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b">MCQ Generation</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <StatCard
                                label="Questions Generated"
                                value={user.questionsGenerated || 0}
                                icon="📝"
                            />
                        </div>
                    </div>

                    {/* MCQ Evaluation Stats */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b">MCQ Evaluation</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <StatCard
                                label="Questions Evaluated"
                                value={user.questionsEvaluated || 0}
                                icon="✅"
                            />
                            <StatCard
                                label="Correct Evaluations"
                                value={user.correctEvaluations || 0}
                                icon="🎯"
                            />
                            <StatCard
                                label="Accuracy"
                                value={`${user.resultPercentage || 0}%`}
                                icon="📊"
                                highlight={true}
                            />
                        </div>
                    </div>

                    {/* MCQ Progress Stats */}
                    {user.progress && (
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b">MCQ Progress</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <StatCard
                                    label="Total Attempted"
                                    value={user.progress.totalAttempted || 0}
                                    icon="🔢"
                                />
                                <StatCard
                                    label="Total Correct"
                                    value={user.progress.totalCorrect || 0}
                                    icon="✔️"
                                />
                                <StatCard
                                    label="Average Score"
                                    value={user.progress.avgScore || 0}
                                    icon="⭐"
                                />
                                <StatCard
                                    label="Progress Accuracy"
                                    value={`${user.progress.accuracyPercentage || 0}%`}
                                    icon="📈"
                                    highlight={true}
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end p-6 border-t border-gray-200">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

const DetailItem = ({ label, value }) => (
    <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-600 mb-1">
            {label}
        </label>
        <p className="text-gray-800">{value || 'N/A'}</p>
    </div>
);

const StatCard = ({ label, value, icon, highlight }) => (
    <div className={`p-4 rounded-lg ${highlight ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50 border border-gray-200'}`}>
        <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">{icon}</span>
            <span className={`text-2xl font-bold ${highlight ? 'text-blue-600' : 'text-gray-800'}`}>
                {value}
            </span>
        </div>
        <p className="text-sm font-semibold text-gray-600">{label}</p>
    </div>
);

export default memo(UserDetailModal);
