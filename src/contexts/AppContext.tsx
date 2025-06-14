
import { createContext, useState, useContext, ReactNode } from 'react';

// Course interface
interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  language: string;
  duration: string;
  lessons: number;
  category: string;
  thumbnail: string;
  grade: string; // Made required to fix build errors
  subject: string; // Made required to fix build errors
  isDownloaded?: boolean;
  progress?: number;
}

// App states
interface AppState {
  isVoiceAssistantActive: boolean;
  courses: Course[];
  downloadedCourses: Course[];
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
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock courses data with required properties
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Mathematics',
    description: 'Learn basic mathematical concepts',
    level: 'Beginner',
    language: 'English',
    duration: '4 weeks',
    lessons: 12,
    category: 'Mathematics',
    grade: 'Primary',
    subject: 'Mathematics',
    thumbnail: '/placeholder.svg',
    isDownloaded: false,
    progress: 0
  },
  {
    id: '2',
    title: 'Basic Science',
    description: 'Explore fundamental science principles',
    level: 'Beginner',
    language: 'English',
    duration: '6 weeks',
    lessons: 18,
    category: 'Science',
    grade: 'Primary',
    subject: 'Science',
    thumbnail: '/placeholder.svg',
    isDownloaded: false,
    progress: 0
  },
  {
    id: '3',
    title: 'Yoruba Language',
    description: 'Learn Yoruba language basics',
    level: 'Beginner',
    language: 'Yoruba',
    duration: '8 weeks',
    lessons: 24,
    category: 'Language',
    grade: 'Primary',
    subject: 'Language',
    thumbnail: '/placeholder.svg',
    isDownloaded: false,
    progress: 0
  }
];

// App provider props
interface AppProviderProps {
  children: ReactNode;
}

// App provider component
export const AppProvider = ({ children }: AppProviderProps) => {
  // App state
  const [isVoiceAssistantActive, setIsVoiceAssistantActive] = useState(false);
  const [courses] = useState<Course[]>(mockCourses);
  const [downloadedCourses, setDownloadedCourses] = useState<Course[]>([]);
  
  // Authentication state (mocked)
  const [isAuthenticated] = useState(true);

  // Chat assistant state
  const [isChatAssistantActive, setIsChatAssistantActive] = useState(false);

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
    const course = courses.find(c => c.id === courseId);
    if (course && !downloadedCourses.find(dc => dc.id === courseId)) {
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
        activateVoiceAssistant,
        deactivateVoiceAssistant,
        isChatAssistantActive,
        activateChatAssistant,
        deactivateChatAssistant,
        downloadCourse,
        changeLanguage,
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
