
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Box, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Users, 
  ArrowRight,
  CheckCircle,
  Star,
  Zap,
  Globe,
  TrendingUp,
  Package,
  Truck,
  Calendar,
  Search
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Package,
      title: "Gestão Completa de Produtos",
      description: "Controle total do seu inventário com categorização inteligente e alertas de estoque baixo."
    },
    {
      icon: BarChart3,
      title: "Relatórios em Tempo Real",
      description: "Dashboards interativos com métricas importantes e análises de performance."
    },
    {
      icon: Truck,
      title: "Gestão de Fornecedores",
      description: "Mantenha relacionamentos sólidos com fornecedores e otimize suas compras."
    },
    {
      icon: Search,
      title: "Scanner de Código de Barras",
      description: "Agilize processos com tecnologia de escaneamento integrada."
    },
    {
      icon: Shield,
      title: "Segurança Avançada",
      description: "Proteção de dados com autenticação multi-nível e backups automáticos."
    },
    {
      icon: Smartphone,
      title: "Acesso Mobile",
      description: "Gerencie seu armazém de qualquer lugar com interface responsiva."
    }
  ];

  const benefits = [
    {
      percentage: "45%",
      description: "Redução no tempo de gestão de inventário",
      icon: "📊"
    },
    {
      percentage: "30%",
      description: "Aumento na precisão do estoque",
      icon: "🎯"
    },
    {
      percentage: "60%",
      description: "Diminuição em perdas por vencimento",
      icon: "📉"
    },
    {
      percentage: "25%",
      description: "Otimização nos custos operacionais",
      icon: "💰"
    }
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "Distribuidora ABC",
      text: "Revolucionou nossa gestão de estoque. Conseguimos reduzir perdas em 50% no primeiro trimestre.",
      rating: 5
    },
    {
      name: "Ana Costa",
      company: "TechParts Ltda",
      text: "Interface intuitiva e relatórios precisos. Nossa equipe se adaptou rapidamente ao sistema.",
      rating: 5
    },
    {
      name: "Roberto Oliveira",
      company: "Mega Suprimentos",
      text: "O melhor investimento que fizemos. ROI positivo em apenas 3 meses de uso.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Box className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Stock Savvy
              </span>
            </div>
            <Button 
              onClick={() => navigate('/auth')}
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            >
              Entrar
            </Button>
          </div>
        </div>
      </header>

      {/* Enhanced Hero Section */}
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

      {/* Features Section - Enhanced */}
      <section className="py-24 px-6 bg-white/70 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 border-0 text-sm px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Tecnologia Avançada
            </Badge>
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent">
              Funcionalidades Poderosas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Tudo que você precisa para uma gestão eficiente do seu armazém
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
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-6 pb-8">
                    <CardDescription className="text-center text-gray-600 leading-relaxed text-lg">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                  
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-100/50 to-green-100/50 rounded-full -z-10 group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-purple-100/30 to-pink-100/30 rounded-full -z-10 group-hover:scale-125 transition-transform duration-500"></div>
                </Card>
              </div>
            ))}
          </div>
          
          {/* Additional CTA in features section */}
          <div className="text-center mt-16">
            <Button 
              size="lg"
              onClick={() => navigate('/auth')}
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Experimentar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section - Enhanced */}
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

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600">
              Histórias reais de sucesso
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Pronto para revolucionar seu armazém?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Junte-se a centenas de empresas que já transformaram sua gestão de inventário
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => navigate('/auth')}
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 h-auto font-semibold"
            >
              Começar Teste Gratuito
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6 h-auto"
            >
              Falar com Especialista
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Box className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">Stock Savvy</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Disponível globalmente
              </span>
              <span className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                100% Seguro
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                500+ Empresas
              </span>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Stock Savvy. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
