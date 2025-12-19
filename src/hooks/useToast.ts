import { useEffect } from 'react';
import { useToast as useShadcnToast } from '@/components/ui/use-toast';

/**
 * Custom hook for showing toast notifications
 * Wraps shadcn toast with additional utilities
 */

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastOptions {
    title?: string;
    description: string;
    duration?: number;
    type?: ToastType;
}

export const useToast = () => {
    const { toast } = useShadcnToast();

    const showToast = ({
        title,
        description,
        duration = 3000,
        type = 'info',
    }: ToastOptions) => {
        const variants: Record<ToastType, { variant: 'default' | 'destructive' }> = {
            success: { variant: 'default' },
            error: { variant: 'destructive' },
            warning: { variant: 'default' },
            info: { variant: 'default' },
        };

        toast({
            title: title || getDefaultTitle(type),
            description,
            duration,
            ...variants[type],
        });
    };

    const success = (description: string, title?: string) => {
        showToast({ type: 'success', description, title: title || '✅ Success' });
    };

    const error = (description: string, title?: string) => {
        showToast({ type: 'error', description, title: title || '❌ Error' });
    };

    const warning = (description: string, title?: string) => {
        showToast({ type: 'warning', description, title: title || '⚠️ Warning' });
    };

    const info = (description: string, title?: string) => {
        showToast({ type: 'info', description, title: title || 'ℹ️ Info' });
    };

    return {
        toast: showToast,
        success,
        error,
        warning,
        info,
    };
};

const getDefaultTitle = (type: ToastType): string => {
    const titles: Record<ToastType, string> = {
        success: '✅ Success',
        error: '❌ Error',
        warning: '⚠️ Warning',
        info: 'ℹ️ Info',
    };
    return titles[type];
};

/**
 * Hook to show API error toasts automatically
 */
export const useApiErrorToast = (error: Error | null) => {
    const { error: showError } = useToast();

    useEffect(() => {
        if (error) {
            showError(error.message || 'An unexpected error occurred');
        }
    }, [error, showError]);
};

/**
 * Hook to show success toast on successful mutation
 */
export const useSuccessToast = (isSuccess: boolean, message: string) => {
    const { success } = useToast();

    useEffect(() => {
        if (isSuccess) {
            success(message);
        }
    }, [isSuccess, message, success]);
};
