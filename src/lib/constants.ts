/**
 * Application constants
 * Centralized place for all magic numbers and strings
 */

// API Configuration
export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
    TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000, // 1 second
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token',
    REFRESH_TOKEN: 'refresh_token',
    USER_DATA: 'user_data',
    THEME: 'theme',
    LANGUAGE: 'language',
    RECENT_SEARCHES: 'recent_searches',
} as const;

// Route Paths
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    DASHBOARD: '/dashboard',
    COURSES: '/courses',
    COURSE_DETAIL: '/courses/:courseId',
    PROFILE: '/profile',
    PROGRESS: '/progress',
    NOT_FOUND: '*',
} as const;

// User Types
export const USER_TYPES = {
    STUDENT: 'student',
    TEACHER: 'teacher',
    PARENT: 'parent',
} as const;

// Course Levels
export const COURSE_LEVELS = {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
} as const;

// Grade Levels
export const GRADE_LEVELS = {
    PRIMARY_1: 'primary_1',
    PRIMARY_2: 'primary_2',
    PRIMARY_3: 'primary_3',
    PRIMARY_4: 'primary_4',
    PRIMARY_5: 'primary_5',
    PRIMARY_6: 'primary_6',
    JSS_1: 'jss_1',
    JSS_2: 'jss_2',
    JSS_3: 'jss_3',
    SSS_1: 'sss_1',
    SSS_2: 'sss_2',
    SSS_3: 'sss_3',
} as const;

//Label for grade levels
export const GRADE_LABELS = {
    primary_1: 'Primary 1',
    primary_2: 'Primary 2',
    primary_3: 'Primary 3',
    primary_4: 'Primary 4',
    primary_5: 'Primary 5',
    primary_6: 'Primary 6',
    jss_1: 'JSS 1',
    jss_2: 'JSS 2',
    jss_3: 'JSS 3',
    sss_1: 'SSS 1',
    sss_2: 'SSS 2',
    sss_3: 'SSS 3',
} as const;

// Assignment Status
export const ASSIGNMENT_STATUS = {
    PENDING: 'pending',
    SUBMITTED: 'submitted',
    GRADED: 'graded',
} as const;

// Assignment Priority
export const ASSIGNMENT_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
} as const;

// Achievement Types
export const ACHIEVEMENT_TYPES = {
    COURSE_COMPLETION: 'course_completion',
    STREAK: 'streak',
    SCORE: 'score',
    MILESTONE: 'milestone',
} as const;

// Pagination
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 20, 30, 50, 100],
    MAX_PAGE_SIZE: 100,
} as const;

// Validation Rules
export const VALIDATION = {
    MIN_PASSWORD_LENGTH: 8,
    MAX_PASSWORD_LENGTH: 128,
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 50,
    MAX_BIO_LENGTH: 500,
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    MAX_FILES_PER_UPLOAD: 5,
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
} as const;

// Time Constants
export const TIME = {
    DEBOUNCE_DELAY: 300, // ms
    TOAST_DURATION: 3000, // ms
    SESSION_TIMEOUT: 15 * 60 * 1000, // 15 minutes
    REFRESH_TOKEN_BEFORE: 5 * 60 * 1000, // 5 minutes before expiry
} as const;

// UI Constants
export const UI = {
    SKELETON_DELAY: 200, // ms
    ANIMATION_DURATION: 300, // ms
    MAX_TOAST_NOTIFICATIONS: 3,
    MOBILE_BREAKPOINT: 768, // pixels
    TABLET_BREAKPOINT: 1024, // pixels
} as const;

// Error Messages
export const ERROR_MESSAGES = {
    NETWORK_ERROR: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'You are not authorized to perform this action.',
    NOT_FOUND: 'The requested resource was not found.',
    SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
    VALIDATION_ERROR: 'Please check your input and try again.',
    SESSION_EXPIRED: 'Your session has expired. Please login again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
    LOGIN_SUCCESS: 'Successfully logged in!',
    LOGOUT_SUCCESS: 'Successfully logged out!',
    SIGNUP_SUCCESS: 'Account created successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    ASSIGNMENT_SUBMITTED: 'Assignment submitted successfully!',
    COURSE_ENROLLED: 'Successfully enrolled in course!',
} as const;

// Progress Thresholds
export const PROGRESS_THRESHOLDS = {
    LOW: 33,
    MEDIUM: 66,
    HIGH: 100,
} as const;

// Score Ranges
export const SCORE_RANGES = {
    EXCELLENT: { min: 90, max: 100, label: 'Excellent', color: 'green' },
    VERY_GOOD: { min: 80, max: 89, label: 'Very Good', color: 'blue' },
    GOOD: { min: 70, max: 79, label: 'Good', color: 'cyan' },
    FAIR: { min: 60, max: 69, label: 'Fair', color: 'yellow' },
    POOR: { min: 0, max: 59, label: 'Needs Improvement', color: 'red' },
} as const;

// Feature Flags (for gradual rollout)
export const FEATURES = {
    VOICE_ASSISTANT: true,
    CHAT_ASSISTANT: true,
    OFFLINE_MODE: false,
    ANALYTICS: true,
    NOTIFICATIONS: true,
} as const;

// External Links
export const EXTERNAL_LINKS = {
    SUPPORT_EMAIL: 'support@kogidi.com',
    HELP_CENTER: 'https://help.kogidi.com',
    PRIVACY_POLICY: 'https://kogidi.com/privacy',
    TERMS_OF_SERVICE: 'https://kogidi.com/terms',
    GITHUB: 'https://github.com/kogidi',
} as const;

// Default Values
export const DEFAULTS = {
    AVATAR_PLACEHOLDER: '/placeholder-avatar.svg',
    COURSE_THUMBNAIL: '/placeholder-course.svg',
    LANGUAGE: 'en',
    THEME: 'light',
    ITEMS_PER_PAGE: 10,
} as const;

// Type exports for better TypeScript support
export type UserType = typeof USER_TYPES[keyof typeof USER_TYPES];
export type CourseLevel = typeof COURSE_LEVELS[keyof typeof COURSE_LEVELS];
export type GradeLevel = typeof GRADE_LEVELS[keyof typeof GRADE_LEVELS];
export type AssignmentStatus = typeof ASSIGNMENT_STATUS[keyof typeof ASSIGNMENT_STATUS];
export type AssignmentPriority = typeof ASSIGNMENT_PRIORITY[keyof typeof ASSIGNMENT_PRIORITY];
export type AchievementType = typeof ACHIEVEMENT_TYPES[keyof typeof ACHIEVEMENT_TYPES];
