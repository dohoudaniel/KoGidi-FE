
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const Landing = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-primary/5 overflow-hidden">
        <div className="absolute inset-0 bg-adire-pattern opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-900">
              {t('landing.hero.title')}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-800">
              {t('landing.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/courses">
                  {t('landing.hero.cta')}
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                {t('landing.hero.secondaryCta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose KoGidi?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Offline */}
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-neutral-light/50">
              <div className="h-12 w-12 bg-accent-yellow/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBC02D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 17.01l-.85-.02c-.83-.02-1.15-.23-1.15-1.13v-1.47c0-.45-.54-.67-.85-.35l-1.29 1.29c-.2.2-.38.29-.56.29-.31 0-.58-.26-.58-.56 0-.18.09-.35.29-.56l1.29-1.29c.32-.32.1-.85-.35-.85h-1.47c-.91 0-1.12-.32-1.13-1.15l-.02-.85c-.01-.54.48-1.03 1.02-1.03h1.45c.45 0 .67-.54.35-.85l-1.29-1.29c-.2-.2-.29-.38-.29-.56 0-.31.26-.58.56-.58.18 0 .35.09.56.29l1.29 1.29c.32.32.85.1.85-.35v-1.47c0-.91.32-1.12 1.15-1.13l.85-.02c.54-.01 1.03.48 1.03 1.02v1.45c0 .45.54.67.85.35l1.29-1.29c.2-.2.38-.29.56-.29.31 0 .58.26.58.56 0 .18-.09.35-.29.56l-1.29 1.29c-.32.32-.1.85.35.85h1.47c.91 0 1.12.32 1.13 1.15l.02.85c.01.54-.48 1.03-1.02 1.03h-1.45c-.45 0-.67.54-.35.85l1.29 1.29c.2.2.29.38.29.56 0 .31-.26.58-.56.58-.18 0-.35-.09-.56-.29l-1.29-1.29c-.32-.32-.85-.1-.85.35v1.47c0 .91-.32 1.12-1.15 1.13l-.85.02c-.54.01-1.03-.48-1.03-1.02v-1.45c0-.45-.54-.67-.85-.35l-1.29 1.29c-.2.2-.38.29-.56.29-.31 0-.58-.26-.58-.56 0-.18.09-.35.29-.56l1.29-1.29c.32-.32.1-.85-.35-.85h-1.47c-.91 0-1.12-.32-1.13-1.15l-.02-.85c-.01-.54.48-1.03 1.02-1.03h1.45c.45 0 .67-.54.35-.85l-1.29-1.29c-.2-.2-.29-.38-.29-.56 0-.31.26-.58.56-.58.18 0 .35.09.56.29l1.29 1.29c.32.32.85.1.85-.35v-1.47c0-.91.32-1.12 1.15-1.13" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {t('landing.features.offline.title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.features.offline.description')}
              </p>
            </div>

            {/* Feature 2: Voice Assistant */}
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-neutral-light/50">
              <div className="h-12 w-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2E7D32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
                  <line x1="12" x2="12" y1="18" y2="22" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {t('landing.features.voice.title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.features.voice.description')}
              </p>
            </div>

            {/* Feature 3: Progress */}
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-neutral-light/50">
              <div className="h-12 w-12 bg-accent-blue/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0288D1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" x2="12" y1="20" y2="10" />
                  <line x1="18" x2="18" y1="20" y2="4" />
                  <line x1="6" x2="6" y1="20" y2="16" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {t('landing.features.progress.title')}
              </h3>
              <p className="text-gray-600">
                {t('landing.features.progress.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of Nigerian students already using KoGidi to learn anytime, anywhere, even without internet access.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/courses">
              Get Started Today
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Landing;
