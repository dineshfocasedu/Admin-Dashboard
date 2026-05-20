import { memo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import UserTable from './UserTable';
import Pagination from './Pagination';
import Filters from './Filters';
import UserDetailModal from './UserDetailModal';
import QuestionsModal from './QuestionsModal';
import McqStats from './McqStats';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserForQuestions, setSelectedUserForQuestions] = useState(null);
    const [filters, setFilters] = useState({
        phone: '',
        phoneOnly: false,
        caLevel: '',
        dateFrom: '',
        dateTo: '',
        attemptGiven: ''  // ← added
    });

    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_BACKEND_API || 'http://localhost:3000';

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    useEffect(() => {
        fetchUsers();
    }, [currentPage, limit, filters]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('adminToken');

            const params = new URLSearchParams();
            params.append('page', currentPage);
            params.append('limit', limit);

            if (filters.phone) params.append('phone', filters.phone);
            params.append('phoneOnly', filters.phoneOnly ? 'true' : 'false');
            if (filters.caLevel) params.append('caLevel', filters.caLevel);
            if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
            if (filters.dateTo) params.append('dateTo', filters.dateTo);
            if (filters.attemptGiven) params.append('attemptGiven', filters.attemptGiven); // ← added

            const response = await axios.get(`${API_URL}/api/admin/mcq-users?${params.toString()}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setUsers(response.data.data || []);
            setTotalPages(response.data.pages || 1);
            setTotalUsers(response.data.total || 0);
        } catch (error) {
            console.error('Error fetching users:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('adminToken');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleLimitChange = (newLimit) => {
        setLimit(newLimit);
        setCurrentPage(1);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleUserClick = (user) => {
        setSelectedUser(user);
    };

    const handleCloseModal = () => {
        setSelectedUser(null);
    };

    const handleViewQuestions = (user) => {
        setSelectedUserForQuestions(user);
    };

    const handleCloseQuestionsModal = () => {
        setSelectedUserForQuestions(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">MCQ Users Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 font-medium"
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                {/* MCQ Stats */}
                <McqStats />

                {/* Filters */}
                <Filters onFilterChange={handleFilterChange} usersCount={totalUsers} />

                {/* User Table */}
                <UserTable
                    users={users}
                    onUserClick={handleUserClick}
                    onViewQuestions={handleViewQuestions}
                    loading={loading}
                />

                {/* Pagination */}
                {!loading && users.length > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                        limit={limit}
                        onLimitChange={handleLimitChange}
                    />
                )}
            </main>

            {/* User Detail Modal */}
            {selectedUser && (
                <UserDetailModal
                    user={selectedUser}
                    onClose={handleCloseModal}
                />
            )}

            {/* Questions Modal */}
            {selectedUserForQuestions && (
                <QuestionsModal
                    user={selectedUserForQuestions}
                    onClose={handleCloseQuestionsModal}
                />
            )}
        </div>
    );
};

export default memo(Dashboard);