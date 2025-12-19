import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import CourseCard from '@/components/shared/CourseCard';
import ProgressChart from '@/components/shared/ProgressChart';
import { useAppContext } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardData } from '@/hooks/useDashboardData';
import { Mic, BookOpen, Award, Calendar, Target, MessageCircle } from 'lucide-react';

const StudentDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { activateVoiceAssistant, activateChatAssistant } = useAppContext();
  const { data: dashboardData, isLoading: isDashboardLoading } = useDashboardData();
  const [activeTab, setActiveTab] = useState('overview');

  const userName = user?.first_name || user?.name?.split(' ')[0] || 'Student';

  // Use real data from backend or fallback to defaults
  const studentStats = dashboardData?.stats || {
    total_courses: 0,
    completed_courses: 0,
    current_streak: 0,
    total_hours: 0,
    average_score: 0
  };

  const courses = dashboardData?.courses || [];
  const upcomingAssignments = dashboardData?.assignments || [];
  const achievements = dashboardData?.achievements || [];

  // Show loading state
  if (isDashboardLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-kogidi-green mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-4 sm:py-8 px-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary-900">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Ready to continue your learning journey?
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button size="lg" onClick={activateVoiceAssistant} className="w-full sm:w-auto">
            <Mic className="mr-2 h-4 w-4" />
            Ask KoGidi
          </Button>
          <Button size="lg" onClick={activateChatAssistant} variant="outline" className="w-full sm:w-auto">
            <MessageCircle className="mr-2 h-4 w-4" />
            Chat With KoGidi
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <BookOpen className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-lg sm:text-2xl font-bold">{studentStats.total_courses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Total Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Award className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-green-500" />
            <div className="text-lg sm:text-2xl font-bold">{studentStats.completed_courses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Target className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-lg sm:text-2xl font-bold">{studentStats.current_streak}</div>
            <div className="text-xs sm:text-sm text-gray-600">Day Streak</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Calendar className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-purple-500" />
            <div className="text-lg sm:text-2xl font-bold">{studentStats.total_hours}</div>
            <div className="text-xs sm:text-sm text-gray-600">Hours Learned</div>
          </CardContent>
        </Card>
        <Card className="col-span-2 lg:col-span-1">
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-lg sm:text-2xl font-bold text-kogidi-green">{Math.round(studentStats.average_score)}%</div>
            <div className="text-xs sm:text-sm text-gray-600">Average Score</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-4 mb-6 w-full">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="courses" className="text-xs sm:text-sm">My Courses</TabsTrigger>
          <TabsTrigger value="assignments" className="text-xs sm:text-sm">Assignments</TabsTrigger>
          <TabsTrigger value="achievements" className="text-xs sm:text-sm">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Continue Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {courses.slice(0, 4).map((course) => (
                      <CourseCard key={course.id} {...course} />
                    ))}
                  </div>
                </CardContent>
              </Card>
              <div className="mt-6">
                <ProgressChart />
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Upcoming Assignments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingAssignments.map((assignment) => (
                      <div key={assignment.id} className="border-l-4 border-kogidi-green pl-4">
                        <h4 className="font-medium text-sm sm:text-base">{assignment.title}</h4>
                        <p className="text-xs sm:text-sm text-gray-600">{assignment.course_title || 'Assignment'}</p>
                        <p className="text-xs text-gray-500">Due: {assignment.due_date}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {achievements.slice(0, 3).map((achievement) => (
                      <div key={achievement.id} className="flex items-center space-x-3">
                        <span className="text-xl sm:text-2xl">{achievement.icon}</span>
                        <div>
                          <p className="font-medium text-xs sm:text-sm">{achievement.title}</p>
                          <p className="text-xs text-gray-500">{achievement.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="courses">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">My Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">All Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAssignments.map((assignment) => (
                  <div key={assignment.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm sm:text-base">{assignment.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{assignment.course}</p>
                      <p className="text-xs text-gray-500">Due: {assignment.dueDate}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">View</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Your Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="p-4 border rounded-lg text-center">
                    <div className="text-3xl sm:text-4xl mb-2">{achievement.icon}</div>
                    <h4 className="font-medium text-sm sm:text-base">{achievement.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-500">{achievement.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentDashboard;
