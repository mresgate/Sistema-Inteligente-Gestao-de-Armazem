import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PoliticaCookies = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('back_to_start')}
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('cookies_policy')}</h1>
          <p className="text-gray-600">{t('last_updated')}: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('cookies_desc')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('cookies_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('how_we_use_cookies')}</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('essential_cookies')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('essential_cookies_desc')}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('functionality_cookies')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('functionality_cookies_desc')}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('analytics_cookies')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('analytics_cookies_desc')}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('manage_cookies')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('manage_cookies_desc')}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {t('cookies_warning')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('cookies_contact')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('cookies_contact')} <span className="font-medium">privacy@exemplo.com</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaCookies;
