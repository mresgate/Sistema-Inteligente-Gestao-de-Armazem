import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PoliticaPrivacidade = () => {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('privacy_policy')}</h1>
          <p className="text-gray-600">{t('last_updated')}: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. {t('data_controller')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('data_controller_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. {t('personal_data_collected')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('personal_data_collected_desc')}
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>{t('identification_data')}</li>
              <li>{t('navigation_data')}</li>
              <li>{t('platform_usage_data')}</li>
              <li>{t('communication_data')}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. {t('processing_purposes')}</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('service_provision')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('service_provision')}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('service_improvement')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('service_improvement')}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t('legal_obligations')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {t('legal_obligations_desc')}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. {t('your_rights')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('your_rights_desc')}
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>{t('right_access')}</li>
              <li>{t('right_rectification')}</li>
              <li>{t('right_erasure')}</li>
              <li>{t('right_restriction')}</li>
              <li>{t('right_portability')}</li>
              <li>{t('right_objection')}</li>
              <li>{t('right_withdraw')}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. {t('data_retention')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('data_retention_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. {t('data_security')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('data_security_desc')}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. {t('contact_info')}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('contact_info')}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {t('complaint_right')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaPrivacidade;
