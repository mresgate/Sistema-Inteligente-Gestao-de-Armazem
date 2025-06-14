
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Zap, Sparkles, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'grid-move 20s linear infinite'
          }}></div>
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-48 h-48 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 bg-gradient-to-r from-green-500/40 to-emerald-500/40 rounded-full blur-lg animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-orange-500/30 to-red-500/30 rounded-full blur-xl animate-pulse delay-700"></div>

        {/* Animated Lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/50 to-transparent animate-pulse"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-blue-500/30 to-transparent animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Futuristic Badge */}
        <div className="relative inline-block mb-12">
          <Badge className="relative bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 backdrop-blur-md text-cyan-300 border border-cyan-500/30 px-8 py-4 text-base font-medium shadow-2xl hover:shadow-cyan-500/20 transition-all duration-700 transform hover:scale-110">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-cyan-600/10 rounded-full blur-xl animate-pulse"></div>
            <Sparkles className="w-5 h-5 mr-3 animate-pulse text-cyan-400" />
            <span className="relative z-10">🚀 Revolucione sua gestão de armazém</span>
          </Badge>
        </div>
        
        {/* Main Title with Holographic Effect */}
        <div className="relative mb-12">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold mb-8 leading-tight">
            <span className="block relative">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
                Gestão Inteligente
              </span>
              {/* Holographic glow effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent blur-lg opacity-50 animate-pulse"></span>
            </span>
            <span className="block relative mt-4">
              <span className="bg-gradient-to-r from-pink-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-2xl animate-pulse delay-500">
                de Inventário
              </span>
              {/* Holographic glow effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-pink-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent blur-lg opacity-50 animate-pulse delay-500"></span>
            </span>
          </h1>
        </div>
        
        {/* Enhanced Description */}
        <div className="relative mb-16">
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed font-light">
            Transforme sua operação de armazém com nossa plataforma completa. 
            <span className="text-cyan-400 font-medium"> Controle de estoque</span>, 
            <span className="text-purple-400 font-medium"> gestão de fornecedores</span> e 
            <span className="text-pink-400 font-medium"> relatórios em tempo real</span>, 
            tudo em uma solução moderna e intuitiva.
          </p>
        </div>
        
        {/* Futuristic CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20">
          <div className="relative group">
            <Button 
              size="lg"
              onClick={() => navigate('/auth')}
              className="relative bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 text-xl px-16 py-10 h-auto font-bold shadow-2xl hover:shadow-cyan-500/50 transition-all duration-700 transform hover:scale-110 hover:-translate-y-2 border-0"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/50 via-purple-500/50 to-pink-500/50 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-700 animate-pulse"></div>
              <span className="relative z-10 flex items-center">
                Começar Agora
                <ArrowRight className="ml-4 h-7 w-7 group-hover:translate-x-2 transition-transform duration-500" />
              </span>
            </Button>
          </div>
          
          <div className="relative group">
            <Button 
              size="lg" 
              variant="outline"
              className="relative text-xl px-16 py-10 h-auto border-2 border-cyan-500/50 bg-black/20 backdrop-blur-md text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-200 transition-all duration-700 transform hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-cyan-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <span className="relative z-10">Ver Demonstração</span>
            </Button>
          </div>
        </div>
        
        {/* Enhanced Features List with Neon Effect */}
        <div className="relative">
          <div className="flex flex-wrap justify-center gap-8 text-base animate-fade-in delay-700">
            <div className="flex items-center gap-4 bg-black/30 backdrop-blur-md rounded-full px-8 py-4 shadow-xl hover:shadow-green-500/30 transition-all duration-500 transform hover:scale-110 group border border-green-500/30">
              <div className="relative">
                <CheckCircle className="h-6 w-6 text-green-400 group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute inset-0 bg-green-400/30 rounded-full blur-md group-hover:blur-lg transition-all duration-500 animate-pulse"></div>
              </div>
              <span className="font-medium text-green-300">✨ Teste grátis por 30 dias</span>
            </div>
            <div className="flex items-center gap-4 bg-black/30 backdrop-blur-md rounded-full px-8 py-4 shadow-xl hover:shadow-blue-500/30 transition-all duration-500 transform hover:scale-110 group border border-blue-500/30">
              <div className="relative">
                <CheckCircle className="h-6 w-6 text-blue-400 group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-md group-hover:blur-lg transition-all duration-500 animate-pulse"></div>
              </div>
              <span className="font-medium text-blue-300">🎯 Sem compromisso</span>
            </div>
            <div className="flex items-center gap-4 bg-black/30 backdrop-blur-md rounded-full px-8 py-4 shadow-xl hover:shadow-purple-500/30 transition-all duration-500 transform hover:scale-110 group border border-purple-500/30">
              <div className="relative">
                <CheckCircle className="h-6 w-6 text-purple-400 group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute inset-0 bg-purple-400/30 rounded-full blur-md group-hover:blur-lg transition-all duration-500 animate-pulse"></div>
              </div>
              <span className="font-medium text-purple-300">🚀 Suporte 24/7</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-cyan-400">
            <span className="text-sm mb-2 opacity-80">Deslize para baixo</span>
            <ChevronDown className="w-6 h-6 animate-pulse" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
