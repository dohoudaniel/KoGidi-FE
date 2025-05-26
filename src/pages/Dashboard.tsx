
import { useAuth } from '@/hooks/useAuth';
import { useRoleAccess } from '@/hooks/useRoleAccess';
import Layout from '@/components/layout/Layout';
import StudentDashboard from '@/components/dashboards/StudentDashboard';
import TeacherDashboard from '@/components/dashboards/TeacherDashboard';
import ParentDashboard from '@/components/dashboards/ParentDashboard';

const Dashboard = () => {
  const { isLoading } = useAuth();
  const { userRole, isStudent, isTeacher, isParent } = useRoleAccess();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-kogidi-green"></div>
        </div>
      </Layout>
    );
  }

  const renderRoleSpecificDashboard = () => {
    if (isTeacher) {
      return <TeacherDashboard />;
    }
    
    if (isParent) {
      return <ParentDashboard />;
    }
    
    // Default to student dashboard
    return <StudentDashboard />;
  };

  return (
    <Layout>
      {renderRoleSpecificDashboard()}
    </Layout>
  );
};

export default Dashboard;
