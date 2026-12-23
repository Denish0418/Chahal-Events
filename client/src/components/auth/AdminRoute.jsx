import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, Home, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import FullScreenAuthLoader from './FullScreenAuthLoader';
import { Button } from '../ui';

export default function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading, user, logout } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullScreenAuthLoader message="Verifying administrator privileges..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] px-4 py-16 text-[#F8FAFC]">
        <div className="glass-panel max-w-lg w-full rounded-3xl p-8 text-center sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/40 bg-rose-500/15 text-rose-300">
            <ShieldAlert className="h-7 w-7" />
          </span>

          <p className="font-display mt-5 text-5xl font-semibold text-rose-300">403</p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC]">
            Access Denied
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            You are signed in as <span className="text-[#F8FAFC] font-medium">{user?.email}</span>{' '}
            ({user?.role}). Administrator privileges are required to view the Chahal Events control
            panel.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="primary" size="md">
              <Home className="h-4 w-4" />
              Return Home
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => logout('/admin/login')}
            >
              <LogOut className="h-4 w-4" />
              Switch to Admin Account
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
