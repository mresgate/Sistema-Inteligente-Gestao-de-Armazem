import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Plus,
  Archive,
  Package,
  Truck,
  Move
} from 'lucide-react';
import { ViewportState, WarehouseElement } from '@/hooks/useWarehouseState';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from "@/contexts/LanguageContext";

interface WarehouseControlsProps {
  viewport: ViewportState;
  onViewportChange: (viewport: ViewportState) => void;
  onAddElement: (element: Omit<WarehouseElement, 'id'>) => void;
}

const WarehouseControls: React.FC<WarehouseControlsProps> = ({
  viewport,
  onViewportChange,
  onAddElement
}) => {
  const { t } = useLanguage();
  // Função para zoom in
  const handleZoomIn = () => {
    const newScale = Math.min(viewport.scale * 1.2, 3);
    onViewportChange({ ...viewport, scale: newScale });
  };

  // Função para zoom out
  const handleZoomOut = () => {
    const newScale = Math.max(viewport.scale / 1.2, 0.1);
    onViewportChange({ ...viewport, scale: newScale });
  };

  // Função para resetar viewport
  const handleReset = () => {
    onViewportChange({ x: 0, y: 0, scale: 1 });
  };

  // Função para centralizar viewport
  const handleCenter = () => {
    onViewportChange({ x: -500, y: -300, scale: 0.8 });
  };

  // Função para adicionar elementos
  const handleAddElement = (type: 'shelf' | 'pallet' | 'loading-zone') => {
    const baseElement = {
      x: Math.max(0, -viewport.x / viewport.scale + 100),
      y: Math.max(0, -viewport.y / viewport.scale + 100),
      rotation: 0,
    };

    switch (type) {
      case 'shelf':
        onAddElement({
          ...baseElement,
          type: 'shelf',
          width: 120,
          height: 40,
          color: '#3b82f6',
          label: `Prateleira ${Date.now().toString().slice(-4)}`,
          capacity: 100,
          currentStock: 0
        });
        break;
      case 'pallet':
        onAddElement({
          ...baseElement,
          type: 'pallet',
          width: 80,
          height: 80,
          color: '#10b981',
          label: `Pallet ${Date.now().toString().slice(-4)}`,
          capacity: 50,
          currentStock: 0
        });
        break;
      case 'loading-zone':
        onAddElement({
          ...baseElement,
          type: 'loading-zone',
          width: 150,
          height: 100,
          color: '#f59e0b',
          label: `Zona ${Date.now().toString().slice(-4)}`
        });
        break;
    }
  };

  return (
    <>
      {/* Controles de zoom (direita) */}
      <Card className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
        <div className="flex flex-col gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleZoomIn}
            className="h-8 w-8"
            title={t('zoom_in')}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleZoomOut}
            className="h-8 w-8"
            title={t('zoom_out')}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          
          <Separator className="my-1" />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCenter}
            className="h-8 w-8"
            title={t('center')}
          >
            <Move className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleReset}
            className="h-8 w-8"
            title={t('reset_view')}
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Controles de adição de elementos (inferior) */}
      <Card className="absolute bottom-4 left-1/2 transform -translate-x-1/2 p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">
            {t('add')}:
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleAddElement('shelf')}
            className="flex items-center gap-2"
          >
            <Archive className="h-4 w-4" />
            {t('shelf')}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleAddElement('pallet')}
            className="flex items-center gap-2"
          >
            <Package className="h-4 w-4" />
            {t('pallet')}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleAddElement('loading-zone')}
            className="flex items-center gap-2"
          >
            <Truck className="h-4 w-4" />
            {t('loading_zone')}
          </Button>
        </div>
      </Card>

      {/* Legenda de cores (inferior direita) */}
      <Card className="absolute bottom-4 right-4 p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
        <div className="text-xs text-gray-600 dark:text-gray-400">
          <div className="font-medium mb-2">{t('occupancy')}:</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>{t('available')} (&lt;50%)</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>{t('medium_occupancy')} (50-80%)</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>{t('high_occupancy')} (&gt;80%)</span>
          </div>
        </div>
      </Card>
    </>
  );
};

export default WarehouseControls;
