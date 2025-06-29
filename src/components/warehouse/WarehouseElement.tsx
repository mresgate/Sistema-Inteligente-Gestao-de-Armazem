import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useDrag } from 'react-dnd';
import { WarehouseElement as WarehouseElementType } from '@/hooks/useWarehouseState';
import { Package, Archive, Truck } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";

interface WarehouseElementProps {
  element: WarehouseElementType;
  isSelected: boolean;
  onSelect: () => void;
  onMove: (id: string, x: number, y: number) => void;
  scale: number;
}

const WarehouseElement: React.FC<WarehouseElementProps> = ({
  element,
  isSelected,
  onSelect,
  onMove,
  scale
}) => {
  const { t } = useLanguage();
  const elementRef = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'warehouse-element',
    item: { id: element.id, type: element.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: (item, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      if (delta) {
        const newX = element.x + delta.x / scale;
        const newY = element.y + delta.y / scale;
        onMove(element.id, newX, newY);
      }
    },
  });

  drag(elementRef);

  // Função para obter o ícone baseado no tipo
  const getIcon = () => {
    switch (element.type) {
      case 'shelf':
        return <Archive className="w-4 h-4" />;
      case 'pallet':
        return <Package className="w-4 h-4" />;
      case 'loading-zone':
        return <Truck className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  // Função para obter a cor baseada no tipo e ocupação
  const getColor = () => {
    if (element.capacity && element.currentStock) {
      const occupancy = element.currentStock / element.capacity;
      if (occupancy > 0.8) return '#ef4444'; // Vermelho para quase cheio
      if (occupancy > 0.5) return '#f59e0b'; // Amarelo para meio cheio
      return '#10b981'; // Verde para espaço disponível
    }
    return element.color;
  };

  // Função para obter texto de ocupação
  const getOccupancyText = () => {
    if (element.capacity && element.currentStock !== undefined) {
      return `${element.currentStock}/${element.capacity}`;
    }
    return '';
  };

  // Função para obter label traduzido
  const getTranslatedLabel = () => {
    if (element.label.startsWith('Prateleira')) {
      return element.label.replace('Prateleira', t('shelf'));
    }
    if (element.label.startsWith('Pallet')) {
      return element.label.replace('Pallet', t('pallet'));
    }
    if (element.label.startsWith('Zona')) {
      return element.label.replace('Zona', t('loading_zone'));
    }
    return element.label;
  };

  return (
    <motion.div
      ref={elementRef}
      className={`absolute cursor-move select-none ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        zIndex: isSelected ? 10 : 1,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      whileHover={{ scale: 1.02 }}
      animate={{
        scale: isSelected ? 1.05 : 1,
        boxShadow: isSelected 
          ? '0 0 0 2px #3b82f6, 0 4px 12px rgba(0,0,0,0.15)' 
          : '0 2px 4px rgba(0,0,0,0.1)',
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Elemento principal */}
      <div
        className="w-full h-full rounded-lg border-2 border-white/20 flex flex-col items-center justify-center text-white font-medium shadow-lg"
        style={{
          backgroundColor: getColor(),
        }}
      >
        {/* Ícone */}
        <div className="mb-1">
          {getIcon()}
        </div>

        {/* Label */}
        <div className="text-xs text-center px-1 leading-tight">
          {getTranslatedLabel()}
        </div>

        {/* Informação de ocupação */}
        {getOccupancyText() && (
          <div className="text-xs opacity-90 mt-1">
            {getOccupancyText()}
          </div>
        )}
      </div>

      {/* Indicadores de seleção */}
      {isSelected && (
        <>
          {/* Cantos de redimensionamento */}
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-blue-500 rounded-full"></div>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-blue-500 rounded-full"></div>
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
        </>
      )}

      {/* Indicador de arrastar */}
      {isDragging && (
        <div className="absolute inset-0 border-2 border-dashed border-blue-400 rounded-lg bg-blue-100/20"></div>
      )}
    </motion.div>
  );
};

export default WarehouseElement;
