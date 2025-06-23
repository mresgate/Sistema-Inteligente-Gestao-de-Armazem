
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { features } from "@/utils/landingData";

const FeaturesSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section id="features" className="py-24 px-6 bg-white/70 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 border-0 text-sm px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            {t('advanced_filters')}
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent">
            {t('intelligent_warehouse_management')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('complete_warehouse_control')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm h-full transform hover:-translate-y-2 hover:scale-105">
                <CardHeader className="text-center pb-6 pt-8">
                  <div className="relative mx-auto mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-6">
                      <feature.icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -inset-2 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-green-400/20 rounded-3xl -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  <CardTitle className="text-2xl mb-3 text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                    {t(feature.titleKey)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-8">
                  <CardDescription className="text-center text-gray-600 leading-relaxed text-lg">
                    {t(feature.descriptionKey)}
                  </CardDescription>
                </CardContent>
                
                <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-100/50 to-green-100/50 rounded-full -z-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-purple-100/30 to-pink-100/30 rounded-full -z-10 group-hover:scale-125 transition-transform duration-500"></div>
              </Card>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {t('get_started')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
