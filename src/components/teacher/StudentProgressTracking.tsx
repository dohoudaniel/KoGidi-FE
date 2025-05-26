
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Eye, TrendingUp, TrendingDown, User } from 'lucide-react';

interface StudentProgress {
  id: string;
  name: string;
  grade: string;
  course: string;
  progress: number;
  averageScore: number;
  lastActive: string;
  completedLessons: number;
  totalLessons: number;
  timeSpent: number; // in minutes
  status: 'on-track' | 'behind' | 'ahead';
}

const StudentProgressTracking = () => {
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');

  const students: StudentProgress[] = [
    {
      id: '1',
      name: 'Adebayo Johnson',
      grade: 'Grade 5',
      course: 'Mathematics',
      progress: 85,
      averageScore: 92,
      lastActive: '2 hours ago',
      completedLessons: 17,
      totalLessons: 20,
      timeSpent: 340,
      status: 'on-track'
    },
    {
      id: '2',
      name: 'Fatima Abdul',
      grade: 'Grade 4',
      course: 'English',
      progress: 65,
      averageScore: 78,
      lastActive: '1 day ago',
      completedLessons: 13,
      totalLessons: 20,
      timeSpent: 280,
      status: 'behind'
    },
    {
      id: '3',
      name: 'Chika Okafor',
      grade: 'Grade 6',
      course: 'Science',
      progress: 95,
      averageScore: 96,
      lastActive: '30 minutes ago',
      completedLessons: 19,
      totalLessons: 20,
      timeSpent: 420,
      status: 'ahead'
    },
    {
      id: '4',
      name: 'Ibrahim Musa',
      grade: 'Grade 5',
      course: 'Mathematics',
      progress: 72,
      averageScore: 84,
      lastActive: '4 hours ago',
      completedLessons: 14,
      totalLessons: 20,
      timeSpent: 290,
      status: 'on-track'
    }
  ];

  const filteredStudents = students.filter(student => {
    const courseMatch = selectedCourse === 'all' || student.course === selectedCourse;
    const gradeMatch = selectedGrade === 'all' || student.grade === selectedGrade;
    return courseMatch && gradeMatch;
  });

  const getStatusColor = (status: StudentProgress['status']) => {
    switch (status) {
      case 'on-track': return 'bg-green-100 text-green-800';
      case 'behind': return 'bg-red-100 text-red-800';
      case 'ahead': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: StudentProgress['status']) => {
    switch (status) {
      case 'ahead': return <TrendingUp className="h-4 w-4" />;
      case 'behind': return <TrendingDown className="h-4 w-4" />;
      default: return null;
    }
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const averageProgress = filteredStudents.reduce((sum, student) => sum + student.progress, 0) / filteredStudents.length || 0;
  const averageScore = filteredStudents.reduce((sum, student) => sum + student.averageScore, 0) / filteredStudents.length || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold">Student Progress Tracking</h2>
        <div className="flex gap-4">
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Courses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Science">Science</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All Grades" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Grades</SelectItem>
              <SelectItem value="Grade 4">Grade 4</SelectItem>
              <SelectItem value="Grade 5">Grade 5</SelectItem>
              <SelectItem value="Grade 6">Grade 6</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <User className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{filteredStudents.length}</div>
            <div className="text-sm text-gray-600">Total Students</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{Math.round(averageProgress)}%</div>
            <div className="text-sm text-gray-600">Avg Progress</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="h-8 w-8 mx-auto mb-2 bg-kogidi-green rounded-full flex items-center justify-center text-white font-bold">A</div>
            <div className="text-2xl font-bold">{Math.round(averageScore)}%</div>
            <div className="text-sm text-gray-600">Avg Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingDown className="h-8 w-8 mx-auto mb-2 text-red-500" />
            <div className="text-2xl font-bold">{filteredStudents.filter(s => s.status === 'behind').length}</div>
            <div className="text-sm text-gray-600">Need Help</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="detailed">Detailed View</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <Card key={student.id}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{student.name}</CardTitle>
                      <p className="text-sm text-gray-600">{student.grade} • {student.course}</p>
                    </div>
                    <Badge className={getStatusColor(student.status)}>
                      {getStatusIcon(student.status)}
                      <span className="ml-1">{student.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{student.progress}%</span>
                      </div>
                      <Progress value={student.progress} className="h-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Average Score</p>
                        <p className="font-bold text-kogidi-green">{student.averageScore}%</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Lessons</p>
                        <p className="font-medium">{student.completedLessons}/{student.totalLessons}</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      Last active: {student.lastActive}
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="detailed" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Student Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredStudents.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{student.name}</h4>
                        <Badge className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{student.grade} • {student.course}</p>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Progress</p>
                          <p className="font-medium">{student.progress}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Avg Score</p>
                          <p className="font-medium">{student.averageScore}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Time Spent</p>
                          <p className="font-medium">{formatTime(student.timeSpent)}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Last Active</p>
                          <p className="font-medium">{student.lastActive}</p>
                        </div>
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
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentProgressTracking;
