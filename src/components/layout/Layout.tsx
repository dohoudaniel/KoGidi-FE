
import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      <motion.main 
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.main>
      {!hideFooter && <Footer />}
      
      <AnimatePresence>
        {isVoiceAssistantActive && (
          <VoiceAssistant 
            isOpen={isVoiceAssistantActive} 
            onClose={deactivateVoiceAssistant} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
