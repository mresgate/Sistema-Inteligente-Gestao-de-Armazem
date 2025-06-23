
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const CTASection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleContactSpecialist = () => {
    // Abrir o chat do Tawk.to se estiver disponível
    if (window.Tawk_API) {
      window.Tawk_API.maximize();
    } else {
      // Fallback: abrir um modal ou redirecionar para uma página de contato
      window.open('mailto:contato@seudominio.com?subject=Falar com Especialista', '_blank');
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-green-600">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          {t('get_started')}
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          {t('discover_more')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 h-auto font-semibold"
          >
            {t('get_started')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={handleContactSpecialist}
            className="border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6 h-auto"
          >
            {t('talk_to_specialist')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
