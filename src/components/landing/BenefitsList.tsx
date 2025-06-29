import * as React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { benefits } from "@/utils/landingData";

const BenefitsList: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <div className="mb-12">
        <h3 className="text-3xl font-bold mb-4 text-gray-800">
          {t('warehouse_management')}
        </h3>
        <p className="text-lg text-gray-600">
          {t('complete_warehouse_control')}
        </p>
      </div>
      
      <div className="grid gap-6">
        {benefits.map((benefit, index) => (
          <div key={index} className="group relative">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 bg-white/90 backdrop-blur-sm transform hover:-translate-y-1 hover:scale-[1.02] overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-6">
                      <span className="text-2xl">{benefit.icon}</span>
                    </div>
                    <div className="absolute -inset-1 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-green-400/20 rounded-3xl -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                        {benefit.percentage}
                      </span>
                      <TrendingUp className="h-5 w-5 text-green-500" />
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed">
                      {t(benefit.descriptionKey)}
                    </p>
                  </div>
                </div>
                
                {/* Decorative gradient line */}
                <div className="mt-4 h-1 w-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20 rounded-full group-hover:from-blue-500/40 group-hover:via-purple-500/40 group-hover:to-green-500/40 transition-all duration-500"></div>
              </CardContent>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitsList; 