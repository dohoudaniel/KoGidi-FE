
import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useRoleAccess } from '@/hooks/useRoleAccess';

interface ProtectedRouteProps {
  children: ReactNode;
  requiresRole?: 'student' | 'teacher' | 'parent';
  allowedRoles?: ('student' | 'teacher' | 'parent')[];
}

const ProtectedRoute = ({ children, requiresRole, allowedRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAuth();
  const { userRole, canAccess } = useRoleAccess();
  const location = useLocation();

  if (isLoading) {
    // Show loading state while checking authentication
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-kogidi-green"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page if not authenticated
    // Store the path they were trying to access for redirection after login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Check role-based access
  if (requiresRole && userRole !== requiresRole) {
    // Redirect to appropriate dashboard based on user role
    return <Navigate to="/dashboard" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole as any)) {
    // Redirect to appropriate dashboard based on user role
    return <Navigate to="/dashboard" replace />;
  }

  // Check general path access
  if (!canAccess(location.pathname)) {
    return <Navigate to="/dashboard" replace />;
  }

  // If authenticated and has proper role access, render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;
