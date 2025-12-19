import { z } from 'zod';

/**
 * Validation schemas for all forms in the application
 * Using Zod for runtime type checking and validation
 */

// Login Form Schema
export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    password: z
        .string()
        .min(1, 'Password is required')
        .min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Signup Form Schema
export const signupSchema = z.object({
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    password: z
        .string()
        .min(1, 'Password is required')
        .min(8, 'Password must be at least 8 characters')
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            'Password must contain at least one uppercase letter, one lowercase letter, and one number'
        ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    firstName: z
        .string()
        .min(1, 'First name is required')
        .min(2, 'First name must be at least 2 characters'),
    lastName: z
        .string()
        .min(1, 'Last name is required')
        .min(2, 'Last name must be at least 2 characters'),
    userType: z.enum(['student', 'teacher', 'parent'], {
        required_error: 'Please select a user type',
    }),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
});

export type SignupFormData = z.infer<typeof signupSchema>;

// Profile Update Schema
export const profileUpdateSchema = z.object({
    firstName: z
        .string()
        .min(2, 'First name must be at least 2 characters')
        .optional(),
    lastName: z
        .string()
        .min(2, 'Last name must be at least 2 characters')
        .optional(),
    email: z
        .string()
        .email('Please enter a valid email address')
        .optional(),
    phoneNumber: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')
        .optional()
        .or(z.literal('')),
    bio: z
        .string()
        .max(500, 'Bio must be less than 500 characters')
        .optional(),
});

export type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;

// Assignment Submission Schema
export const assignmentSubmissionSchema = z.object({
    assignmentId: z.number().positive(),
    answer: z
        .string()
        .min(1, 'Answer is required')
        .min(10, 'Answer must be at least 10 characters'),
    files: z
        .array(z.instanceof(File))
        .max(5, 'Maximum 5 files allowed')
        .optional(),
});

export type AssignmentSubmissionData = z.infer<typeof assignmentSubmissionSchema>;

// Course Filter Schema
export const courseFilterSchema = z.object({
    subject: z.string().optional(),
    grade: z.string().optional(),
    level: z.string().optional(),
    language: z.string().optional(),
    search: z.string().optional(),
});

export type CourseFilterData = z.infer<typeof courseFilterSchema>;

// Helper function to format Zod errors for display
export const formatZodError = (error: z.ZodError): Record<string, string> => {
    const errors: Record<string, string> = {};
    error.errors.forEach((err) => {
        if (err.path) {
            errors[err.path.join('.')] = err.message;
        }
    });
    return errors;
};

// Helper function to validate data against a schema
export const validateData = <T>(
    schema: z.ZodSchema<T>,
    data: unknown
): { success: boolean; data?: T; errors?: Record<string, string> } => {
    try {
        const validated = schema.parse(data);
        return { success: true, data: validated };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { success: false, errors: formatZodError(error) };
        }
        return { success: false, errors: { _general: 'Validation failed' } };
    }
};
