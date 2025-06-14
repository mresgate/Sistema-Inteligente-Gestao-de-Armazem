
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Sparkles, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Soft Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/80 to-purple-50/60">
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
            `,
            backgroundSize: '400px 400px'
          }}></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-60 h-60 bg-gradient-to-r from-purple-200/15 to-pink-200/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-32 w-32 h-32 bg-gradient-to-r from-emerald-200/25 to-teal-200/25 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Elegant Badge */}
        <div className="relative inline-block mb-8">
          <Badge className="bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200/50 px-6 py-3 text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300">
            <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
            🚀 Revolucione sua gestão de armazém
          </Badge>
        </div>
        
        {/* Clean Title */}
        <div className="relative mb-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 bg-clip-text text-transparent">
              Gestão Inteligente
            </span>
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              de Inventário
            </span>
          </h1>
        </div>
        
        {/* Description */}
        <div className="relative mb-12">
          <p className="text-lg md:text-xl text-slate-600 mb-6 max-w-3xl mx-auto leading-relaxed">
            Transforme sua operação de armazém com nossa plataforma completa. 
            <span className="text-blue-600 font-medium"> Controle de estoque</span>, 
            <span className="text-purple-600 font-medium"> gestão de fornecedores</span> e 
            <span className="text-emerald-600 font-medium"> relatórios em tempo real</span>, 
            tudo em uma solução moderna e intuitiva.
          </p>
        </div>
        
        {/* Clean CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            size="lg"
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-12 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Começar Agora
            <ArrowRight className="ml-3 h-5 w-5" />
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-12 py-6 h-auto border-2 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 transform hover:scale-105"
          >
            Ver Demonstração
          </Button>
        </div>
        
        {/* Clean Features List */}
        <div className="relative">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm hover:shadow-md transition-all duration-300">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              <span className="font-medium text-slate-700">✨ Teste grátis por 30 dias</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm hover:shadow-md transition-all duration-300">
              <CheckCircle className="h-5 w-5 text-blue-500" />
              <span className="font-medium text-slate-700">🎯 Sem compromisso</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm hover:shadow-md transition-all duration-300">
              <CheckCircle className="h-5 w-5 text-purple-500" />
              <span className="font-medium text-slate-700">🚀 Suporte 24/7</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-slate-500">
            <span className="text-sm mb-2 opacity-70">Deslize para baixo</span>
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
