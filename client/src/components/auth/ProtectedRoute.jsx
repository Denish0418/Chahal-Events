import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex flex-1 min-h-[50vh] items-center justify-center px-4 py-20">
        <div className="glass-panel flex items-center gap-3 rounded-2xl px-6 py-4 text-sm text-[#CBD5E1]">
          <Loader2 className="h-4.5 w-4.5 animate-spin text-[#D4AF37]" />
          Verifying your session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
