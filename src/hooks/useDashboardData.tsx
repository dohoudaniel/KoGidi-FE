import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import {
    fetchDashboardData,
    fetchAssignments,
    fetchAchievements,
    fetchStudentStats,
    DashboardData,
    Assignment,
    Achievement,
} from '@/services/dashboardService';

/**
 * Custom hook for fetching and managing dashboard data
 */
export const useDashboardData = () => {
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [data, setData] = useState<DashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadDashboardData = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const dashboardData = await fetchDashboardData();
            setData(dashboardData);
        } catch (err: any) {
            console.error('Failed to load dashboard data:', err);
            setError(err.message || 'Failed to load dashboard data');

            // Optionally set fallback/empty data
            setData({
                stats: {
                    total_courses: 0,
                    completed_courses: 0,
                    current_streak: 0,
                    total_hours: 0,
                    average_score: 0,
                },
                courses: [],
                recent_courses: [],
                assignments: [],
                achievements: [],
                progress: [],
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated && !authLoading) {
            loadDashboardData();
        }
    }, [isAuthenticated, authLoading]);

    return {
        data,
        isLoading: isLoading || authLoading,
        error,
        refresh: loadDashboardData,
    };
};

/**
 * Custom hook for fetching assignments
 */
export const useAssignments = (status?: string) => {
    const { isAuthenticated } = useAuth();
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadAssignments = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchAssignments(status);
            setAssignments(data);
        } catch (err: any) {
            console.error('Failed to load assignments:', err);
            setError(err.message || 'Failed to load assignments');
            setAssignments([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            loadAssignments();
        }
    }, [isAuthenticated, status]);

    return {
        assignments,
        isLoading,
        error,
        refresh: loadAssignments,
    };
};

/**
 * Custom hook for fetching achievements
 */
export const useAchievements = () => {
    const { isAuthenticated } = useAuth();
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadAchievements = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchAchievements();
            setAchievements(data);
        } catch (err: any) {
            console.error('Failed to load achievements:', err);
            setError(err.message || 'Failed to load achievements');
            setAchievements([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            loadAchievements();
        }
    }, [isAuthenticated]);

    return {
        achievements,
        isLoading,
        error,
        refresh: loadAchievements,
    };
};

/**
 * Custom hook for fetching student stats
 */
export const useStudentStats = () => {
    const { isAuthenticated } = useAuth();
    const [stats, setStats] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadStats = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchStudentStats();
            setStats(data);
        } catch (err: any) {
            console.error('Failed to load stats:', err);
            setError(err.message || 'Failed to load stats');
            setStats({
                total_courses: 0,
                completed_courses: 0,
                current_streak: 0,
                total_hours: 0,
                average_score: 0,
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            loadStats();
        }
    }, [isAuthenticated]);

    return {
        stats,
        isLoading,
        error,
        refresh: loadStats,
    };
};
