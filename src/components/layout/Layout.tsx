
import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import VoiceAssistant from '../shared/VoiceAssistant';
import { useAppContext } from '@/contexts/AppContext';

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
}

const Layout = ({ children, hideFooter = false }: LayoutProps) => {
  const { isVoiceAssistantActive, deactivateVoiceAssistant } = useAppContext();
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      {!hideFooter && <Footer />}
      
      <VoiceAssistant 
        isOpen={isVoiceAssistantActive} 
        onClose={deactivateVoiceAssistant} 
      />
    </div>
  );
};

export default Layout;
