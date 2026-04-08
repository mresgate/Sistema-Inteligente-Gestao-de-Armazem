import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie, Shield, Settings, BarChart3, Target } from 'lucide-react';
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
          <div className="flex items-center gap-3 mb-4">
            <Cookie className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Política de Cookies</h1>
          </div>
          <p className="text-gray-600">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Cookie className="w-6 h-6 text-blue-600" />
              O que são Cookies?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cookies são pequenos ficheiros de texto que são armazenados no seu dispositivo quando visita um website. 
              Eles contêm informações que são transferidas entre o website e o seu navegador, permitindo que o site 
              se lembre das suas ações e preferências ao longo do tempo.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Os cookies são amplamente utilizados para tornar os websites mais eficientes e proporcionar uma melhor 
              experiência ao utilizador. Eles ajudam-nos a analisar o tráfego do site, personalizar conteúdo e 
              oferecer funcionalidades essenciais.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Settings className="w-6 h-6 text-blue-600" />
              Tipos de Cookies que Utilizamos
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  Cookies Essenciais
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Estes cookies são estritamente necessários para o funcionamento do nosso website. 
                  Eles permitem funcionalidades básicas como navegação, acesso a áreas seguras e gestão de sessões.
                </p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>Autenticação de utilizadores</li>
                  <li>Gestão de sessões</li>
                  <li>Proteção contra CSRF</li>
                  <li>Manutenção de preferências básicas</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-500" />
                  Cookies de Funcionalidade
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Estes cookies melhoram a experiência do utilizador ao recordar as suas preferências e escolhas.
                </p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>Idioma preferido</li>
                  <li>Tema visual (claro/escuro)</li>
                  <li>Personalização do dashboard</li>
                  <li>Configurações de notificação</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-purple-500" />
                  Cookies de Análise
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Estes cookies ajudam-nos a entender como os visitantes interagem com o nosso website, 
                  permitindo-nos melhorar o desempenho e o conteúdo.
                </p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>Análise de tráfego e páginas visitadas</li>
                  <li>Tempo de permanência no site</li>
                  <li>Taxa de rejeição</li>
                  <li>Dispositivos e navegadores utilizados</li>
                </ul>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-500" />
                  Cookies de Marketing
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Estes cookies são utilizados para apresentar publicidade relevante aos utilizadores 
                  com base nos seus interesses e comportamento de navegação.
                </p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>Segmentação de audiência</li>
                  <li>Publicidade personalizada</li>
                  <li>Medição de campanhas</li>
                  <li>Retargeting</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Como Gerir os seus Cookies</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Tem várias opções para gerir as suas preferências de cookies:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Banner de Consentimento</h4>
                  <p className="text-gray-600 text-sm">Utilize o nosso banner de cookies para aceitar ou configurar as suas preferências.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Configurações do Navegador</h4>
                  <p className="text-gray-600 text-sm">Pode configurar o seu navegador para aceitar, rejeitar ou eliminar cookies.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Botão Flutuante</h4>
                  <p className="text-gray-600 text-sm">Após dar consentimento, pode alterar as suas preferências através do botão de configuração flutuante.</p>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800 text-sm">
                <strong>Atenção:</strong> A desativação de cookies essenciais pode afetar negativamente o funcionamento do nosso website.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies de Terceiros</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              O nosso website pode utilizar serviços de terceiros que implementam os seus próprios cookies. 
              Estes cookies estão sujeitos às políticas de privacidade dos respetivos fornecedores:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Google Analytics</h4>
                <p className="text-gray-600 text-sm">Análise de tráfego e comportamento dos utilizadores</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Tawk.to</h4>
                <p className="text-gray-600 text-sm">Suporte ao cliente e chat em tempo real</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Atualizações desta Política</h2>
            <p className="text-gray-700 leading-relaxed">
              Podemos atualizar esta política de cookies periodicamente para refletir alterações nas nossas práticas 
              ou por razões operacionais, legais ou regulamentares. A data da última atualização será sempre 
              indicada no topo desta página.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contacto</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Se tiver dúvidas sobre a nossa política de cookies ou sobre o tratamento dos seus dados, 
              não hesite em contactar-nos:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:privacy@stock-savvy.com" className="text-blue-600 hover:underline">privacy@stock-savvy.com</a>
              </p>
              <p className="text-gray-700">
                <strong>Website:</strong> <a href="https://stock-savvy.com" className="text-blue-600 hover:underline">www.stock-savvy.com</a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaCookies;
