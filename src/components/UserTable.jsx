import { memo } from 'react';
import { formatDate } from '../utils/date';

const UserTable = ({ users, onUserClick, onViewQuestions, loading }) => {
    if (loading) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-600">Loading users...</p>
            </div>
        );
    }

    if (!users || users.length === 0) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-600">No users found</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
                <thead className="bg-gray-100 border-b-2 border-gray-200">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Phone</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">CA Level</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Generated</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Evaluated</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Accuracy</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Registration Date</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr
                            key={user._id || index}
                            className="border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <td className="px-4 py-3 text-sm text-gray-800">{user.name || 'N/A'}</td>
                            <td className="px-4 py-3 text-sm text-gray-800">{user.phoneNumber || 'N/A'}</td>
                            <td className="px-4 py-3 text-sm text-gray-800">{user.caLevel || 'N/A'}</td>
                            <td className="px-4 py-3 text-sm text-gray-800">
                                <span className="font-semibold text-blue-600">{user.questionsGenerated || 0}</span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-800">
                                <span className="font-semibold text-green-600">{user.questionsEvaluated || 0}</span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-800">
                                <span className={`font-semibold ${(user.resultPercentage || 0) >= 70 ? 'text-green-600' : (user.resultPercentage || 0) >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                    {user.resultPercentage || 0}%
                                </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-800">
                                {formatDate(user.createdAt)}
                            </td>
                            <td className="px-4 py-3 text-sm">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => onUserClick(user)}
                                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm font-medium"
                                    >
                                        View Details
                                    </button>
                                    <button
                                        onClick={() => onViewQuestions(user)}
                                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm font-medium"
                                    >
                                        View Questions
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default memo(UserTable);
