
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Filter, X } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface FilterState {
  category: string;
  supplier: string;
  stockStatus: string;
  movementDateFrom: Date | undefined;
  movementDateTo: Date | undefined;
  priceMin: string;
  priceMax: string;
}

interface ProductFiltersProps {
  categories: string[];
  suppliers: string[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

const ProductFilters = ({
  categories,
  suppliers,
  filters,
  onFiltersChange,
  onClearFilters
}: ProductFiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category && filters.category !== "all") count++;
    if (filters.supplier && filters.supplier !== "all") count++;
    if (filters.stockStatus && filters.stockStatus !== "all") count++;
    if (filters.movementDateFrom) count++;
    if (filters.movementDateTo) count++;
    if (filters.priceMin) count++;
    if (filters.priceMax) count++;
    return count;
  };

  return (
    <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Filtros Avançados
            </CardTitle>
            {getActiveFiltersCount() > 0 && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {getActiveFiltersCount()} filtros ativos
              </Badge>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="border-blue-400 text-blue-700 dark:text-blue-300"
            >
              <Filter className="mr-2 h-4 w-4" />
              {isExpanded ? "Recolher" : "Expandir"}
            </Button>
            {getActiveFiltersCount() > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={onClearFilters}
                className="border-red-400 text-red-700 dark:text-red-300"
              >
                <X className="mr-2 h-4 w-4" />
                Limpar
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Categoria */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Categoria</Label>
              <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
                <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                  <SelectValue placeholder="Todas as categorias" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-900">
                  <SelectItem value="all">Todas as categorias</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Fornecedor */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Fornecedor</Label>
              <Select value={filters.supplier} onValueChange={(value) => updateFilter('supplier', value)}>
                <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                  <SelectValue placeholder="Todos os fornecedores" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-900">
                  <SelectItem value="all">Todos os fornecedores</SelectItem>
                  {suppliers.map(supplier => (
                    <SelectItem key={supplier} value={supplier}>{supplier}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status do Estoque */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Status do Estoque</Label>
              <Select value={filters.stockStatus} onValueChange={(value) => updateFilter('stockStatus', value)}>
                <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                  <SelectValue placeholder="Todos os status" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-900">
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="low">Estoque Baixo</SelectItem>
                  <SelectItem value="ok">Estoque OK</SelectItem>
                  <SelectItem value="zero">Sem Estoque</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Preço Mínimo */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Preço Mínimo</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={filters.priceMin}
                onChange={(e) => updateFilter('priceMin', e.target.value)}
                placeholder="R$ 0,00"
                className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
              />
            </div>

            {/* Preço Máximo */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Preço Máximo</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={filters.priceMax}
                onChange={(e) => updateFilter('priceMax', e.target.value)}
                placeholder="R$ 999,99"
                className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
              />
            </div>

            {/* Data de Movimentação De */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Movimentação De</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.movementDateFrom ? format(filters.movementDateFrom, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white dark:bg-gray-900">
                  <Calendar
                    mode="single"
                    selected={filters.movementDateFrom}
                    onSelect={(date) => updateFilter('movementDateFrom', date)}
                    locale={ptBR}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Data de Movimentação Até */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Movimentação Até</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.movementDateTo ? format(filters.movementDateTo, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white dark:bg-gray-900">
                  <Calendar
                    mode="single"
                    selected={filters.movementDateTo}
                    onSelect={(date) => updateFilter('movementDateTo', date)}
                    locale={ptBR}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default ProductFilters;
