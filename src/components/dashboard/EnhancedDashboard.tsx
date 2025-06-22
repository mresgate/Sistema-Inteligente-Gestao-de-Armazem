
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, TrendingUp, Package, Users, AlertTriangle } from "lucide-react";
import { format, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface DashboardFilters {
  period: 'daily' | 'weekly' | 'monthly' | 'custom';
  sector: string;
  supplier: string;
  category: string;
  dateFrom?: Date;
  dateTo?: Date;
}

const EnhancedDashboard = () => {
  const [filters, setFilters] = useState<DashboardFilters>({
    period: 'weekly',
    sector: 'all',
    supplier: 'all',
    category: 'all'
  });

  // Dados simulados - em produção viriam da API
  const sectors = ['Setor A', 'Setor B', 'Setor C', 'Setor D'];
  const suppliers = ['Ferragens Silva', 'ToolMax Ferramentas', 'Materiais Tech'];
  const categories = ['Ferragens', 'Ferramentas', 'Materiais', 'Eletrônicos'];

  // Dados de exemplo para os gráficos
  const movementData = [
    { name: 'Seg', entrada: 120, saida: 80 },
    { name: 'Ter', entrada: 98, saida: 67 },
    { name: 'Qua', entrada: 156, saida: 123 },
    { name: 'Qui', entrada: 87, saida: 45 },
    { name: 'Sex', entrada: 134, saida: 98 },
    { name: 'Sab', entrada: 67, saida: 34 },
    { name: 'Dom', entrada: 23, saida: 12 }
  ];

  const sectorData = [
    { name: 'Setor A', value: 400, color: '#8884d8' },
    { name: 'Setor B', value: 300, color: '#82ca9d' },
    { name: 'Setor C', value: 300, color: '#ffc658' },
    { name: 'Setor D', value: 200, color: '#ff7c7c' }
  ];

  const supplierPerformanceData = [
    { name: 'Ferragens Silva', pedidos: 45, entregas: 43, prazo: 95 },
    { name: 'ToolMax', pedidos: 28, entregas: 26, prazo: 93 },
    { name: 'Materiais Tech', pedidos: 32, entregas: 30, prazo: 94 }
  ];

  const updateFilter = (key: keyof DashboardFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getPeriodDates = () => {
    const now = new Date();
    switch (filters.period) {
      case 'daily':
        return { from: startOfDay(now), to: endOfDay(now) };
      case 'weekly':
        return { from: startOfWeek(now), to: endOfWeek(now) };
      case 'monthly':
        return { from: startOfMonth(now), to: endOfMonth(now) };
      default:
        return { from: filters.dateFrom, to: filters.dateTo };
    }
  };

  const getFilteredStats = () => {
    // Aqui você aplicaria os filtros aos dados reais
    // Por enquanto, retornamos dados simulados
    return {
      totalMovements: 847,
      stockValue: 'R$ 125.430,00',
      lowStockItems: 23,
      activeSuppliers: 15,
      sectorWithMostMovement: 'Setor A',
      topSupplier: 'Ferragens Silva'
    };
  };

  const stats = getFilteredStats();

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <CardTitle className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Filtros do Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Período */}
            <Select value={filters.period} onValueChange={(value: any) => updateFilter('period', value)}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Diário</SelectItem>
                <SelectItem value="weekly">Semanal</SelectItem>
                <SelectItem value="monthly">Mensal</SelectItem>
                <SelectItem value="custom">Personalizado</SelectItem>
              </SelectContent>
            </Select>

            {/* Setor */}
            <Select value={filters.sector} onValueChange={(value) => updateFilter('sector', value)}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder="Setor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Setores</SelectItem>
                {sectors.map(sector => (
                  <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Fornecedor */}
            <Select value={filters.supplier} onValueChange={(value) => updateFilter('supplier', value)}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder="Fornecedor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Fornecedores</SelectItem>
                {suppliers.map(supplier => (
                  <SelectItem key={supplier} value={supplier}>{supplier}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Categoria */}
            <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Categorias</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Data personalizada */}
            {filters.period === 'custom' && (
              <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="bg-background border border-border">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.dateFrom ? format(filters.dateFrom, "dd/MM", { locale: ptBR }) : "De"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.dateFrom}
                      onSelect={(date) => updateFilter('dateFrom', date)}
                      locale={ptBR}
                    />
                  </PopoverContent>
                </Popover>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="bg-background border border-border">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.dateTo ? format(filters.dateTo, "dd/MM", { locale: ptBR }) : "Até"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.dateTo}
                      onSelect={(date) => updateFilter('dateTo', date)}
                      locale={ptBR}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Movimentações</p>
                <p className="text-3xl font-bold">{stats.totalMovements}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Valor em Estoque</p>
                <p className="text-3xl font-bold">{stats.stockValue}</p>
              </div>
              <Package className="h-8 w-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100">Estoque Baixo</p>
                <p className="text-3xl font-bold">{stats.lowStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Fornecedores Ativos</p>
                <p className="text-3xl font-bold">{stats.activeSuppliers}</p>
              </div>
              <Users className="h-8 w-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Movimentações */}
        <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Movimentações por Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={movementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="entrada" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="saida" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Distribuição por Setor */}
        <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Distribuição por Setor</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance dos Fornecedores */}
        <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance dos Fornecedores</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={supplierPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="pedidos" fill="#8884d8" name="Pedidos" />
                <Bar dataKey="entregas" fill="#82ca9d" name="Entregas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EnhancedDashboard;
