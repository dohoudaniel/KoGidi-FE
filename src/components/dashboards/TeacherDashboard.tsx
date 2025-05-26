
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAppContext } from '@/contexts/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { Mic, Users, BookOpen, ClipboardList, TrendingUp, Plus, Eye } from 'lucide-react';

const TeacherDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { activateVoiceAssistant } = useAppContext();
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
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary-900">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-600">
            Manage your classes and track student progress
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="lg" onClick={activateVoiceAssistant}>
            <Mic className="mr-2 h-4 w-4" />
            Ask KoGidi
          </Button>
          <Button variant="outline" size="lg">
            <Plus className="mr-2 h-4 w-4" />
            Create Course
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{teacherStats.totalStudents}</div>
            <div className="text-sm text-gray-600">Total Students</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{teacherStats.activeCourses}</div>
            <div className="text-sm text-gray-600">Active Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <ClipboardList className="h-8 w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold">{teacherStats.pendingAssignments}</div>
            <div className="text-sm text-gray-600">Pending Grading</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-500" />
            <div className="text-2xl font-bold text-kogidi-green">{teacherStats.averageClassScore}%</div>
            <div className="text-sm text-gray-600">Class Average</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="grading">Grading</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Class Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentClasses.map((classItem) => (
                      <div key={classItem.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium">{classItem.name}</h4>
                          <p className="text-sm text-gray-600">{classItem.students} students • Last activity: {classItem.lastActivity}</p>
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{classItem.progress}%</span>
                            </div>
                            <Progress value={classItem.progress} className="h-2" />
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="ml-4">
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
                  <CardTitle>Pending Grading</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingGrading.map((item) => (
                      <div key={item.id} className="border-l-4 border-orange-500 pl-4">
                        <h4 className="font-medium text-sm">{item.student}</h4>
                        <p className="text-sm text-gray-600">{item.assignment}</p>
                        <p className="text-xs text-gray-500">{item.course} • {item.submitted}</p>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    View All Pending
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Lessons</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingLessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{lesson.title}</p>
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

        <TabsContent value="classes">
          <Card>
            <CardHeader>
              <CardTitle>My Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentClasses.map((classItem) => (
                  <div key={classItem.id} className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">{classItem.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{classItem.students} students</p>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{classItem.progress}%</span>
                    </div>
                    <Progress value={classItem.progress} className="h-2 mb-3" />
                    <Button size="sm" className="w-full">Manage Class</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grading">
          <Card>
            <CardHeader>
              <CardTitle>Assignments to Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingGrading.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{item.student}</h4>
                      <p className="text-sm text-gray-600">{item.assignment}</p>
                      <p className="text-xs text-gray-500">{item.course} • Submitted: {item.submitted}</p>
                    </div>
                    <Button size="sm">Grade</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>Teaching Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingLessons.map((lesson) => (
                  <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{lesson.title}</h4>
                      <p className="text-sm text-gray-600">{lesson.class}</p>
                      <p className="text-xs text-gray-500">{lesson.date} at {lesson.time}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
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
