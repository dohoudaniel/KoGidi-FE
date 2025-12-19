import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { fetchParentDashboard, ParentDashboardData } from '@/services/parentService';

/**
 * Custom hook for fetching parent dashboard data
 */
export const useParentDashboard = () => {
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [data, setData] = useState<ParentDashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadParentDashboard = async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const dashboardData = await fetchParentDashboard();
            setData(dashboardData);
        } catch (err: any) {
            console.error('Failed to load parent dashboard:', err);
            setError(err.message || 'Failed to load parent dashboard');

            // Set fallback/empty data
            setData({
                children: [],
                stats: {
                    total_children: 0,
                    total_courses: 0,
                    completed_courses: 0,
                    total_assignments: 0,
                    upcoming_assignments: 0,
                },
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated && !authLoading) {
            loadParentDashboard();
        }
    }, [isAuthenticated, authLoading]);

    return {
        data,
        isLoading: isLoading || authLoading,
        error,
        refresh: loadParentDashboard,
    };
};
