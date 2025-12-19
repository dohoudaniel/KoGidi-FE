import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import apiClient from '@/services/apiClient';

/**
 * Teacher Dashboard Data Interface
 */
export interface TeacherClass {
    id: number;
    name: string;
    students: number;
    lastActivity: string;
    progress: number;
}

export interface TeacherStats {
    total_students: number;
    active_courses: number;
    pending_assignments: number;
    average_class_score: number;
}

export interface TeacherDashboardData {
    stats: TeacherStats;
    recent_classes: TeacherClass[];
    pending_grading: any[];
    upcoming_lessons: any[];
}

/**
 * Custom hook for fetching teacher dashboard data
 */
export const useTeacherDashboard = () => {
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [data, setData] = useState<TeacherDashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadTeacherDashboard = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const response = await apiClient.get('/api/v1/teachers/dashboard/');
            setData(response.data);
        } catch (err: any) {
            console.error('Failed to load teacher dashboard:', err);
            setError(err.message || 'Failed to load teacher dashboard');

            // Set fallback/empty data
            setData({
                stats: {
                    total_students: 0,
                    active_courses: 0,
                    pending_assignments: 0,
                    average_class_score: 0,
                },
                recent_classes: [],
                pending_grading: [],
                upcoming_lessons: [],
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated && !authLoading) {
            loadTeacherDashboard();
        }
    }, [isAuthenticated, authLoading]);

    return {
        data,
        isLoading: isLoading || authLoading,
        error,
        refresh: loadTeacherDashboard,
    };
};
