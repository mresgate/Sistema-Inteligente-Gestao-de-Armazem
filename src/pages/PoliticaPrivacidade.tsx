import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Database, Lock, UserCheck, Eye, Edit, Trash2, AlertTriangle } from 'lucide-react';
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
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Política de Privacidade</h1>
          </div>
          <p className="text-gray-600">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-blue-600" />
              1. Responsável pelo Tratamento de Dados
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Stock Savvy Shelf Flow é a entidade responsável pelo tratamento dos seus dados pessoais 
              no âmbito da utilização da nossa plataforma de gestão de armazém.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700"><strong>Nome:</strong> Stock Savvy Shelf Flow</p>
              <p className="text-gray-700"><strong>Email:</strong> privacy@stock-savvy.com</p>
              <p className="text-gray-700"><strong>Website:</strong> www.stock-savvy.com</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Dados Pessoais Recolhidos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Recolhemos e tratamos os seguintes tipos de dados pessoais para proporcionar os nossos serviços:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-medium text-gray-800 mb-2">Dados de Identificação</h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Nome completo</li>
                  <li>Endereço de email</li>
                  <li>Número de telefone</li>
                  <li>Nome da empresa</li>
                  <li>Cargo/Função</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-medium text-gray-800 mb-2">Dados de Navegação</h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Endereço IP</li>
                  <li>Tipo de navegador</li>
                  <li>Dispositivo utilizado</li>
                  <li>Páginas visitadas</li>
                  <li>Tempo de sessão</li>
                </ul>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-medium text-gray-800 mb-2">Dados de Utilização</h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Histórico de operações</li>
                  <li>Preferências do sistema</li>
                  <li>Configurações personalizadas</li>
                  <li>Logs de acesso</li>
                  <li>Estatísticas de uso</li>
                </ul>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="font-medium text-gray-800 mb-2">Dados de Comunicação</h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Mensagens de suporte</li>
                  <li>Correspondência por email</li>
                  <li>Registo de chamadas</li>
                  <li>Feedback e sugestões</li>
                  <li>Notificações enviadas</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Finalidades do Tratamento</h2>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-green-500" />
                  Prestação de Serviços
                </h3>
                <p className="text-gray-700 text-sm">
                  Utilizamos os seus dados para fornecer acesso à plataforma, gerir a sua conta, 
                  e executar as funcionalidades solicitadas de gestão de armazém.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-blue-500" />
                  Melhoria dos Serviços
                </h3>
                <p className="text-gray-700 text-sm">
                  Analisamos o comportamento de utilização para identificar oportunidades de melhoria, 
                  otimizar o desempenho e desenvolver novas funcionalidades.
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-purple-500" />
                  Cumprimento de Obrigações Legais
                </h3>
                <p className="text-gray-700 text-sm">
                  Tratamos os seus dados para cumprir obrigações legais, regulamentares e 
                  responder a solicitações de autoridades competentes.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Os Seus Direitos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nos termos do RGPD, tem os seguintes direitos relativamente aos seus dados pessoais:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Eye className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Acesso</h4>
                  <p className="text-gray-600 text-sm">Solicitar uma cópia dos seus dados pessoais.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Edit className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Retificação</h4>
                  <p className="text-gray-600 text-sm">Corrigir dados incorretos ou incompletos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Trash2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Eliminação</h4>
                  <p className="text-gray-600 text-sm">Solicitar a remoção dos seus dados pessoais.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-purple-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Limitação</h4>
                  <p className="text-gray-600 text-sm">Restringir o tratamento dos seus dados.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Database className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Portabilidade</h4>
                  <p className="text-gray-600 text-sm">Receber os seus dados num formato estruturado.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800">Direito de Oposição</h4>
                  <p className="text-gray-600 text-sm">Opor-se ao tratamento dos seus dados.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Conservação de Dados</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Os seus dados pessoais são conservados apenas pelo tempo necessário para cumprir as finalidades 
              para as quais foram recolhidos, ou enquanto existir uma obrigação legal ou contratual para o fazer.
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-800 mb-2">Períodos de Conservação</h4>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>Conta de utilizador: enquanto a conta estiver ativa</li>
                <li>Dados de transações: 7 anos (obrigação fiscal)</li>
                <li>Dados de comunicação: 2 anos após a última interação</li>
                <li>Dados de navegação: 13 meses (análise de estatísticas)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Segurança dos Dados</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Implementamos medidas técnicas e organizativas adequadas para proteger os seus dados pessoais 
              contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Medidas Técnicas</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Encriptação de dados (SSL/TLS)</li>
                  <li>Firewalls e sistemas de deteção</li>
                  <li>Controlo de acesso restrito</li>
                  <li>Backup seguro e regular</li>
                </ul>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Medidas Organizativas</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Formação em proteção de dados</li>
                  <li>Políticas de confidencialidade</li>
                  <li>Auditorias regulares</li>
                  <li>Plano de resposta a incidentes</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Transferência Internacional de Dados</h2>
            <p className="text-gray-700 leading-relaxed">
              Os seus dados podem ser transferidos para países fora do Espaço Económico Europeu no âmbito da 
              prestação dos nossos serviços, garantindo sempre um nível adequado de proteção através de 
              cláusulas contratuais padrão aprovadas pela Comissão Europeia.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Cookies e Tecnologias Similares</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Utilizamos cookies e outras tecnologias de seguimento para melhorar a sua experiência. 
              Para mais informações, consulte a nossa <Link to="/politica-cookies" className="text-blue-600 hover:underline">Política de Cookies</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contacto e Reclamações</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para exercer os seus direitos ou apresentar uma reclamação sobre o tratamento dos seus dados, 
              contacte-nos através dos seguintes meios:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:privacy@stock-savvy.com" className="text-blue-600 hover:underline">privacy@stock-savvy.com</a>
              </p>
              <p className="text-gray-700">
                <strong>Website:</strong> <a href="https://stock-savvy.com" className="text-blue-600 hover:underline">www.stock-savvy.com</a>
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed mt-4">
              Tem também o direito de apresentar uma reclamação à Comissão Nacional de Proteção de Dados 
              (CNPD) se considerar que os seus direitos foram violados.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Atualizações desta Política</h2>
            <p className="text-gray-700 leading-relaxed">
              Esta política de privacidade pode ser atualizada periodicamente para refletir alterações 
              nas nossas práticas ou por razões legais e regulamentares. A data da última atualização 
              será sempre indicada no topo desta página.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaPrivacidade;
