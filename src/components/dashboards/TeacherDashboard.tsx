import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAppContext } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { Mic, Users, BookOpen, ClipboardList, TrendingUp, Plus, Eye, MessageCircle } from 'lucide-react';
import CourseManagement from '@/components/teacher/CourseManagement';
import StudentProgressTracking from '@/components/teacher/StudentProgressTracking';

const TeacherDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { activateVoiceAssistant, activateChatAssistant } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');

  const userName = user?.first_name || user?.name?.split(' ')[0] || 'Teacher';

  // Mock teacher data
  const teacherStats = {
    totalStudents: 45,
    activeCourses: 6,
    pendingAssignments: 12,
    averageClassScore: 78
  };

  const recentClasses = [
    { id: 1, name: 'Mathematics Grade 5', students: 15, lastActivity: '2 hours ago', progress: 75 },
    { id: 2, name: 'English Language Grade 4', students: 18, lastActivity: '1 day ago', progress: 60 },
    { id: 3, name: 'Basic Science Grade 6', students: 12, lastActivity: '3 hours ago', progress: 85 }
  ];

  const pendingGrading = [
    { id: 1, student: 'Adebayo Johnson', assignment: 'Math Quiz Chapter 5', submitted: '2024-01-14', course: 'Mathematics' },
    { id: 2, student: 'Fatima Abdul', assignment: 'English Essay', submitted: '2024-01-13', course: 'English' },
    { id: 3, student: 'Chika Okafor', assignment: 'Science Project', submitted: '2024-01-12', course: 'Science' }
  ];

  const upcomingLessons = [
    { id: 1, title: 'Fractions and Decimals', class: 'Mathematics Grade 5', time: '10:00 AM', date: '2024-01-16' },
    { id: 2, title: 'Creative Writing', class: 'English Grade 4', time: '2:00 PM', date: '2024-01-16' },
    { id: 3, title: 'Plant Biology', class: 'Science Grade 6', time: '11:00 AM', date: '2024-01-17' }
  ];

  return (
    <div className="container mx-auto py-4 sm:py-8 px-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary-900">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Manage your classes and track student progress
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
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Create Course
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Users className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-lg sm:text-2xl font-bold">{teacherStats.totalStudents}</div>
            <div className="text-xs sm:text-sm text-gray-600">Total Students</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <BookOpen className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-green-500" />
            <div className="text-lg sm:text-2xl font-bold">{teacherStats.activeCourses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Active Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <ClipboardList className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-lg sm:text-2xl font-bold">{teacherStats.pendingAssignments}</div>
            <div className="text-xs sm:text-sm text-gray-600">Pending Grading</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <TrendingUp className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-purple-500" />
            <div className="text-lg sm:text-2xl font-bold text-kogidi-green">{teacherStats.averageClassScore}%</div>
            <div className="text-xs sm:text-sm text-gray-600">Class Average</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 mb-6 w-full">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="courses" className="text-xs sm:text-sm">Courses</TabsTrigger>
          <TabsTrigger value="progress" className="text-xs sm:text-sm">Progress</TabsTrigger>
          <TabsTrigger value="grading" className="text-xs sm:text-sm">Grading</TabsTrigger>
          <TabsTrigger value="schedule" className="text-xs sm:text-sm">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Recent Class Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentClasses.map((classItem) => (
                      <div key={classItem.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm sm:text-base">{classItem.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600">{classItem.students} students • Last activity: {classItem.lastActivity}</p>
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                              <span>Progress</span>
                              <span>{classItem.progress}%</span>
                            </div>
                            <Progress value={classItem.progress} className="h-2" />
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full sm:w-auto sm:ml-4">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Pending Grading</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingGrading.map((item) => (
                      <div key={item.id} className="border-l-4 border-orange-500 pl-4">
                        <h4 className="font-medium text-xs sm:text-sm">{item.student}</h4>
                        <p className="text-xs sm:text-sm text-gray-600">{item.assignment}</p>
                        <p className="text-xs text-gray-500">{item.course} • {item.submitted}</p>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline" size="sm">
                    View All Pending
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Upcoming Lessons</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingLessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-xs sm:text-sm">{lesson.title}</p>
                          <p className="text-xs text-gray-600">{lesson.class}</p>
                          <p className="text-xs text-gray-500">{lesson.date} at {lesson.time}</p>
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
          <CourseManagement />
        </TabsContent>

        <TabsContent value="progress">
          <StudentProgressTracking />
        </TabsContent>

        <TabsContent value="grading">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Assignments to Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingGrading.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm sm:text-base">{item.student}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{item.assignment}</p>
                      <p className="text-xs text-gray-500">{item.course} • Submitted: {item.submitted}</p>
                    </div>
                    <Button size="sm" className="w-full sm:w-auto">Grade</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Teaching Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingLessons.map((lesson) => (
                  <div key={lesson.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm sm:text-base">{lesson.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{lesson.class}</p>
                      <p className="text-xs text-gray-500">{lesson.date} at {lesson.time}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">Edit</Button>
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

export default TeacherDashboard;
