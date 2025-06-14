import { createContext, useState, useContext, ReactNode } from 'react';

// App states
interface AppState {
  isVoiceAssistantActive: boolean;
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
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// App provider props
interface AppProviderProps {
  children: ReactNode;
}

// App provider component
export const AppProvider = ({ children }: AppProviderProps) => {
  // App state
  const [isVoiceAssistantActive, setIsVoiceAssistantActive] = useState(false);
  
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

  return (
    <AppContext.Provider
      value={{
        isVoiceAssistantActive,
        isAuthenticated,
        activateVoiceAssistant,
        deactivateVoiceAssistant,
        isChatAssistantActive,
        activateChatAssistant,
        deactivateChatAssistant,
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
