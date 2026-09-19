import { memo, useState, useEffect } from 'react';
import axios from 'axios';
import { formatDate } from '../utils/date';

const QuestionsModal = ({ user, onClose }) => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = import.meta.env.VITE_BACKEND_API || 'http://localhost:3000';

    useEffect(() => {
        if (user) {
            fetchQuestions();
        }
    }, [user]);

    const fetchQuestions = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem('adminToken');
            // Use userId field instead of _id
            const userId = user.userId || user._id;
            console.log('Fetching questions for userId:', userId, 'User object:', user);

            const response = await axios.get(
                `${API_URL}/api/admin/user-questions/${userId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            console.log('Questions response:', response.data);
            setQuestions(response.data.data || []);
        } catch (err) {
            console.error('Error fetching questions:', err);
            console.error('Error details:', err.response?.data);
            setError('Failed to load questions. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Generated Questions</h2>
                        <p className="text-sm text-gray-600 mt-1">
                            User: {user.name} ({user.phoneNumber})
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                    >
                        &times;
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {loading && (
                        <div className="text-center py-8">
                            <p className="text-gray-600">Loading questions...</p>
                        </div>
                    )}

                    {error && (
                        <div className="text-center py-8">
                            <p className="text-red-600">{error}</p>
                            <button
                                onClick={fetchQuestions}
                                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {!loading && !error && questions.length === 0 && (
                        <div className="text-center py-8">
                            <p className="text-gray-600">No questions found for this user.</p>
                        </div>
                    )}

                    {!loading && !error && questions.length > 0 && (
                        <div className="space-y-6">
                            {questions.map((question, index) => (
                                <QuestionCard
                                    key={question._id || index}
                                    question={question}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center p-6 border-t border-gray-200 sticky bottom-0 bg-white">
                    <p className="text-sm text-gray-600">
                        Total Questions: <span className="font-semibold">{questions.length}</span>
                    </p>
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

const QuestionCard = ({ question, index }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
            {/* Question Header */}
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-800">
                    Question #{index + 1}
                </h3>
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                >
                    {expanded ? 'Hide Details' : 'Show Details'}
                </button>
            </div>

            {/* Question Text */}
            <div className="mb-4">
                <p className="text-gray-800 font-medium">{question.question || 'N/A'}</p>
            </div>

            {/* User Answer Status - Show before expand */}
            {question.userAnswer && (
                <div className="mb-3">
                    <div className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-medium ${
                        question.isCorrect
                            ? 'bg-green-100 text-green-800'
                            : question.isCorrect === false
                                ? 'bg-red-100 text-red-800'
                                : 'bg-blue-100 text-blue-800'
                    }`}>
                        {question.isCorrect ? '✓ Answered Correctly' : question.isCorrect === false ? '✗ Answered Incorrectly' : 'Answered'}
                    </div>
                </div>
            )}

            {/* Expanded Details */}
            {expanded && (
                <div className="space-y-4 pt-4 border-t border-gray-200">
                    {/* User Answer Section */}
                    {question.userAnswer && (
                        <div className={`p-3 rounded-md border-2 ${
                            question.isCorrect
                                ? 'bg-green-50 border-green-300'
                                : 'bg-red-50 border-red-300'
                        }`}>
                            <h4 className="text-sm font-semibold text-gray-700 mb-1">User's Answer:</h4>
                            <p className="text-gray-800 font-medium">{question.userAnswer}</p>
                            {question.isCorrect === false && (
                                <p className="text-sm text-red-600 mt-1">
                                    Correct answer: {question.correctAnswer}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Options */}
                    {question.options && question.options.length > 0 && (
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Options:</h4>
                            <div className="space-y-2">
                                {question.options.map((option, idx) => {
                                    const isCorrect = question.correctAnswer === option;
                                    const isUserAnswer = question.userAnswer === option;
                                    const isWrongAnswer = isUserAnswer && !isCorrect;

                                    return (
                                        <div
                                            key={idx}
                                            className={`p-3 rounded-md ${
                                                isCorrect
                                                    ? 'bg-green-50 border-2 border-green-300'
                                                    : isWrongAnswer
                                                        ? 'bg-red-50 border-2 border-red-300'
                                                        : isUserAnswer
                                                            ? 'bg-blue-50 border-2 border-blue-300'
                                                            : 'bg-gray-50 border border-gray-200'
                                            }`}
                                        >
                                            <span className="text-gray-800">{option}</span>
                                            {isCorrect && (
                                                <span className="ml-2 text-green-600 font-semibold">
                                                    ✓ Correct Answer
                                                </span>
                                            )}
                                            {isWrongAnswer && (
                                                <span className="ml-2 text-red-600 font-semibold">
                                                    ✗ User's Answer (Wrong)
                                                </span>
                                            )}
                                            {isUserAnswer && isCorrect && (
                                                <span className="ml-2 text-blue-600 font-semibold">
                                                    (User's Answer)
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Correct Answer (if not in options format) */}
                    {question.correctAnswer && (!question.options || question.options.length === 0) && (
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Correct Answer:</h4>
                            <p className="text-gray-800 p-3 bg-green-50 border border-green-200 rounded-md">
                                {question.correctAnswer}
                            </p>
                        </div>
                    )}

                    {/* Explanation */}
                    {question.explanation && (
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Explanation:</h4>
                            <p className="text-gray-800 p-3 bg-blue-50 border border-blue-200 rounded-md">
                                {question.explanation}
                            </p>
                        </div>
                    )}

                    {/* Additional Info */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                        {question.level && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Level:</span>
                                <p className="text-gray-800">{question.level}</p>
                            </div>
                        )}
                        {question.subject && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Subject:</span>
                                <p className="text-gray-800">{question.subject}</p>
                            </div>
                        )}
                        {question.chapter && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Chapter:</span>
                                <p className="text-gray-800">{question.chapter}</p>
                            </div>
                        )}
                        {question.unit && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Unit:</span>
                                <p className="text-gray-800">{question.unit}</p>
                            </div>
                        )}
                        {question.topic && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Topic:</span>
                                <p className="text-gray-800">{question.topic}</p>
                            </div>
                        )}
                        {question.difficulty && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Difficulty:</span>
                                <p className="text-gray-800">{question.difficulty}</p>
                            </div>
                        )}
                        {question.createdAt && (
                            <div>
                                <span className="text-sm font-semibold text-gray-600">Created:</span>
                                <p className="text-gray-800">
                                    {formatDate(question.createdAt)}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(QuestionsModal);
