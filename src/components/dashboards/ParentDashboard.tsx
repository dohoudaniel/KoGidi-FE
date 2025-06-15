import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { useAppContext } from '@/contexts/AppContext';
import { Mic, Users, BookOpen, TrendingUp, Calendar, MessageSquare, Eye, Download, Plus } from 'lucide-react';
import AddChildForm from '@/components/parent/AddChildForm';

const ParentDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { activateVoiceAssistant, activateChatAssistant } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');

  const userName = user?.first_name || user?.name?.split(' ')[0] || 'Parent';

  // Mock parent data
  const parentStats = {
    totalChildren: 2,
    activeCourses: 8,
    completedAssignments: 25,
    averageProgress: 73
  };

  const children = [
    {
      id: 1,
      name: 'Adebayo Johnson',
      grade: 'Grade 5',
      currentCourses: 4,
      averageScore: 85,
      lastActivity: '2 hours ago',
      weeklyProgress: 78,
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies']
    },
    {
      id: 2,
      name: 'Kemi Johnson',
      grade: 'Grade 3',
      currentCourses: 4,
      averageScore: 92,
      lastActivity: '1 hour ago',
      weeklyProgress: 95,
      subjects: ['Mathematics', 'English', 'Science', 'Art']
    }
  ];

  const recentActivity = [
    { id: 1, child: 'Adebayo', activity: 'Completed Mathematics Quiz', score: '87%', time: '2 hours ago' },
    { id: 2, child: 'Kemi', activity: 'Started English Lesson', score: null, time: '1 hour ago' },
    { id: 3, child: 'Adebayo', activity: 'Submitted Science Project', score: '92%', time: '1 day ago' },
    { id: 4, child: 'Kemi', activity: 'Completed Art Assignment', score: '95%', time: '2 days ago' }
  ];

  const upcomingEvents = [
    { id: 1, title: 'Parent-Teacher Conference', child: 'Adebayo', date: '2024-01-20', time: '3:00 PM' },
    { id: 2, title: 'Mathematics Test', child: 'Kemi', date: '2024-01-18', time: '10:00 AM' },
    { id: 3, title: 'Science Fair Submission', child: 'Adebayo', date: '2024-01-25', time: '11:00 AM' }
  ];

  const notifications = [
    { id: 1, type: 'achievement', message: 'Kemi completed her weekly learning goal!', time: '1 hour ago' },
    { id: 2, type: 'assignment', message: 'Adebayo has a Math assignment due tomorrow', time: '3 hours ago' },
    { id: 3, type: 'progress', message: 'Weekly progress report is available', time: '1 day ago' }
  ];

  return (
    <div className="container mx-auto py-4 sm:py-8 px-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary-900">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Monitor your children's learning progress and stay engaged
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button size="lg" onClick={activateVoiceAssistant} className="w-full sm:w-auto">
            <Mic className="mr-2 h-4 w-4" />
            Ask KoGidi
          </Button>
          <Button size="lg" onClick={activateChatAssistant} variant="outline" className="w-full sm:w-auto">
            <MessageSquare className="mr-2 h-4 w-4" />
            Chat With KoGidi
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Users className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-lg sm:text-2xl font-bold">{parentStats.totalChildren}</div>
            <div className="text-xs sm:text-sm text-gray-600">Children</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <BookOpen className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-green-500" />
            <div className="text-lg sm:text-2xl font-bold">{parentStats.activeCourses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Active Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Calendar className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-lg sm:text-2xl font-bold">{parentStats.completedAssignments}</div>
            <div className="text-xs sm:text-sm text-gray-600">Completed Tasks</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <TrendingUp className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-purple-500" />
            <div className="text-lg sm:text-2xl font-bold text-kogidi-green">{parentStats.averageProgress}%</div>
            <div className="text-xs sm:text-sm text-gray-600">Avg Progress</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 mb-6 w-full">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="children" className="text-xs sm:text-sm">My Children</TabsTrigger>
          <TabsTrigger value="manage" className="text-xs sm:text-sm">Manage</TabsTrigger>
          <TabsTrigger value="activity" className="text-xs sm:text-sm">Activity</TabsTrigger>
          <TabsTrigger value="communication" className="text-xs sm:text-sm">Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Children Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {children.map((child) => (
                      <div key={child.id} className="p-4 border rounded-lg">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                          <div>
                            <h4 className="font-medium text-base sm:text-lg">{child.name}</h4>
                            <p className="text-xs sm:text-sm text-gray-600">{child.grade} • {child.currentCourses} active courses</p>
                          </div>
                          <div className="text-center sm:text-right">
                            <div className="text-xl sm:text-2xl font-bold text-kogidi-green">{child.averageScore}%</div>
                            <div className="text-xs sm:text-sm text-gray-600">Average Score</div>
                          </div>
                        </div>
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                            <span>Weekly Progress</span>
                            <span>{child.weeklyProgress}%</span>
                          </div>
                          <Progress value={child.weeklyProgress} className="h-2" />
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {child.subjects.map((subject) => (
                            <span key={subject} className="px-2 py-1 bg-kogidi-green/10 text-kogidi-green text-xs rounded">
                              {subject}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm text-gray-500">Last activity: {child.lastActivity}</span>
                          <Button size="sm" variant="outline" className="w-full sm:w-auto">
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.slice(0, 4).map((activity) => (
                      <div key={activity.id} className="border-l-4 border-kogidi-green pl-4">
                        <h4 className="font-medium text-xs sm:text-sm">{activity.child}</h4>
                        <p className="text-xs sm:text-sm text-gray-600">{activity.activity}</p>
                        {activity.score && (
                          <p className="text-xs sm:text-sm font-medium text-kogidi-green">{activity.score}</p>
                        )}
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Upcoming Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                      <div key={event.id}>
                        <p className="font-medium text-xs sm:text-sm">{event.title}</p>
                        <p className="text-xs text-gray-600">{event.child}</p>
                        <p className="text-xs text-gray-500">{event.date} at {event.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="children">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {children.map((child) => (
              <Card key={child.id}>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">{child.name}</CardTitle>
                  <p className="text-xs sm:text-sm text-gray-600">{child.grade}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Score</span>
                      <span className="font-bold text-kogidi-green">{child.averageScore}%</span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                        <span>Weekly Progress</span>
                        <span>{child.weeklyProgress}%</span>
                      </div>
                      <Progress value={child.weeklyProgress} className="h-2" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium mb-2">Current Subjects:</p>
                      <div className="flex flex-wrap gap-2">
                        {child.subjects.map((subject) => (
                          <span key={subject} className="px-2 py-1 bg-kogidi-green/10 text-kogidi-green text-xs rounded">
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full" size="sm">View Detailed Report</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="manage">
          <AddChildForm />
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">All Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm sm:text-base">{activity.child}</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{activity.activity}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                    {activity.score && (
                      <div className="text-center sm:text-right">
                        <div className="font-bold text-kogidi-green">{activity.score}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communication">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Messages & Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                    <MessageSquare className="h-5 w-5 mt-0.5 text-kogidi-green flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact Teachers
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ParentDashboard;
