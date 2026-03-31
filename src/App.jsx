import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard'
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import McqStatsPage from './components/McqStatsPage';

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mcq-stats"
        element={
          <ProtectedRoute>
            <McqStatsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
