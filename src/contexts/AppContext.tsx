import { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { fetchCourses, fetchMyCourses, Course } from '@/services/dashboardService';
import { useAuth } from '@/hooks/useAuth';

// App states
interface AppState {
  isVoiceAssistantActive: boolean;
  courses: Course[];
  downloadedCourses: Course[];
  isLoadingCourses: boolean;
}

// Authentication states
interface AuthState {
  isAuthenticated: boolean;
}

// Chat Assistant state
interface ChatState {
  isChatAssistantActive: boolean;
}

// App context interface
interface AppContextType extends AppState, AuthState, ChatState {
  activateVoiceAssistant: () => void;
  deactivateVoiceAssistant: () => void;
  activateChatAssistant: () => void;
  deactivateChatAssistant: () => void;
  downloadCourse: (courseId: string) => void;
  changeLanguage: (language: string) => void;
  refreshCourses: () => Promise<void>;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// App provider props
interface AppProviderProps {
  children: ReactNode;
}

// App provider component
export const AppProvider = ({ children }: AppProviderProps) => {
  const { isAuthenticated } = useAuth();

  // App state
  const [isVoiceAssistantActive, setIsVoiceAssistantActive] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [downloadedCourses, setDownloadedCourses] = useState<Course[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);

  // Chat assistant state
  const [isChatAssistantActive, setIsChatAssistantActive] = useState(false);

  // Fetch courses from API - memoized to prevent infinite loops
  const refreshCourses = useCallback(async () => {
    if (!isAuthenticated) {
      setCourses([]);
      setDownloadedCourses([]);
      return;
    }

    setIsLoadingCourses(true);
    try {
      const [allCourses, myCourses] = await Promise.all([
        fetchCourses(),
        fetchMyCourses().catch(() => []) // Fail gracefully if user has no courses
      ]);

      console.log('Fetched courses:', allCourses.length, 'My courses:', myCourses.length);
      setCourses(allCourses);
      setDownloadedCourses(myCourses);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      // Set empty arrays on error
      setCourses([]);
      setDownloadedCourses([]);
    } finally {
      setIsLoadingCourses(false);
    }
  }, [isAuthenticated]);

  // Fetch courses when user authenticates - only once per auth change
  useEffect(() => {
    let mounted = true;

    if (isAuthenticated && mounted) {
      refreshCourses();
    }

    return () => {
      mounted = false;
    };
  }, [isAuthenticated, refreshCourses]);

  // Voice assistant methods
  const activateVoiceAssistant = () => {
    setIsVoiceAssistantActive(true);
  };

  const deactivateVoiceAssistant = () => {
    setIsVoiceAssistantActive(false);
  };

  // Chat assistant methods
  const activateChatAssistant = () => {
    setIsChatAssistantActive(true);
  };

  const deactivateChatAssistant = () => {
    setIsChatAssistantActive(false);
  };

  // Course methods
  const downloadCourse = (courseId: string) => {
    const course = courses.find(c => c.id.toString() === courseId);
    if (course && !downloadedCourses.find(dc => dc.id.toString() === courseId)) {
      setDownloadedCourses(prev => [...prev, course]);
    }
  };

  // Language method
  const changeLanguage = (language: string) => {
    // This would typically interact with i18n
    console.log('Language changed to:', language);
  };

  return (
    <AppContext.Provider
      value={{
        isVoiceAssistantActive,
        isAuthenticated,
        courses,
        downloadedCourses,
        isLoadingCourses,
        activateVoiceAssistant,
        deactivateVoiceAssistant,
        isChatAssistantActive,
        activateChatAssistant,
        deactivateChatAssistant,
        downloadCourse,
        changeLanguage,
        refreshCourses,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Hook to use app context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
