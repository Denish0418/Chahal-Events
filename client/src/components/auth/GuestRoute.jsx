import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FullScreenAuthLoader from './FullScreenAuthLoader';

export default function GuestRoute({ children, mode = 'user' }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return <FullScreenAuthLoader />;
  }

  if (mode === 'admin') {
    if (isAdmin) {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return children;
  }

  // Standard user login / forgot-access
  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin/dashboard' : '/my-enquiries'} replace />;
  }

  return children;
}
