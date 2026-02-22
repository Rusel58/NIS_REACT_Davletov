import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store';
import { selectIsAuthenticated, selectAuthInitialized } from '@/features/auth';

export function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const initialized = useAppSelector(selectAuthInitialized);

  if (!initialized) {
    return <div className="page-loading" aria-busy="true" />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
