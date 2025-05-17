
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronRight, Mic, Download, BarChart3 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import AuthModal from '@/components/auth/AuthModal';
import FeatureCard from '@/components/landing/FeatureCard';
import UserStory from '@/components/landing/UserStory';
import BenefitsList from '@/components/landing/BenefitsList';

// Import SVG assets
import OfflineLearningIcon from '@/assets/offline-learning.svg';
import VoiceAssistantIcon from '@/assets/voice-assistant.svg';
import ProgressTrackingIcon from '@/assets/progress-tracking.svg';

const Landing = () => {
  const { t } = useTranslation();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('signup');
  
  const handleGetStartedClick = () => {
    setAuthModalTab('signup');
    setIsAuthModalOpen(true);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-kogidi-light overflow-hidden">
        <div className="absolute inset-0 bg-adire-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-4 inline-block bg-kogidi-green/10 text-kogidi-green px-4 py-2 rounded-full text-sm font-medium">
              {t('landing.hero.badge')}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-kogidi-dark">
              {t('landing.hero.title')}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-kogidi-dark/80">
              {t('landing.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="brand"
                onClick={handleGetStartedClick}
                className="group"
              >
                {t('landing.hero.cta')}
                <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                {t('landing.hero.secondaryCta')}
              </Button>
            </div>
            
            <div className="mt-12 p-4 bg-white/80 backdrop-blur rounded-xl shadow-lg mx-auto max-w-xl">
              <img 
                src="/public/placeholder.svg" 
                alt="KoGidi App Interface" 
                className="rounded-md w-full aspect-video object-cover"
                style={{background: "#CADAD1"}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About KoGidi Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">
              {t('landing.about.title')}
            </h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">
              {t('landing.about.description')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-kogidi-dark">
                {t('landing.about.nigerianEducation')}
              </h3>
              <p className="mb-4 text-kogidi-dark/70">
                {t('landing.about.nigerianEducationText')}
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-kogidi-dark mt-8">
                {t('landing.about.simplifiedEnglish')}
              </h3>
              <p className="mb-4 text-kogidi-dark/70">
                {t('landing.about.simplifiedEnglishText')}
              </p>
              
              <BenefitsList />
            </div>
            
            <div className="bg-kogidi-light/30 rounded-lg p-6">
              <div className="aspect-video rounded-lg overflow-hidden relative">
                <img 
                  src="/public/placeholder.svg" 
                  alt="Students using KoGidi" 
                  className="w-full h-full object-cover"
                  style={{background: "#6D9F9A"}}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-kogidi-gold/90 text-kogidi-dark px-6 py-3 rounded-full font-medium">
                    {t('landing.about.watchVideo')}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-kogidi-green">100k+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.students')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-kogidi-green">5k+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.teachers')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-kogidi-green">500+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.schools')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-kogidi-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">
              {t('landing.features.title')}
            </h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">
              {t('landing.features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Offline */}
            <FeatureCard
              title={t('landing.features.offline.title')}
              description={t('landing.features.offline.description')}
              icon={<img src={OfflineLearningIcon} alt="Offline Learning" className="w-12 h-12" />}
              className="bg-kogidi-light/20 border-kogidi-light"
            />

            {/* Feature 2: Voice Assistant */}
            <FeatureCard
              title={t('landing.features.voice.title')}
              description={t('landing.features.voice.description')}
              icon={<img src={VoiceAssistantIcon} alt="Voice Assistant" className="w-12 h-12" />}
              className="bg-kogidi-light/20 border-kogidi-light"
            />

            {/* Feature 3: Progress */}
            <FeatureCard
              title={t('landing.features.progress.title')}
              description={t('landing.features.progress.description')}
              icon={<img src={ProgressTrackingIcon} alt="Progress Tracking" className="w-12 h-12" />}
              className="bg-kogidi-light/20 border-kogidi-light"
            />
          </div>
        </div>
      </section>
      
      {/* User Stories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">{t('landing.stories.title')}</h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">{t('landing.stories.subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Student 1 Story */}
            <UserStory
              name="Adebayo Oladele"
              role={t('landing.stories.student')}
              image={
                <svg className="w-24 h-24" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="100" fill="#CADAD1"/>
                  <circle cx="100" cy="80" r="40" fill="#1E4B68"/>
                  <path d="M160 180C160 147.909 133.137 122 100 122C66.8629 122 40 147.909 40 180" stroke="#1E4B68" strokeWidth="12"/>
                  <rect x="70" y="70" width="10" height="15" rx="2" fill="white"/>
                  <rect x="120" y="70" width="10" height="15" rx="2" fill="white"/>
                  <path d="M85 95C85 95 92 105 100 105C108 105 115 95 115 95" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              }
              quote={t('landing.stories.student1Quote')}
              benefit={t('landing.stories.student1Benefit')}
            />
            
            {/* Student 2 Story */}
            <UserStory
              name="Ngozi Okafor"
              role={t('landing.stories.student')}
              image={
                <svg className="w-24 h-24" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="100" fill="#CADAD1"/>
                  <circle cx="100" cy="80" r="40" fill="#6D9F9A"/>
                  <path d="M160 180C160 147.909 133.137 122 100 122C66.8629 122 40 147.909 40 180" stroke="#6D9F9A" strokeWidth="12"/>
                  <rect x="70" y="70" width="10" height="15" rx="2" fill="white"/>
                  <rect x="120" y="70" width="10" height="15" rx="2" fill="white"/>
                  <path d="M85 95C85 95 92 105 100 105C108 105 115 95 115 95" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M60 60C60 60 68 45 100 45C132 45 140 60 140 60" stroke="#6D9F9A" strokeWidth="5"/>
                </svg>
              }
              quote={t('landing.stories.student2Quote')}
              benefit={t('landing.stories.student2Benefit')}
            />
            
            {/* Teacher Story */}
            <UserStory
              name="Mr. Emeka Nwosu"
              role={t('landing.stories.teacher')}
              image={
                <svg className="w-24 h-24" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="100" fill="#CADAD1"/>
                  <circle cx="100" cy="65" r="35" fill="#1B9655"/>
                  <path d="M150 180C150 152.386 127.614 130 100 130C72.3858 130 50 152.386 50 180" stroke="#1B9655" strokeWidth="12"/>
                  <rect x="75" y="55" width="8" height="14" rx="2" fill="white"/>
                  <rect x="117" y="55" width="8" height="14" rx="2" fill="white"/>
                  <path d="M82 85C82 85 88 95 100 95C112 95 118 85 118 85" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <rect x="75" y="25" width="50" height="15" rx="2" fill="#1B9655"/>
                  <rect x="90" y="15" width="20" height="10" rx="2" fill="#1B9655"/>
                  <rect x="72" y="100" width="56" height="30" rx="4" fill="#EBA237"/>
                </svg>
              }
              quote={t('landing.stories.teacherQuote')}
              benefit={t('landing.stories.teacherBenefit')}
            />
            
            {/* Parent Story */}
            <UserStory
              name="Mrs. Fatima Ibrahim"
              role={t('landing.stories.parent')}
              image={
                <svg className="w-24 h-24" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="100" fill="#CADAD1"/>
                  <circle cx="70" cy="80" r="30" fill="#EBA237"/>
                  <circle cx="130" cy="80" r="30" fill="#1E4B68"/>
                  <path d="M40 180C40 147.909 53.8629 122 70 122C86.1371 122 100 147.909 100 180" stroke="#EBA237" strokeWidth="10"/>
                  <path d="M100 180C100 147.909 113.863 122 130 122C146.137 122 160 147.909 160 180" stroke="#1E4B68" strokeWidth="10"/>
                  <rect x="60" y="70" width="6" height="10" rx="2" fill="white"/>
                  <rect x="74" y="70" width="6" height="10" rx="2" fill="white"/>
                  <rect x="120" y="70" width="6" height="10" rx="2" fill="white"/>
                  <rect x="134" y="70" width="6" height="10" rx="2" fill="white"/>
                  <path d="M65 90C65 90 67 95 70 95C73 95 75 90 75 90" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M125 90C125 90 127 95 130 95C133 95 135 90 135 90" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              }
              quote={t('landing.stories.parentQuote')}
              benefit={t('landing.stories.parentBenefit')}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-kogidi-dark text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              {t('landing.howItWorks.title')}
            </h2>
            <p className="max-w-2xl mx-auto text-white/70">
              {t('landing.howItWorks.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-kogidi-green flex items-center justify-center mb-4">
                <Download className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step1Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step1Text')}</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-kogidi-gold flex items-center justify-center mb-4">
                <Mic className="h-8 w-8 text-kogidi-dark" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step2Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step2Text')}</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-kogidi-teal flex items-center justify-center mb-4">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step3Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step3Text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-kogidi-green to-kogidi-teal text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            {t('landing.cta.title')}
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
            {t('landing.cta.subtitle')}
          </p>
          <Button 
            size="xl" 
            variant="accent" 
            onClick={handleGetStartedClick}
            className="font-semibold"
          >
            {t('landing.cta.buttonText')}
          </Button>
        </div>
      </section>
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        defaultTab={authModalTab}
      />
    </Layout>
  );
};

export default Landing;
