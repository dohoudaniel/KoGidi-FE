
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAppContext } from '@/contexts/AppContext';
import LanguageSelector from '../shared/LanguageSelector';
import AuthModal from '../auth/AuthModal';
import { Mic, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import logoSvg from '/src/components/layout/logo.svg';

const Header = () => {
  const { t } = useTranslation();
  const { isAuthenticated, user, logout, activateVoiceAssistant } = useAppContext();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');
  
  const handleLoginClick = () => {
    setAuthModalTab('login');
    setIsAuthModalOpen(true);
  };
  
  const handleSignupClick = () => {
    setAuthModalTab('signup');
    setIsAuthModalOpen(true);
  };
  
  const handleVoiceClick = () => {
    activateVoiceAssistant();
  };
  
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="border-b bg-white sticky top-0 z-40 w-full"
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <motion.div 
              className="flex items-center gap-1"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <img src={logoSvg} alt="KoGidi Logo" className="h-8 w-auto" />
              <span className="text-xl font-bold hidden sm:inline-block text-kogidi-dark">{t('app.name')}</span>
            </motion.div>
          </Link>
          
          <nav className="hidden md:flex gap-6">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/" className="text-sm font-medium hover:text-kogidi-green transition-colors">
                {t('nav.home')}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/courses" className="text-sm font-medium hover:text-kogidi-green transition-colors">
                {t('nav.courses')}
              </Link>
            </motion.div>
            {isAuthenticated && (
              <>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Link to="/dashboard" className="text-sm font-medium hover:text-kogidi-green transition-colors">
                    {t('nav.dashboard')}
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Link to="/progress" className="text-sm font-medium hover:text-kogidi-green transition-colors">
                    {t('nav.progress')}
                  </Link>
                </motion.div>
              </>
            )}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              variant="ghost" 
              size="icon"
              className="rounded-full bg-kogidi-green text-white hover:bg-kogidi-green/90"
              onClick={handleVoiceClick}
            >
              <Mic className="h-4 w-4" />
              <span className="sr-only">Voice Assistant</span>
            </Button>
          </motion.div>
          
          <LanguageSelector />
          
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Button variant="ghost" className="rounded-full h-8 w-8 p-0">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://github.com/shadcn.png" alt={user?.name} />
                      <AvatarFallback className="bg-kogidi-teal text-white">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </motion.div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="ghost" onClick={handleLoginClick} className="text-kogidi-dark hover:text-kogidi-green">
                  {t('auth.login')}
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="brand" onClick={handleSignupClick}>
                  {t('auth.signup')}
                </Button>
              </motion.div>
            </div>
          )}
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 py-6">
                <div className="grid gap-3">
                  <Link to="/" className="text-lg font-medium">
                    {t('nav.home')}
                  </Link>
                  <Link to="/courses" className="text-lg font-medium">
                    {t('nav.courses')}
                  </Link>
                  {isAuthenticated && (
                    <>
                      <Link to="/dashboard" className="text-lg font-medium">
                        {t('nav.dashboard')}
                      </Link>
                      <Link to="/progress" className="text-lg font-medium">
                        {t('nav.progress')}
                      </Link>
                      <Link to="/settings" className="text-lg font-medium">
                        {t('nav.settings')}
                      </Link>
                    </>
                  )}
                </div>
                
                {!isAuthenticated && (
                  <div className="grid gap-2">
                    <Button variant="outline" onClick={handleLoginClick}>
                      {t('auth.login')}
                    </Button>
                    <Button variant="brand" onClick={handleSignupClick}>
                      {t('auth.signup')}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        defaultTab={authModalTab}
      />
    </motion.header>
  );
};

export default Header;
