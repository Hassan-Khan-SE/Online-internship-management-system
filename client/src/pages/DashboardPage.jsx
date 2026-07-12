import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Redirects the logged-in user to their role-specific dashboard.
// Acts as a single stable "/dashboard" link target regardless of role.
export default function DashboardPage() {
  const { user } = useAuth();

  if (user?.role === 'student') return <Navigate to="/student/dashboard" replace />;
  if (user?.role === 'company') return <Navigate to="/company/dashboard" replace />;
  if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (user?.role === 'university') return <Navigate to="/university/dashboard" replace />;

  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <p className="text-slate-500 text-sm">Unknown role. Please contact support.</p>
    </div>
  );
}
