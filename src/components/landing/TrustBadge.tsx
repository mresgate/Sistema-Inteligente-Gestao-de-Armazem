import * as React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TrustBadge: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative flex justify-center">
      <div className="relative group">
        {/* Main card */}
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-white via-blue-50/50 to-green-50/50 backdrop-blur-sm p-12 text-center transform group-hover:scale-105 transition-all duration-700 hover:shadow-3xl">
          <CardContent className="space-y-8">
            {/* Large number display */}
            <div className="relative">
              <div className="text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-4 leading-none">
                500+
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100/50 via-purple-100/50 to-green-100/50 rounded-2xl -z-10 group-hover:scale-110 transition-transform duration-700"></div>
            </div>
            
            <div className="space-y-4">
              <p className="text-2xl text-gray-700 font-semibold">{t('suppliers')}</p>
              <p className="text-gray-600 text-lg">{t('complete_warehouse_control')}</p>
            </div>
            
            {/* Star rating */}
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 text-yellow-400 fill-current drop-shadow-sm" />
              ))}
            </div>
            
            <p className="text-sm text-gray-500 font-medium">{t('success')}</p>
            
            {/* Additional metrics */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">99.9%</div>
                <div className="text-sm text-gray-600">{t('success')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600">{t('contact_us')}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Floating decorative elements */}
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
        <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
        <div className="absolute top-1/3 -left-8 w-6 h-6 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full group-hover:scale-110 transition-transform duration-600"></div>
      </div>
    </div>
  );
};

export default TrustBadge; 