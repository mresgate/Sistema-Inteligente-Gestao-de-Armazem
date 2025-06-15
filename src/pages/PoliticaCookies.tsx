
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PoliticaCookies = () => {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Política de Cookies</h1>
          <p className="text-gray-600">Última atualização: {new Date().toLocaleDateString('pt-PT')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">O que são cookies?</h2>
            <p className="text-gray-700 leading-relaxed">
              Os cookies são pequenos ficheiros de texto que são armazenados no seu dispositivo quando visita um website. 
              Estes ficheiros permitem que o website se lembre das suas preferências e melhore a sua experiência de navegação.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Como utilizamos os cookies</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Cookies essenciais</h3>
                <p className="text-gray-700">
                  Estes cookies são necessários para o funcionamento básico do website e não podem ser desativados. 
                  Incluem cookies de sessão e de segurança.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Cookies de funcionalidade</h3>
                <p className="text-gray-700">
                  Permitem que o website se lembre das suas escolhas e preferências para melhorar a sua experiência.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Cookies de análise</h3>
                <p className="text-gray-700">
                  Ajudam-nos a compreender como os visitantes interagem com o website, fornecendo informações 
                  sobre as páginas visitadas e o tempo gasto no site.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Gestão de cookies</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Pode gerir ou eliminar cookies conforme desejar. Para mais detalhes, consulte aboutcookies.org. 
              Pode eliminar todos os cookies que já estão no seu computador e configurar a maioria dos navegadores 
              para impedir que sejam colocados.
            </p>
            <p className="text-gray-700">
              No entanto, se o fizer, poderá ter que ajustar manualmente algumas preferências sempre que visitar 
              um site e alguns serviços e funcionalidades poderão não funcionar.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contacto</h2>
            <p className="text-gray-700">
              Se tiver questões sobre esta Política de Cookies, pode contactar-nos através do email: 
              <span className="font-medium"> privacy@exemplo.com</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaCookies;
