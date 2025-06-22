
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Sparkles, ChevronDown, Zap, TrendingUp, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleDemo = () => {
    // Scroll para a seção de features ou navegar para uma página de demo
    const featuresSection = document.querySelector('#features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
      {/* Animated particles background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-60"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-purple-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-emerald-400 rounded-full animate-bounce opacity-70"></div>
        <div className="absolute top-60 left-1/2 w-2 h-2 bg-pink-400 rounded-full animate-ping opacity-50 delay-700"></div>
        <div className="absolute bottom-20 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-pulse opacity-60 delay-300"></div>
      </div>

      {/* Soft gradient orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Premium Badge */}
        <div className="relative inline-block mb-8">
          <Badge className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-8 py-4 text-base font-medium shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:scale-105">
            <Sparkles className="w-5 h-5 mr-3 text-blue-400" />
            🚀 Revolucione sua gestão de armazém
          </Badge>
        </div>
        
        {/* Main Title */}
        <div className="relative mb-12">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent mb-4">
              Gestão Inteligente
            </span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
              de Inventário
            </span>
          </h1>
          
          <div className="mx-auto w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-8"></div>
        </div>
        
        {/* Description */}
        <div className="relative mb-16">
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed font-light">
            Transforme sua operação de armazém com nossa plataforma de próxima geração.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-lg">
            <div className="flex items-center gap-3 text-blue-200">
              <Zap className="w-6 h-6 text-yellow-400" />
              <span>Controle de estoque em tempo real</span>
            </div>
            <div className="flex items-center gap-3 text-purple-200">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <span>Analytics avançados</span>
            </div>
            <div className="flex items-center gap-3 text-emerald-200">
              <Shield className="w-6 h-6 text-blue-400" />
              <span>Segurança empresarial</span>
            </div>
          </div>
        </div>
        
        {/* CTA Buttons - Corrigindo funcionalidade */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-lg px-16 py-8 h-auto font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 border-0 rounded-xl"
          >
            Começar Agora
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            onClick={handleDemo}
            className="text-lg px-16 py-8 h-auto border-2 border-white/20 text-blue-100 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 backdrop-blur-xl bg-white/5 rounded-xl"
          >
            Ver Demonstração
          </Button>
        </div>
        
        {/* Features Grid */}
        <div className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="group relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <CheckCircle className="h-8 w-8 text-emerald-400 mb-4 mx-auto" />
                <span className="block text-white font-semibold text-lg mb-2">✨ Teste grátis por 30 dias</span>
                <p className="text-blue-200 text-sm">Sem compromisso, cancele quando quiser</p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <CheckCircle className="h-8 w-8 text-blue-400 mb-4 mx-auto" />
                <span className="block text-white font-semibold text-lg mb-2">🎯 Setup em 5 minutos</span>
                <p className="text-blue-200 text-sm">Configuração rápida e intuitiva</p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                <CheckCircle className="h-8 w-8 text-purple-400 mb-4 mx-auto" />
                <span className="block text-white font-semibold text-lg mb-2">🚀 Suporte 24/7</span>
                <p className="text-blue-200 text-sm">Equipe especializada sempre disponível</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Corrigindo funcionalidade */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-blue-300 cursor-pointer" onClick={handleScrollDown}>
            <span className="text-sm mb-3 opacity-80">Descubra mais</span>
            <div className="p-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl">
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
