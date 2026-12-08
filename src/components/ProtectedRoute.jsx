import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

// Wraps pages that only logged-in users can see
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Remember the page the user wanted, so Login can send them back to it
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
