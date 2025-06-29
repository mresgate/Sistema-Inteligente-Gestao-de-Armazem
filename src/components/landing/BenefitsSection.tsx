import * as React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import BenefitsList from "./BenefitsList";
import TrustBadge from "./TrustBadge";

const BenefitsSection: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-blue-50/80 via-purple-50/60 to-green-50/80 backdrop-blur-sm relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-lg"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 border-0 text-sm px-4 py-2">
            <TrendingUp className="w-4 h-4 mr-2" />
            {t('success')}
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent">
            {t('complete_warehouse_control')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('intelligent_warehouse_management')}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left side - Benefits List */}
          <BenefitsList />
          
          {/* Right side - Company Trust Badge */}
          <TrustBadge />
        </div>
        
        {/* Additional CTA */}
        <div className="text-center mt-20">
          <div className="mb-6">
            <p className="text-lg text-gray-600 mb-4">
              {t('intelligent_warehouse_management')}
            </p>
          </div>
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            {t('get_started')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
