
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
import { Mic } from 'lucide-react';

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
    <header className="border-b bg-white sticky top-0 z-40 w-full">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <img src="/src/assets/logo.svg" alt="KoGidi Logo" className="h-8 w-8" />
              <span className="text-xl font-bold hidden sm:inline-block">{t('app.name')}</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/courses" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.courses')}
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                  {t('nav.dashboard')}
                </Link>
                <Link to="/progress" className="text-sm font-medium hover:text-primary transition-colors">
                  {t('nav.progress')}
                </Link>
              </>
            )}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full bg-primary text-white hover:bg-primary/90"
            onClick={handleVoiceClick}
          >
            <Mic className="h-4 w-4" />
            <span className="sr-only">Voice Assistant</span>
          </Button>
          
          <LanguageSelector />
          
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full h-8 w-8 p-0">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://github.com/shadcn.png" alt={user?.name} />
                    <AvatarFallback>
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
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
              <Button variant="ghost" onClick={handleLoginClick}>
                {t('auth.login')}
              </Button>
              <Button variant="default" onClick={handleSignupClick}>
                {t('auth.signup')}
              </Button>
            </div>
          )}
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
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
                    <Button onClick={handleSignupClick}>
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
    </header>
  );
};

export default Header;
