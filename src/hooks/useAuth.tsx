
import { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import api from '../services/apiClient';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { useTranslation } from 'react-i18next';

// User types
export type UserType = 'student' | 'teacher' | 'parent';

// Authentication states
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// User interface
interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  resident_state?: string; // State in Nigeria where user lives
}

// Login form data
interface LoginData {
  email: string;
  password: string;
  userType: UserType;
}

// Signup form data
interface SignupData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password2: string;
  resident_state: string;
  is_student: boolean;
  is_teacher: boolean;
  is_parent: boolean;
}

// Auth context interface
interface AuthContextType extends AuthState {
  login: (data: LoginData) => Promise<void>;
  signup: (data: SignupData, userType: UserType) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth provider props
interface AuthProviderProps {
  children: ReactNode;
}

// Auth provider component
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // Auth state
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get('/api/v1/auth/me/');
        setAuthState({
          user: response.data,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        console.log('Not authenticated or failed to fetch user');
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    checkAuth();
  }, []);

  // Listen for auth events (like unauthorized from interceptor)
  useEffect(() => {
    const handleUnauthorized = () => {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, []);

  // Login function
  const login = async (data: LoginData) => {
    try {
      // Add user type as query parameter
      const response = await api.post(`/api/v1/auth/login/?type=${data.userType}`, {
        email: data.email,
        password: data.password,
      });

      setAuthState({
        user: response.data,
        isAuthenticated: true,
        isLoading: false,
      });

      toast({
        title: t('auth.loginSuccess'),
        description: t('auth.welcomeBack'),
      });
      
      // Redirect to dashboard based on user type
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      
      toast({
        title: t('auth.loginError'),
        description: error.response?.data?.message || t('auth.invalidCredentials'),
        variant: 'destructive',
      });
      
      throw error;
    }
  };

  // Signup function
  const signup = async (data: SignupData, userType: UserType) => {
    try {
      // Format the request as the API expects
      const payload = {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        password: data.password,
        password2: data.password2,
        resident_state: data.resident_state,
        is_student: data.is_student,
        is_teacher: data.is_teacher,
        is_parent: data.is_parent
      };

      // Add user type as query parameter
      const response = await api.post(`/api/v1/auth/signup/?type=${userType}`, payload);

      setAuthState({
        user: response.data,
        isAuthenticated: true,
        isLoading: false,
      });

      toast({
        title: t('auth.signupSuccess'),
        description: t('auth.accountCreated'),
      });
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Signup error:', error);
      
      toast({
        title: t('auth.signupError'),
        description: error.response?.data?.message || t('auth.registrationFailed'),
        variant: 'destructive',
      });
      
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await api.post('/api/v1/auth/logout/');
      
      // Clear auth state
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });

      toast({
        title: t('auth.logoutSuccess'),
        description: t('auth.loggedOut'),
      });
      
      // Redirect to home
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      
      // Even if logout API fails, clear the local state
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
      
      navigate('/');
    }
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const response = await api.get('/api/v1/auth/me/');
      
      setAuthState({
        user: response.data,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      console.error('Failed to refresh user data', error);
    }
  };

  // Provide auth context
  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

// Example usage:
/*
import { useAuth } from '@/hooks/useAuth';

const MyComponent = () => {
  const { isAuthenticated, user, login, logout } = useAuth();

  const handleLogin = async () => {
    try {
      await login({ 
        email: 'user@example.com', 
        password: 'password123',
        userType: 'student' 
      });
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  // Protected API call example
  const fetchProtectedData = async () => {
    try {
      // The interceptor will handle token refresh if needed
      const response = await api.get('/api/v1/protected/resource');
      return response.data;
    } catch (error) {
      // Handle specific errors here
      console.error('Error fetching protected data', error);
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {user?.name}</p>
          <button onClick={logout}>Logout</button>
          <button onClick={fetchProtectedData}>Fetch Protected Data</button>
        </>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
};
*/
