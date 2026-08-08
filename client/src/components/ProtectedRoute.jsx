import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Spinner } from '../components/common/States';

// Wraps admin routes: redirects to login if unauthenticated, optionally checks role
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner className="min-h-screen" />;

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <h1 className="font-display text-xl font-semibold text-ink">Access restricted</h1>
          <p className="text-sm text-ink-soft mt-2">Your role ({user.role}) doesn't have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return children;
}
