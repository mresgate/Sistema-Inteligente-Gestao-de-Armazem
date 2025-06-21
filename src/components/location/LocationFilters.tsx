
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter } from 'lucide-react';
import { LocationFilters as LocationFiltersType } from './types';

interface LocationFiltersProps {
  filters: LocationFiltersType;
  zones: string[];
  statuses: string[];
  onSearchChange: (value: string) => void;
  onZoneChange: (value: string) => void;
  onStatusChange: (status: string, checked: boolean) => void;
  onClearFilters: () => void;
}

const LocationFilters: React.FC<LocationFiltersProps> = ({
  filters,
  zones,
  statuses,
  onSearchChange,
  onZoneChange,
  onStatusChange,
  onClearFilters
}) => {
  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Limpar Filtros
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Busca por nome/ID */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Buscar</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Nome ou ID..."
                value={filters.searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por zona */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Zona</label>
            <Select value={filters.selectedZone} onValueChange={onZoneChange}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma zona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as zonas</SelectItem>
                {zones.map(zone => (
                  <SelectItem key={zone} value={zone}>Zona {zone}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtro por status */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <div className="space-y-2">
              {statuses.map(status => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox
                    id={status}
                    checked={filters.selectedStatus.includes(status)}
                    onCheckedChange={(checked) => onStatusChange(status, checked as boolean)}
                  />
                  <label htmlFor={status} className="text-sm">{status}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationFilters;
