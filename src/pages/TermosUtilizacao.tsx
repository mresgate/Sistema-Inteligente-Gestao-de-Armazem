import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TermosUtilizacao = () => {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('terms_of_use_title')}</h1>
          <p className="text-gray-600">{t('last_updated')}: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. {t('acceptance_terms')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('acceptance_terms_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. {t('service_description')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('service_description_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. {t('user_obligations')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('user_obligations_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. {t('intellectual_property')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('intellectual_property_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. {t('limitation_liability')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('limitation_liability_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. {t('modifications_terms')}</h2>
            <p className="text-gray-700 leading-relaxed">
              {t('modifications_terms_desc')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermosUtilizacao;
