
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Advanced Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-green-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-green-400/15 via-blue-400/15 to-purple-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-gradient-to-br from-purple-300/10 to-pink-300/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-gradient-to-br from-yellow-300/15 to-orange-300/15 rounded-full blur-xl animate-pulse delay-700"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400/30 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-green-400/40 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-40 left-20 w-5 h-5 bg-purple-400/25 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-60 left-1/3 w-2 h-2 bg-pink-400/35 rounded-full animate-bounce delay-500"></div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        {/* Enhanced Badge */}
        <div className="relative inline-block mb-8">
          <Badge className="relative bg-gradient-to-r from-blue-100 via-purple-100 to-green-100 text-blue-800 border-0 px-6 py-3 text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-200/50 via-purple-200/50 to-green-200/50 rounded-full blur-lg -z-10"></div>
            <Zap className="w-4 h-4 mr-2 animate-pulse" />
            Revolucione sua gestão de armazém
          </Badge>
        </div>
        
        {/* Enhanced Title with Animation */}
        <div className="relative mb-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in">
            <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent drop-shadow-sm">
              Gestão Inteligente
            </span>
            <span className="block bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
              de Inventário
            </span>
          </h1>
          
          {/* Title background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-green-600/10 blur-3xl rounded-3xl -z-10 animate-pulse"></div>
        </div>
        
        {/* Enhanced Description */}
        <div className="relative mb-12">
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed font-medium animate-fade-in delay-300">
            Transforme sua operação de armazém com nossa plataforma completa. 
            Controle de estoque, gestão de fornecedores e relatórios em tempo real, 
            tudo em uma solução moderna e intuitiva.
          </p>
        </div>
        
        {/* Enhanced CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in delay-500">
          <div className="relative group">
            <Button 
              size="lg"
              onClick={() => navigate('/auth')}
              className="relative bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-xl px-12 py-8 h-auto font-semibold shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/50 to-green-400/50 rounded-lg blur-lg group-hover:blur-xl transition-all duration-500 -z-10"></div>
              Começar Agora
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
          
          <div className="relative group">
            <Button 
              size="lg" 
              variant="outline"
              className="relative text-xl px-12 py-8 h-auto border-2 border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-white hover:border-blue-300 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 to-green-100/30 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              Ver Demonstração
            </Button>
          </div>
        </div>
        
        {/* Enhanced Features List */}
        <div className="relative">
          <div className="flex flex-wrap justify-center gap-8 text-base text-gray-600 animate-fade-in delay-700">
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
              <div className="relative">
                <CheckCircle className="h-5 w-5 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
              </div>
              <span className="font-medium">Teste grátis por 30 dias</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
              <div className="relative">
                <CheckCircle className="h-5 w-5 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
              </div>
              <span className="font-medium">Sem compromisso</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
              <div className="relative">
                <CheckCircle className="h-5 w-5 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
              </div>
              <span className="font-medium">Suporte 24/7</span>
            </div>
          </div>
        </div>

        {/* Floating Action Element */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
