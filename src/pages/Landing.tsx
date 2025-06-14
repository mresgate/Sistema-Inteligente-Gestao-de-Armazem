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
    "Redução de 45% no tempo de gestão de inventário",
    "Aumento de 30% na precisão do estoque",
    "Diminuição de 60% em perdas por vencimento",
    "Otimização de 25% nos custos operacionais"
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

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 border-0">
            <Zap className="w-4 h-4 mr-2" />
            Revolucione sua gestão de armazém
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-700 via-purple-600 to-green-600 bg-clip-text text-transparent leading-tight">
            Gestão Inteligente
            <br />
            de Inventário
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transforme sua operação de armazém com nossa plataforma completa. 
            Controle de estoque, gestão de fornecedores e relatórios em tempo real, 
            tudo em uma solução moderna e intuitiva.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg"
              onClick={() => navigate('/auth')}
              className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-lg px-8 py-6 h-auto"
            >
              Começar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 h-auto border-2"
            >
              Ver Demonstração
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Teste grátis por 30 dias
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Sem compromisso
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              Suporte 24/7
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

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                Resultados Comprovados
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Empresas que usam nossa plataforma alcançam resultados excepcionais
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
                    500+
                  </div>
                  <p className="text-xl text-gray-700 font-medium">Empresas Confiantes</p>
                  <div className="flex justify-center mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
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
