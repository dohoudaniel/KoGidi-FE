import axios, { AxiosError } from 'axios';

/**
 * API Error Handling Utilities
 * Centralized error handling for all API requests
 */

export interface ApiError {
    message: string;
    status?: number;
    field?: string;
    errors?: Record<string, string[]>;
}

/**
 * Extract user-friendly error message from API response
 */
export const getErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<any>;

        // Network error
        if (!axiosError.response) {
            return 'Network error. Please check your connection.';
        }

        const { status, data } = axiosError.response;

        // Handle different status codes
        switch (status) {
            case 400:
                return extractValidationErrors(data) || 'Invalid request. Please check your input.';
            case 401:
                return 'Your session has expired. Please login again.';
            case 403:
                return 'You do not have permission to perform this action.';
            case 404:
                return 'The requested resource was not found.';
            case 429:
                return 'Too many requests. Please try again later.';
            case 500:
                return 'Server error. Please try again later.';
            default:
                return data?.message || data?.detail || 'An unexpected error occurred.';
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return 'An unexpected error occurred.';
};

/**
 * Extract validation errors from Django REST Framework response
 */
const extractValidationErrors = (data: any): string | null => {
    if (!data) return null;

    // Single error message
    if (typeof data === 'string') {
        return data;
    }

    // DRF error format
    if (data.detail) {
        return typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
    }

    // Validation errors object
    if (typeof data === 'object') {
        const errors = Object.entries(data)
            .map(([field, messages]) => {
                const messageArray = Array.isArray(messages) ? messages : [messages];
                return `${field}: ${messageArray.join(', ')}`;
            })
            .join('. ');

        return errors || null;
    }

    return null;
};

/**
 * Parse API error into structured format
 */
export const parseApiError = (error: unknown): ApiError => {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<any>;

        return {
            message: getErrorMessage(error),
            status: axiosError.response?.status,
            errors: axiosError.response?.data,
        };
    }

    return {
        message: getErrorMessage(error),
    };
};

/**
 * Check if error is authentication related
 */
export const isAuthError = (error: unknown): boolean => {
    if (axios.isAxiosError(error)) {
        return error.response?.status === 401;
    }
    return false;
};

/**
 * Check if error is network related
 */
export const isNetworkError = (error: unknown): boolean => {
    if (axios.isAxiosError(error)) {
        return !error.response;
    }
    return false;
};

/**
 * Check if error is rate limiting
 */
export const isRateLimitError = (error: unknown): boolean => {
    if (axios.isAxiosError(error)) {
        return error.response?.status === 429;
    }
    return false;
};

/**
 * Get field-specific errors from validation response
 */
export const getFieldErrors = (error: unknown): Record<string, string> => {
    if (axios.isAxiosError(error)) {
        const data = error.response?.data;

        if (data && typeof data === 'object') {
            const fieldErrors: Record<string, string> = {};

            Object.entries(data).forEach(([field, messages]) => {
                if (Array.isArray(messages) && messages.length > 0) {
                    fieldErrors[field] = messages[0];
                } else if (typeof messages === 'string') {
                    fieldErrors[field] = messages;
                }
            });

            return fieldErrors;
        }
    }

    return {};
};

/**
 * Log error for debugging (development only)
 */
export const logError = (error: unknown, context?: string): void => {
    if (import.meta.env.DEV) {
        console.error(`[API Error${context ? ` - ${context}` : ''}]:`, error);

        if (axios.isAxiosError(error)) {
            console.error('Response:', error.response?.data);
            console.error('Status:', error.response?.status);
            console.error('Headers:', error.response?.headers);
        }
    }
};

/**
 * Retry failed request with exponential backoff
 */
export const retryRequest = async <T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    baseDelay: number = 1000
): Promise<T> => {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        } catch (error) {
            // Don't retry on client errors (4xx)
            if (axios.isAxiosError(error) && error.response?.status && error.response.status < 500) {
                throw error;
            }

            // Last attempt - throw error
            if (attempt === maxAttempts) {
                throw error;
            }

            // Wait before retry (exponential backoff)
            const delay = baseDelay * Math.pow(2, attempt - 1);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    throw new Error('Max retry attempts reached');
};
