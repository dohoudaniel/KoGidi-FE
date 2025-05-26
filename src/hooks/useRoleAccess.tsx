
import { useAuth, UserType } from './useAuth';
import { useMemo } from 'react';

interface RolePermissions {
  canAccessStudentDashboard: boolean;
  canAccessTeacherDashboard: boolean;
  canAccessParentDashboard: boolean;
  canCreateCourses: boolean;
  canGradeAssignments: boolean;
  canViewAllStudents: boolean;
  canMonitorChildren: boolean;
}

export const useRoleAccess = () => {
  const { user, isAuthenticated } = useAuth();

  const userRole: UserType | null = useMemo(() => {
    if (!user || !isAuthenticated) return null;
    
    // Check explicit userType first
    if (user.userType) return user.userType;
    
    // Fallback to boolean flags
    if (user.is_teacher) return 'teacher';
    if (user.is_parent) return 'parent';
    if (user.is_student) return 'student';
    
    // Default to student if no role is specified
    return 'student';
  }, [user, isAuthenticated]);

  const permissions: RolePermissions = useMemo(() => {
    const defaultPermissions: RolePermissions = {
      canAccessStudentDashboard: false,
      canAccessTeacherDashboard: false,
      canAccessParentDashboard: false,
      canCreateCourses: false,
      canGradeAssignments: false,
      canViewAllStudents: false,
      canMonitorChildren: false,
    };

    if (!userRole) return defaultPermissions;

    switch (userRole) {
      case 'student':
        return {
          ...defaultPermissions,
          canAccessStudentDashboard: true,
        };
      case 'teacher':
        return {
          ...defaultPermissions,
          canAccessTeacherDashboard: true,
          canCreateCourses: true,
          canGradeAssignments: true,
          canViewAllStudents: true,
        };
      case 'parent':
        return {
          ...defaultPermissions,
          canAccessParentDashboard: true,
          canMonitorChildren: true,
        };
      default:
        return defaultPermissions;
    }
  }, [userRole]);

  const hasPermission = (permission: keyof RolePermissions): boolean => {
    return permissions[permission];
  };

  const canAccess = (path: string): boolean => {
    if (!isAuthenticated) return false;

    switch (path) {
      case '/dashboard':
        return true; // All authenticated users can access dashboard (will be role-specific)
      case '/profile':
        return true; // All authenticated users can access profile
      case '/progress':
        return hasPermission('canAccessStudentDashboard') || hasPermission('canAccessParentDashboard');
      case '/courses':
        return true; // All users can view courses
      default:
        return true;
    }
  };

  return {
    userRole,
    permissions,
    hasPermission,
    canAccess,
    isStudent: userRole === 'student',
    isTeacher: userRole === 'teacher',
    isParent: userRole === 'parent',
  };
};
