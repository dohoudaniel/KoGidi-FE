import apiClient from './apiClient';

// Parent Dashboard Data Interface
export interface ChildData {
    id: number;
    name: string;
    email: string;
    grade_level: string;
    school_name: string;
    relationship: string;
    is_primary: boolean;
    stats: {
        total_courses: number;
        completed_courses: number;
        average_score: number;
        total_hours: number;
        total_assignments: number;
        pending_assignments: number;
    };
    progress: Array<{
        course_id: number;
        course_title: string;
        progress_percentage: number;
        completed_lessons: number;
        total_lessons: number;
        average_score: number;
        is_completed: boolean;
    }>;
    recent_assignments: Array<{
        id: number;
        title: string;
        course_title: string;
        due_date: string | null;
        status: string;
        priority: string;
        score: number | null;
    }>;
    achievements: Array<{
        id: number;
        title: string;
        icon: string;
        earned_at: string | null;
    }>;
}

export interface ParentStats {
    total_children: number;
    total_courses: number;
    completed_courses: number;
    total_assignments: number;
    upcoming_assignments: number;
}

export interface ParentDashboardData {
    children: ChildData[];
    stats: ParentStats;
    message?: string;
}

/**
 * Fetch parent dashboard data
 */
export const fetchParentDashboard = async (): Promise<ParentDashboardData> => {
    const response = await apiClient.get('/api/v1/parents/dashboard/');
    return response.data;
};

/**
 * Fetch specific child details
 */
export const fetchChildDetails = async (childId: number): Promise<ChildData | null> => {
    try {
        const dashboard = await fetchParentDashboard();
        return dashboard.children.find(child => child.id === childId) || null;
    } catch (error) {
        console.error('Error fetching child details:', error);
        return null;
    }
};
