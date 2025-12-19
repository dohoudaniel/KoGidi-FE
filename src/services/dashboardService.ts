import api from './apiClient';

/**
 * Dashboard API Service
 * Fetches comprehensive dashboard data from the backend
 */

export interface DashboardData {
    stats: {
        total_courses: number;
        completed_courses: number;
        current_streak: number;
        total_hours: number;
        average_score: number;
    };
    courses: Course[];
    recent_courses: Course[];
    assignments: Assignment[];
    achievements: Achievement[];
    progress: Progress[];
}

export interface Course {
    id: string | number;
    title: string;
    description: string;
    subject: string;
    grade: string;
    level: string;
    language: string;
    duration: string;
    category: string;
    thumbnail: string;
    lessons: number;
    total_lessons: number;
    isDownloaded?: boolean;
    progress?: number;
}

export interface Assignment {
    id: number;
    course: number;
    course_title: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'submitted' | 'graded';
    due_date: string;
    submitted_at?: string;
    score?: number;
}

export interface Achievement {
    id: number;
    title: string;
    description: string;
    achievement_type: string;
    icon: string;
    earned_at: string;
    date: string;
}

export interface Progress {
    id: number;
    course: Course;
    progress_percentage: number;
    completed_lessons: number;
    time_spent_minutes: number;
    is_completed: boolean;
    average_score: number;
}

/**
 * Fetch all dashboard data in one request
 */
export const fetchDashboardData = async (): Promise<DashboardData> => {
    const response = await api.get('/api/v1/dashboard/');
    return response.data;
};

/**
 * Fetch all courses
 */
export const fetchCourses = async (params?: {
    grade?: string;
    subject?: string;
    language?: string;
    search?: string;
}): Promise<Course[]> => {
    const response = await api.get('/api/v1/courses/', { params });
    return response.data;
};

/**
 * Fetch user's enrolled courses
 */
export const fetchMyCourses = async (): Promise<Course[]> => {
    const response = await api.get('/api/v1/courses/my_courses/');
    return response.data;
};

/**
 * Fetch student progress
 */
export const fetchProgress = async (): Promise<Progress[]> => {
    const response = await api.get('/api/v1/progress/');
    return response.data;
};

/**
 * Fetch student assignments
 */
export const fetchAssignments = async (status?: string): Promise<Assignment[]> => {
    const params = status ? { status } : {};
    const response = await api.get('/api/v1/assignments/', { params });
    return response.data;
};

/**
 * Fetch student achievements
 */
export const fetchAchievements = async (): Promise<Achievement[]> => {
    const response = await api.get('/api/v1/achievements/');
    return response.data;
};

/**
 * Fetch student statistics
 */
export const fetchStudentStats = async () => {
    const response = await api.get('/api/v1/stats/');
    return response.data;
};

/**
 * Create or update progress for a course
 */
export const updateProgress = async (data: {
    course_id: number;
    progress_percentage?: number;
    completed_lessons?: number;
    time_spent_minutes?: number;
    average_score?: number;
}) => {
    const response = await api.post('/api/v1/progress/', data);
    return response.data;
};

/**
 * Submit an assignment
 */
export const submitAssignment = async (assignmentId: number) => {
    const response = await api.post(`/api/v1/assignments/${assignmentId}/submit/`);
    return response.data;
};

export default {
    fetchDashboardData,
    fetchCourses,
    fetchMyCourses,
    fetchProgress,
    fetchAssignments,
    fetchAchievements,
    fetchStudentStats,
    updateProgress,
    submitAssignment,
};
