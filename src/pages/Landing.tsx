import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
import AdirePatternSvg from '@/assets/adire-pattern.svg';
import LeafPatternSvg from '@/assets/leaf-pattern.svg';
import Student1Svg from '@/assets/student1.svg';
import Student2Svg from '@/assets/student2.svg';
import TeacherSvg from '@/assets/teacher.svg';
import ParentSvg from '@/assets/parent.svg';
import KoGidiAppInterface from '/public/logo.png';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

const scaleVariants = {
  hover: {
    scale: 1.05,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { scale: 0.95 }
};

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
      <motion.section 
        className="relative py-20 md:py-32 bg-kogidi-light overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: `url(${AdirePatternSvg})`, 
            backgroundRepeat: 'repeat',
            opacity: 0.1 
          }}
        ></div>
        <div className="container mx-auto px-4 relative">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              variants={itemVariants}
              className="mb-4 inline-block bg-kogidi-green/10 text-kogidi-green px-4 py-2 rounded-full text-sm font-medium"
            >
              {t('landing.hero.badge')}
            </motion.div>
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-6 text-kogidi-dark"
            >
              {t('landing.hero.title')}
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl mb-8 text-kogidi-dark/80"
            >
              {t('landing.hero.subtitle')}
            </motion.p>
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div variants={scaleVariants} whileHover="hover" whileTap="tap">
                <Button 
                  size="lg" 
                  variant="brand"
                  onClick={handleGetStartedClick}
                  className="group"
                >
                  {t('landing.hero.cta')}
                  <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
              <motion.div variants={scaleVariants} whileHover="hover" whileTap="tap">
                <Button variant="outline" size="lg">
                  {t('landing.hero.secondaryCta')}
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="mt-12 p-4 bg-white/80 backdrop-blur rounded-xl shadow-lg mx-auto max-w-xl"
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.img 
                src={KoGidiAppInterface}
                alt="KoGidi App Interface" 
                className="rounded-md w-full aspect-video object-contain"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* About KoGidi Section */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">
              {t('landing.about.title')}
            </h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">
              {t('landing.about.description')}
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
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
            </motion.div>
            
            <motion.div
              className="bg-kogidi-light/30 rounded-lg p-6"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)" }}
            >
              <div className="aspect-video rounded-lg overflow-hidden relative">
                <img 
                  src="/students-and-kogidi.jpeg" 
                  alt="Students using KoGidi" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="bg-kogidi-gold/90 text-kogidi-dark px-6 py-3 rounded-full font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {t('landing.about.watchVideo')}
                  </motion.div>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                  <div className="text-2xl font-bold text-kogidi-green">100k+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.students')}</div>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                  <div className="text-2xl font-bold text-kogidi-green">5k+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.teachers')}</div>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                  <div className="text-2xl font-bold text-kogidi-green">500+</div>
                  <div className="text-sm text-kogidi-dark/70">{t('landing.about.schools')}</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-20 bg-kogidi-light/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: `url(${LeafPatternSvg})`, 
            backgroundRepeat: 'repeat',
            opacity: 0.2,
            zIndex: -1 
          }}
        ></div>
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">
              {t('landing.features.title')}
            </h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">
              {t('landing.features.subtitle')}
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Feature 1: Offline */}
            <motion.div variants={itemVariants}>
              <FeatureCard
                title={t('landing.features.offline.title')}
                description={t('landing.features.offline.description')}
                icon={<img src={OfflineLearningIcon} alt="Offline Learning" className="w-12 h-12" />}
                className="bg-kogidi-light/20 border-kogidi-light"
              />
            </motion.div>

            {/* Feature 2: Voice Assistant */}
            <motion.div variants={itemVariants}>
              <FeatureCard
                title={t('landing.features.voice.title')}
                description={t('landing.features.voice.description')}
                icon={<img src={VoiceAssistantIcon} alt="Voice Assistant" className="w-12 h-12" />}
                className="bg-kogidi-light/20 border-kogidi-light"
              />
            </motion.div>

            {/* Feature 3: Progress */}
            <motion.div variants={itemVariants}>
              <FeatureCard
                title={t('landing.features.progress.title')}
                description={t('landing.features.progress.description')}
                icon={<img src={ProgressTrackingIcon} alt="Progress Tracking" className="w-12 h-12" />}
                className="bg-kogidi-light/20 border-kogidi-light"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
      
      {/* User Stories Section */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-kogidi-dark mb-4">{t('landing.stories.title')}</h2>
            <p className="text-kogidi-dark/70 max-w-2xl mx-auto">{t('landing.stories.subtitle')}</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Student 1 Story */}
            <motion.div variants={itemVariants}>
              <UserStory
                name="Adebayo Oladele"
                role={t('landing.stories.student')}
                image={<img src={Student1Svg} alt="Student" className="w-24 h-24" />}
                quote={t('landing.stories.student1Quote')}
                benefit={t('landing.stories.student1Benefit')}
              />
            </motion.div>
            
            {/* Student 2 Story */}
            <motion.div variants={itemVariants}>
              <UserStory
                name="Ngozi Okafor"
                role={t('landing.stories.student')}
                image={<img src={Student2Svg} alt="Student" className="w-24 h-24" />}
                quote={t('landing.stories.student2Quote')}
                benefit={t('landing.stories.student2Benefit')}
              />
            </motion.div>
            
            {/* Teacher Story */}
            <motion.div variants={itemVariants}>
              <UserStory
                name="Mr. Emeka Nwosu"
                role={t('landing.stories.teacher')}
                image={<img src={TeacherSvg} alt="Teacher" className="w-24 h-24" />}
                quote={t('landing.stories.teacherQuote')}
                benefit={t('landing.stories.teacherBenefit')}
              />
            </motion.div>
            
            {/* Parent Story */}
            <motion.div variants={itemVariants}>
              <UserStory
                name="Mrs. Fatima Ibrahim"
                role={t('landing.stories.parent')}
                image={<img src={ParentSvg} alt="Parent" className="w-24 h-24" />}
                quote={t('landing.stories.parentQuote')}
                benefit={t('landing.stories.parentBenefit')}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        className="py-20 bg-kogidi-dark text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              {t('landing.howItWorks.title')}
            </h2>
            <p className="max-w-2xl mx-auto text-white/70">
              {t('landing.howItWorks.subtitle')}
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 rounded-full bg-kogidi-green flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Download className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step1Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step1Text')}</p>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 rounded-full bg-kogidi-gold flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Mic className="h-8 w-8 text-kogidi-dark" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step2Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step2Text')}</p>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 rounded-full bg-kogidi-teal flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <BarChart3 className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{t('landing.howItWorks.step3Title')}</h3>
              <p className="text-white/70">{t('landing.howItWorks.step3Text')}</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <motion.section 
        className="py-16 md:py-24 bg-gradient-to-r from-kogidi-green to-kogidi-teal text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl font-bold mb-6"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {t('landing.cta.title')}
          </motion.h2>
          <motion.p 
            className="text-lg mb-8 max-w-2xl mx-auto text-white/90"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {t('landing.cta.subtitle')}
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="xl" 
              variant="accent" 
              onClick={handleGetStartedClick}
              className="font-semibold"
            >
              {t('landing.cta.buttonText')}
            </Button>
          </motion.div>
        </div>
      </motion.section>
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        defaultTab={authModalTab}
      />
    </Layout>
  );
};

export default Landing;
