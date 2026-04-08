import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Shield, AlertTriangle, Copyright, Users, Zap } from 'lucide-react';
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
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Termos de Utilização</h1>
          </div>
          <p className="text-gray-600">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              1. Aceitação dos Termos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ao aceder e utilizar a plataforma Stock Savvy Shelf Flow, concorda com estes Termos de Utilização. 
              Se não concordar com estes termos, não deve utilizar a nossa plataforma.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Estes termos aplicam-se a todos os utilizadores da plataforma, incluindo mas não limitado a, 
              utilizadores gratuitos, clientes pagos, visitantes e contribuidores de conteúdo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6 text-blue-600" />
              2. Descrição do Serviço
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Stock Savvy Shelf Flow é uma plataforma inteligente de gestão de armazém que oferece:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Funcionalidades Principais</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Gestão de inventário em tempo real</li>
                  <li>Controlo de stock e armazenamento</li>
                  <li>Otimização de espaço de armazém</li>
                  <li>Rastreamento de produtos</li>
                  <li>Relatórios e analytics</li>
                </ul>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">Serviços Adicionais</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Integração com sistemas ERP</li>
                  <li>API para desenvolvedores</li>
                  <li>Suporte técnico prioritário</li>
                  <li>Formação e consultoria</li>
                  <li>Personalização de funcionalidades</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              3. Obrigações do Utilizador
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ao utilizar a nossa plataforma, compromete-se a:
            </p>
            <div className="space-y-3">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-800 mb-1">Uso Adequado</h4>
                <p className="text-gray-600 text-sm">Utilizar a plataforma apenas para fins legais e de acordo com estes termos.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-800 mb-1">Veracidade das Informações</h4>
                <p className="text-gray-600 text-sm">Fornecer informações verdadeiras, exatas e completas durante o registo.</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-800 mb-1">Segurança da Conta</h4>
                <p className="text-gray-600 text-sm">Manter a confidencialidade das suas credenciais de acesso.</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-medium text-gray-800 mb-1">Conformidade Legal</h4>
                <p className="text-gray-600 text-sm">Cumprir todas as leis e regulamentos aplicáveis.</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">
                <strong>Proibido:</strong> É estritamente proibido utilizar a plataforma para atividades fraudulentas, 
                distribuição de malware, spam, ou qualquer outra atividade que possa prejudicar o sistema ou outros utilizadores.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Copyright className="w-6 h-6 text-blue-600" />
              4. Propriedade Intelectual
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Stock Savvy Shelf Flow e/ou os seus licenciadores detêm todos os direitos de propriedade 
              intelectual sobre a plataforma, incluindo mas não limitado a:
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="text-gray-700 space-y-2">
                <li>Software e código fonte</li>
                <li>Design de interface e experiência do utilizador</li>
                <li>Conteúdo textual, gráfico e multimédia</li>
                <li>Base de dados e informações compiladas</li>
                <li>Logótipos, marcas e outros elementos de identidade visual</li>
              </ul>
            </div>
            <p className="text-gray-700 leading-relaxed mt-4">
              Não lhe é concedida qualquer licença ou direito sobre a propriedade intelectual da plataforma, 
              exceto o uso limitado e não exclusivo para aceder e utilizar os serviços de acordo com estes termos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
              5. Limitação de Responsabilidade
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A plataforma é fornecida "como está" e "como disponível", sem garantias de qualquer tipo. 
              Na máxima extensão permitida pela lei, não nos responsabilizamos por:
            </p>
            <div className="space-y-2">
              <div className="border rounded-lg p-3">
                <h4 className="font-medium text-gray-800 mb-1">Danos Indiretos</h4>
                <p className="text-gray-600 text-sm">Perdas de lucros, receitas, dados ou outras perdas consequenciais.</p>
              </div>
              <div className="border rounded-lg p-3">
                <h4 className="font-medium text-gray-800 mb-1">Interrupções do Serviço</h4>
                <p className="text-gray-600 text-sm">Indisponibilidade temporária ou permanente da plataforma.</p>
              </div>
              <div className="border rounded-lg p-3">
                <h4 className="font-medium text-gray-800 mb-1">Perda de Dados</h4>
                <p className="text-gray-600 text-sm">Corrupção, perda ou eliminação de dados do utilizador.</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mt-4">
              A nossa responsabilidade total, em qualquer circunstância, não excederá o valor pago 
              pelos serviços nos últimos 12 meses.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Confidencialidade</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ambas as partes comprometem-se a manter confidenciais todas as informações partilhadas 
              no âmbito da utilização da plataforma, incluindo dados comerciais, técnicos e operacionais.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Esta obrigação de confidencialidade permanece em vigor mesmo após a terminação da relação contratual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Pagamentos e Faturação</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para os serviços pagos, aplicam-se as seguintes condições:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700"><strong>Formas de Pagamento:</strong> Cartão de crédito, débito direto, transferência bancária</p>
              <p className="text-gray-700"><strong>Faturação:</strong> Mensal, trimestral ou anual, conforme o plano selecionado</p>
              <p className="text-gray-700"><strong>Reembolsos:</strong> Disponíveis nos primeiros 30 dias, sujeitos a condições específicas</p>
              <p className="text-gray-700"><strong>Cancelamento:</strong> Pode ser efetuado a qualquer momento, sem penalizações</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Rescisão</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Podemos rescindir ou suspender o seu acesso à plataforma nas seguintes circunstâncias:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Violação destes Termos de Utilização</li>
              <li>Uso indevido ou fraudulento da plataforma</li>
              <li>Descumprimento de obrigações legais</li>
              <li>Por motivos técnicos ou de segurança</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              O utilizador pode também rescindir o contrato a qualquer momento, mediante notificação prévia de 30 dias.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Modificações dos Termos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. 
              As alterações entrarão em vigor 30 dias após a notificação aos utilizadores.
            </p>
            <p className="text-gray-700 leading-relaxed">
              A utilização continuada da plataforma após as alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Lei Aplicável e Jurisdição</h2>
            <p className="text-gray-700 leading-relaxed">
              Estes termos regem-se pela lei portuguesa. Quaisquer litígios serão resolvidos 
              pelos tribunais competentes de Portugal, com renúncia expressa a qualquer outra jurisdição.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contacto</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para quaisquer questões sobre estes Termos de Utilização, contacte-nos:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:legal@stock-savvy.com" className="text-blue-600 hover:underline">legal@stock-savvy.com</a>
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

export default TermosUtilizacao;
