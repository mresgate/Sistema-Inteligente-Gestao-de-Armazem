import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { MapPin, Package, TrendingUp, AlertCircle } from 'lucide-react';
import { Location } from './types';
import { useLanguage } from "@/contexts/LanguageContext";

interface LocationDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  location: Location | null;
}

const LocationDetailsDialog: React.FC<LocationDetailsDialogProps> = ({
  open,
  onClose,
  location
}) => {
  const { t } = useLanguage();
  if (!location) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case t('active'): return 'bg-green-100 text-green-800';
      case t('available'): return 'bg-blue-100 text-blue-800';
      case t('maintenance'): return 'bg-yellow-100 text-yellow-800';
      case t('inactive'): return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOccupancyPercentage = () => {
    if (location.capacity === 0) return 0;
    return Math.round((location.occupied / location.capacity) * 100);
  };

  const getOccupancyColor = () => {
    const percentage = getOccupancyPercentage();
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // Função para traduzir o nome da localização
  const getTranslatedLocationName = (name: string) => {
    let translated = name;
    // Traduzir 'Setor' para o idioma
    translated = translated.replace(/^Setor /i, t('sector') + ' ');
    // Traduzir tipos
    translated = translated.replace(/Prateleira/i, t('shelf'));
    translated = translated.replace(/Pallet/i, t('pallet'));
    translated = translated.replace(/Zona de Carga/i, t('loading_zone'));
    return translated;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            {t('edit_location')}: {getTranslatedLocationName(location.name)}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações básicas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('name')}</p>
              <p className="text-lg font-semibold">{getTranslatedLocationName(location.name)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('zone')}</p>
              <p className="text-lg font-semibold">{t('zone')} {location.zone}</p>
            </div>
          </div>

          {/* Tipo e Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('type')}</p>
              <Badge variant="outline" className="mt-1">
                {t(location.type.toLowerCase().replace(/ /g, '_'))}
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t('status')}</p>
              <Badge className={`mt-1 ${getStatusColor(t(location.status.toLowerCase()))}`}>
                {t(location.status.toLowerCase())}
              </Badge>
            </div>
          </div>

          {/* Capacidade (se aplicável) */}
          {location.capacity > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  {t('occupancy')}
                </p>
                <span className="text-sm font-semibold">
                  {location.occupied}/{location.capacity} ({getOccupancyPercentage()}%)
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${getOccupancyColor()}`}
                  style={{ width: `${getOccupancyPercentage()}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-muted-foreground">{t('available')}</p>
                  <p className="text-lg font-semibold text-green-600">
                    {location.capacity - location.occupied}
                  </p>
                </div>
                
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                    <Package className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-muted-foreground">{t('occupied')}</p>
                  <p className="text-lg font-semibold text-blue-600">
                    {location.occupied}
                  </p>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-muted-foreground">{t('total')}</p>
                  <p className="text-lg font-semibold text-gray-600">
                    {location.capacity}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Informação para zonas de carga */}
          {location.type === t('loading_zone') && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>{t('loading_zone')}:</strong> {t('loading_zone_desc')}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LocationDetailsDialog;
