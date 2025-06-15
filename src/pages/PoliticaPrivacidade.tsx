
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PoliticaPrivacidade = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao início
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">RGPD / Política de Privacidade</h1>
          <p className="text-gray-600">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Responsável pelo tratamento</h2>
            <p className="text-gray-700 leading-relaxed">
              O responsável pelo tratamento dos seus dados pessoais é [Nome da Empresa], com sede em [Morada], 
              contactável através do email privacy@exemplo.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Dados pessoais recolhidos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Recolhemos os seguintes tipos de dados pessoais:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Dados de identificação (nome, email)</li>
              <li>Dados de navegação (endereço IP, cookies)</li>
              <li>Dados de utilização da plataforma</li>
              <li>Dados de comunicação (mensagens de contacto)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Finalidades do tratamento</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Execução do contrato</h3>
                <p className="text-gray-700">
                  Tratamos os seus dados para prestar os serviços solicitados e gerir a sua conta.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Interesses legítimos</h3>
                <p className="text-gray-700">
                  Para melhorar os nossos serviços, realizar análises de utilização e garantir a segurança da plataforma.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Cumprimento de obrigações legais</h3>
                <p className="text-gray-700">
                  Para cumprir obrigações fiscais, contabilísticas e outras obrigações legais.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Os seus direitos</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nos termos do RGPD, tem os seguintes direitos:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Direito de acesso aos seus dados pessoais</li>
              <li>Direito de retificação de dados incorretos</li>
              <li>Direito de apagamento dos dados</li>
              <li>Direito de limitação do tratamento</li>
              <li>Direito de portabilidade dos dados</li>
              <li>Direito de oposição ao tratamento</li>
              <li>Direito de retirar o consentimento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Conservação dos dados</h2>
            <p className="text-gray-700 leading-relaxed">
              Os seus dados pessoais são conservados pelo período necessário para cumprir as finalidades 
              para as quais foram recolhidos, ou conforme exigido por lei. Após este período, 
              os dados são eliminados de forma segura.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Segurança dos dados</h2>
            <p className="text-gray-700 leading-relaxed">
              Implementamos medidas técnicas e organizativas adequadas para proteger os seus dados pessoais 
              contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Contacto e reclamações</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para exercer os seus direitos ou esclarecer questões sobre esta política, 
              contacte-nos através do email: <span className="font-medium">privacy@exemplo.com</span>
            </p>
            <p className="text-gray-700">
              Tem também o direito de apresentar uma reclamação à Comissão Nacional de Proteção de Dados (CNPD).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaPrivacidade;
