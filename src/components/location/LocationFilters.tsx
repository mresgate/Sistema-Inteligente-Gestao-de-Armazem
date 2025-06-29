import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter } from 'lucide-react';
import { LocationFilters as LocationFiltersType } from './types';
import { useLanguage } from "@/contexts/LanguageContext";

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
  const { t } = useLanguage();
  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            {t('filters')}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            {t('clear_filters')}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Busca por nome/ID */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('search')}</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t('name_or_id')}
                value={filters.searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por zona */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('zone')}</label>
            <Select value={filters.selectedZone} onValueChange={onZoneChange}>
              <SelectTrigger>
                <SelectValue placeholder={t('select_zone')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('all_zones')}</SelectItem>
                {zones.map(zone => (
                  <SelectItem key={zone} value={zone}>{t('zone')} {zone}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtro por status */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('status')}</label>
            <div className="space-y-2">
              {statuses.map(status => {
                let statusKey = '';
                switch (status.toLowerCase()) {
                  case 'ativo': statusKey = 'active'; break;
                  case 'manutenção': statusKey = 'maintenance'; break;
                  case 'disponível': statusKey = 'available'; break;
                  case 'inativo': statusKey = 'inactive'; break;
                  default: statusKey = status.toLowerCase();
                }
                return (
                  <div key={status} className="flex items-center space-x-2">
                    <Checkbox
                      id={status}
                      checked={filters.selectedStatus.includes(status)}
                      onCheckedChange={(checked) => onStatusChange(status, checked as boolean)}
                    />
                    <label htmlFor={status} className="text-sm">{t(statusKey)}</label>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationFilters;
