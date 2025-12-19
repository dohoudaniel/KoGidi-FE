import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { useParentDashboard } from '@/hooks/useParentDashboard';
import { useAppContext } from '@/contexts/AppContext';
import { Mic, Users, BookOpen, TrendingUp, Calendar, MessageSquare, Eye, Download, AlertCircle } from 'lucide-react';

const ParentDashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { activateVoiceAssistant, activateChatAssistant } = useAppContext();
  const { data: parentData, isLoading, error } = useParentDashboard();
  const [activeTab, setActiveTab] = useState('overview');

  const userName = user?.first_name || user?.name?.split(' ')[0] || 'Parent';

  // Show loading state
  if (isLoading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-kogidi-green mx-auto mb-4"></div>
            <p className="text-gray-600">Loading parent dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  // Get data or defaults
  const stats = parentData?.stats || {
    total_children: 0,
    total_courses: 0,
    completed_courses: 0,
    total_assignments: 0,
    upcoming_assignments: 0,
  };

  const children = parentData?.children || [];

  // Check if no children linked
  if (!isLoading && children.length === 0) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-6 w-6 text-yellow-500" />
              No Children Linked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              {parentData?.message || 'You don\'t have any children linked to your account yet.'}
            </p>
            <p className="text-sm text-gray-500">
              Please contact support or an administrator to link your children to your parent account.
            </p>
          </CardContent>
        </Card>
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
            Monitor your {stats.total_children > 1 ? `${stats.total_children} children's` : "child's"} learning progress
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
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Users className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-lg sm:text-2xl font-bold">{stats.total_children}</div>
            <div className="text-xs sm:text-sm text-gray-600">Children</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <BookOpen className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-green-500" />
            <div className="text-lg sm:text-2xl font-bold">{stats.total_courses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Active Courses</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <TrendingUp className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-purple-500" />
            <div className="text-lg sm:text-2xl font-bold">{stats.completed_courses}</div>
            <div className="text-xs sm:text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <Calendar className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-lg sm:text-2xl font-bold">{stats.total_assignments}</div>
            <div className="text-xs sm:text-sm text-gray-600">Total Assignments</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <AlertCircle className="h-6 sm:h-8 w-6 sm:w-8 mx-auto mb-2 text-red-500" />
            <div className="text-lg sm:text-2xl font-bold">{stats.upcoming_assignments}</div>
            <div className="text-xs sm:text-sm text-gray-600">Upcoming</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 mb-6 w-full">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="children" className="text-xs sm:text-sm">My Children</TabsTrigger>
          <TabsTrigger value="activity" className="text-xs sm:text-sm">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {children.map((child) => (
              <Card key={child.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg sm:text-xl">{child.name}</CardTitle>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {child.grade_level} • {child.school_name || 'School'} • {child.relationship}
                      </p>
                    </div>
                    <div className="text-center sm:text-right">
                      <div className="text-xl sm:text-2xl font-bold text-kogidi-green">
                        {Math.round(child.stats.average_score)}%
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">Average Score</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-xl font-bold">{child.stats.total_courses}</div>
                      <div className="text-xs text-gray-600">Courses</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-xl font-bold">{child.stats.completed_courses}</div>
                      <div className="text-xs text-gray-600">Completed</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-xl font-bold">{child.stats.total_hours}h</div>
                      <div className="text-xs text-gray-600">Study Time</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-xl font-bold">{child.stats.pending_assignments}</div>
                      <div className="text-xs text-gray-600">Pending</div>
                    </div>
                  </div>

                  {/* Recent Progress */}
                  {child.progress && child.progress.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium mb-3 text-sm">Course Progress</h4>
                      <div className="space-y-3">
                        {child.progress.slice(0, 3).map((progress, idx) => (
                          <div key={idx}>
                            <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                              <span className="font-medium">{progress.course_title}</span>
                              <span>{progress.progress_percentage}%</span>
                            </div>
                            <Progress value={progress.progress_percentage} className="h-2" />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                              <span>{progress.completed_lessons}/{progress.total_lessons} lessons</span>
                              <span>Score: {Math.round(progress.average_score)}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recent Assignments */}
                  {child.recent_assignments && child.recent_assignments.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium mb-3 text-sm">Recent Assignments</h4>
                      <div className="space-y-2">
                        {child.recent_assignments.slice(0, 3).map((assignment) => (
                          <div key={assignment.id} className="flex items-start justify-between p-2 border rounded text-xs sm:text-sm">
                            <div className="flex-1">
                              <p className="font-medium">{assignment.title}</p>
                              <p className="text-gray-600">{assignment.course_title}</p>
                              {assignment.due_date && (
                                <p className="text-gray-500">Due: {assignment.due_date}</p>
                              )}
                            </div>
                            <div className="text-right">
                              <span className={`px-2 py-1 rounded text-xs ${assignment.status === 'graded' ? 'bg-green-100 text-green-800' :
                                  assignment.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                                    'bg-yellow-100 text-yellow-800'
                                }`}>
                                {assignment.status}
                              </span>
                              {assignment.score && (
                                <p className="mt-1 font-bold text-kogidi-green">{Math.round(assignment.score)}%</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Achievements */}
                  {child.achievements && child.achievements.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3 text-sm">Recent Achievements</h4>
                      <div className="flex flex-wrap gap-2">
                        {child.achievements.map((achievement) => (
                          <div key={achievement.id} className="flex items-center gap-2 px-3 py-2 bg-kogidi-green/10 rounded">
                            <span className="text-2xl">{achievement.icon}</span>
                            <div>
                              <p className="text-xs font-medium">{achievement.title}</p>
                              {achievement.earned_at && (
                                <p className="text-xs text-gray-500">{achievement.earned_at}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="children">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {children.map((child) => (
              <Card key={child.id}>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">{child.name}</CardTitle>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {child.grade_level} • {child.school_name || 'School Not Set'}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Score</span>
                      <span className="font-bold text-kogidi-green text-lg">
                        {Math.round(child.stats.average_score)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Courses</span>
                      <span className="font-bold">{child.stats.total_courses}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Study Hours</span>
                      <span className="font-bold">{child.stats.total_hours}h</span>
                    </div>
                    <Button className="w-full" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Detailed Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">All Children's Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {children.map((child) => (
                  <div key={child.id} className="border-l-4 border-kogidi-green pl-4">
                    <h4 className="font-medium text-sm">{child.name}</h4>
                    <div className="mt-2 space-y-2">
                      {child.recent_assignments.slice(0, 2).map((assignment) => (
                        <div key={assignment.id} className="text-xs sm:text-sm text-gray-600">
                          <p>• {assignment.title} - {assignment.status}</p>
                        </div>
                      ))}
                    </div>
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

export default ParentDashboard;
