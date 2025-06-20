
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RoadmapItem {
  id: number;
  title: string;
  description: string;
  improvement: string;
  status: "planned" | "in-progress" | "completed";
  priority: "high" | "medium" | "low";
  category: string;
}

const roadmapItems: RoadmapItem[] = [
  {
    id: 1,
    title: "Melhorar a Experiência de Navegação entre Setores do Armazém",
    description: "Implementar uma visualização interativa do mapeamento do armazém com suporte a drag-and-drop e zoom para facilitar o planejamento de espaços.",
    improvement: "Aumentar a usabilidade para operadores logísticos, especialmente em armazéns grandes.",
    status: "planned",
    priority: "high",
    category: "UX/UI"
  },
  {
    id: 2,
    title: "Implementar Filtros Avançados na Gestão de Produtos",
    description: "Adicionar filtros por categoria, fornecedor, status de estoque e data de movimentação.",
    improvement: "Permitir buscas mais rápidas e eficazes em grandes volumes de produtos.",
    status: "planned",
    priority: "high",
    category: "Funcionalidade"
  },
  {
    id: 3,
    title: "Adicionar Paginação e Scroll Infinito nas Listagens",
    description: "Otimizar a listagem de produtos e movimentações com paginação ou scroll infinito para evitar travamentos.",
    improvement: "Melhor desempenho e UX em bases de dados grandes.",
    status: "planned",
    priority: "high",
    category: "Performance"
  },
  {
    id: 4,
    title: "Melhoria nos Relatórios Fiscais e Exportação Personalizada",
    description: "Permitir escolha de colunas e formatos (.xlsx, .csv, .pdf) antes da exportação.",
    improvement: "Facilitar integração com ERPs e contabilidade externa.",
    status: "planned",
    priority: "medium",
    category: "Relatórios"
  },
  {
    id: 5,
    title: "Sistema de Permissões Granular por Ação",
    description: "Implementar controle de acesso por recurso/ação (ex: visualizar, editar, deletar) e não apenas por perfil.",
    improvement: "Aumentar a segurança e aderência a políticas de governança.",
    status: "planned",
    priority: "high",
    category: "Segurança"
  },
  {
    id: 6,
    title: "Dashboard com Filtros por Período e Setor",
    description: "Incluir opções para visualizar dados por setor do armazém, fornecedor e período de tempo (diário, semanal, mensal).",
    improvement: "Tomada de decisões mais segmentadas e estratégicas.",
    status: "planned",
    priority: "medium",
    category: "Analytics"
  },
  {
    id: 7,
    title: "Sistema de Notificações com Histórico",
    description: "Criar um painel com histórico de alertas e notificações anteriores, com marcação de 'lido'.",
    improvement: "Melhor controle sobre ações baseadas em alertas.",
    status: "planned",
    priority: "medium",
    category: "Notificações"
  },
  {
    id: 8,
    title: "Adicionar Testes de Integração Automatizados",
    description: "Criar testes e2e com Cypress para simular rotinas completas, como entrada e saída de produtos.",
    improvement: "Aumentar a robustez e confiabilidade do sistema.",
    status: "planned",
    priority: "low",
    category: "Qualidade"
  },
  {
    id: 9,
    title: "Implementar Logs de Auditoria Detalhados",
    description: "Registrar ações críticas no sistema (ex: alteração de estoque, permissões, dados de produtos).",
    improvement: "Melhor rastreabilidade para fins de segurança e compliance.",
    status: "planned",
    priority: "high",
    category: "Auditoria"
  },
  {
    id: 10,
    title: "Sugestão Inteligente de Reabastecimento com IA",
    description: "Implementar um sistema que analisa o histórico de vendas e sugere automaticamente pedidos a fornecedores.",
    improvement: "Reduzir rupturas de estoque e melhorar planejamento de compras.",
    status: "planned",
    priority: "medium",
    category: "IA/ML"
  }
];

const Roadmap = () => {
  const navigate = useNavigate();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "in-progress":
        return <Clock className="h-5 w-5 text-blue-500 animate-spin" />;
      case "planned":
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">Concluído</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-500">Em Progresso</Badge>;
      case "planned":
        return <Badge variant="secondary">Planejado</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">Alta</Badge>;
      case "medium":
        return <Badge className="bg-orange-500">Média</Badge>;
      case "low":
        return <Badge variant="outline">Baixa</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "UX/UI": "bg-purple-500",
      "Funcionalidade": "bg-blue-500",
      "Performance": "bg-green-500",
      "Relatórios": "bg-indigo-500",
      "Segurança": "bg-red-500",
      "Analytics": "bg-teal-500",
      "Notificações": "bg-yellow-500",
      "Qualidade": "bg-pink-500",
      "Auditoria": "bg-gray-500",
      "IA/ML": "bg-cyan-500"
    };
    return colors[category] || "bg-gray-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto p-6">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Dashboard
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-2">
            Roadmap de Melhorias
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            Plano de evolução e melhorias contínuas para o sistema de gestão de inventário
          </p>
        </div>

        <div className="grid gap-6">
          {roadmapItems.map((item) => (
            <Card key={item.id} className="bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-gray-800/80 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(item.status)}
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">
                        {item.id}. {item.title}
                      </CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {getStatusBadge(item.status)}
                        {getPriorityBadge(item.priority)}
                        <Badge className={`${getCategoryColor(item.category)} text-white`}>
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2">Descrição:</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2">Ponto de Melhoria:</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.improvement}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-blue-500/10 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-blue-300">Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total de Melhorias:</span>
                  <span className="font-semibold">{roadmapItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Alta Prioridade:</span>
                  <span className="font-semibold text-red-600">
                    {roadmapItems.filter(item => item.priority === "high").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Planejadas:</span>
                  <span className="font-semibold text-orange-600">
                    {roadmapItems.filter(item => item.status === "planned").length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-500/10 border-green-200 dark:bg-green-900/20 dark:border-green-800">
            <CardHeader>
              <CardTitle className="text-green-700 dark:text-green-300">Categorias</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                {Array.from(new Set(roadmapItems.map(item => item.category))).map(category => (
                  <div key={category} className="flex justify-between">
                    <span>{category}:</span>
                    <span className="font-semibold">
                      {roadmapItems.filter(item => item.category === category).length}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-purple-500/10 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="text-purple-700 dark:text-purple-300">Próximos Passos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <p>• Priorizar melhorias de alta prioridade</p>
                <p>• Implementar filtros avançados</p>
                <p>• Melhorar navegação do armazém</p>
                <p>• Otimizar performance das listagens</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
