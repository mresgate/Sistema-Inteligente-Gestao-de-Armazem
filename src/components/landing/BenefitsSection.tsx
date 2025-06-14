
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { benefits } from "@/utils/landingData";

const BenefitsSection = () => {
  const navigate = useNavigate();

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
            Resultados Comprovados
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent">
            Impacto Real no Seu Negócio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empresas que usam nossa plataforma alcançam resultados excepcionais e transformam suas operações
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left side - Benefits List */}
          <div className="space-y-8">
            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-4 text-gray-800">
                Métricas que Importam
              </h3>
              <p className="text-lg text-gray-600">
                Dados reais de empresas que transformaram suas operações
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
                            {benefit.description}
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
          
          {/* Right side - Company Trust Badge */}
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
                    <p className="text-2xl text-gray-700 font-semibold">Empresas Confiantes</p>
                    <p className="text-gray-600 text-lg">Transformando operações diariamente</p>
                  </div>
                  
                  {/* Star rating */}
                  <div className="flex justify-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-8 w-8 text-yellow-400 fill-current drop-shadow-sm" />
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-500 font-medium">Avaliação média dos nossos clientes</p>
                  
                  {/* Additional metrics */}
                  <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">99.9%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">24/7</div>
                      <div className="text-sm text-gray-600">Suporte</div>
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
        </div>
        
        {/* Additional CTA */}
        <div className="text-center mt-20">
          <div className="mb-6">
            <p className="text-lg text-gray-600 mb-4">
              Junte-se às empresas que já revolucionaram sua gestão
            </p>
          </div>
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Começar Transformação
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
