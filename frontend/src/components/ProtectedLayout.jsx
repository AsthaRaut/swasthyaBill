import { Navigate, Outlet } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import TopBar from './TopBar.jsx';

export default function ProtectedLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-brand">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="mx-auto w-full max-w-[920px] px-4 pb-24">
      <TopBar />
      <Outlet />
    </div>
  );
}
