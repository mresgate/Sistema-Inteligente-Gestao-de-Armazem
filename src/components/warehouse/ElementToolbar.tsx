
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { X, RotateCw, Palette } from 'lucide-react';
import { WarehouseElement } from '@/hooks/useWarehouseState';

interface ElementToolbarProps {
  element: WarehouseElement;
  onUpdate: (id: string, updates: Partial<WarehouseElement>) => void;
  onDelete: (id: string) => void;
  onDeselect: () => void;
}

const PRESET_COLORS = [
  '#3b82f6', // Blue
  '#10b981', // Green
  '#f59e0b', // Yellow
  '#ef4444', // Red
  '#8b5cf6', // Purple
  '#06b6d4', // Cyan
  '#84cc16', // Lime
  '#f97316', // Orange
];

const ElementToolbar: React.FC<ElementToolbarProps> = ({
  element,
  onUpdate,
  onDelete,
  onDeselect
}) => {
  const [localLabel, setLocalLabel] = useState(element.label);
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Atualizar label quando o usuário parar de digitar
  const handleLabelChange = (value: string) => {
    setLocalLabel(value);
    const timeoutId = setTimeout(() => {
      onUpdate(element.id, { label: value });
    }, 500);

    return () => clearTimeout(timeoutId);
  };

  // Atualizar capacidade
  const handleCapacityChange = (value: string) => {
    const capacity = parseInt(value) || 0;
    onUpdate(element.id, { capacity });
  };

  // Atualizar estoque atual
  const handleCurrentStockChange = (value: string) => {
    const currentStock = parseInt(value) || 0;
    const maxStock = element.capacity || currentStock;
    onUpdate(element.id, { 
      currentStock: Math.min(currentStock, maxStock) 
    });
  };

  // Rotacionar elemento
  const handleRotate = () => {
    const newRotation = (element.rotation + 90) % 360;
    onUpdate(element.id, { rotation: newRotation });
  };

  // Atualizar cor
  const handleColorChange = (color: string) => {
    onUpdate(element.id, { color });
    setShowColorPicker(false);
  };

  // Atualizar dimensões
  const handleSizeChange = (dimension: 'width' | 'height', value: number[]) => {
    onUpdate(element.id, { [dimension]: value[0] });
  };

  return (
    <Card className="absolute top-4 left-1/2 transform -translate-x-1/2 p-4 bg-white dark:bg-gray-800 shadow-lg min-w-96 max-w-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          Editar {element.type === 'shelf' ? 'Prateleira' : 
                  element.type === 'pallet' ? 'Pallet' : 'Zona de Carga'}
        </h3>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRotate}
            className="h-8 w-8"
            title="Rotacionar 90°"
          >
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDeselect}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Label */}
        <div>
          <Label htmlFor="label">Nome</Label>
          <Input
            id="label"
            value={localLabel}
            onChange={(e) => {
              setLocalLabel(e.target.value);
              handleLabelChange(e.target.value);
            }}
            className="mt-1"
          />
        </div>

        {/* Posição */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label>X: {Math.round(element.x)}</Label>
          </div>
          <div>
            <Label>Y: {Math.round(element.y)}</Label>
          </div>
        </div>

        {/* Dimensões */}
        <div className="space-y-2">
          <Label>Largura: {element.width}px</Label>
          <Slider
            value={[element.width]}
            onValueChange={(value) => handleSizeChange('width', value)}
            min={40}
            max={300}
            step={20}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label>Altura: {element.height}px</Label>
          <Slider
            value={[element.height]}
            onValueChange={(value) => handleSizeChange('height', value)}
            min={40}
            max={200}
            step={20}
            className="w-full"
          />
        </div>

        {/* Capacidade e Estoque (apenas para shelf e pallet) */}
        {(element.type === 'shelf' || element.type === 'pallet') && (
          <>
            <Separator />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="capacity">Capacidade</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={element.capacity || 0}
                  onChange={(e) => handleCapacityChange(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="currentStock">Estoque Atual</Label>
                <Input
                  id="currentStock"
                  type="number"
                  value={element.currentStock || 0}
                  onChange={(e) => handleCurrentStockChange(e.target.value)}
                  max={element.capacity || undefined}
                  className="mt-1"
                />
              </div>
            </div>
          </>
        )}

        {/* Cor */}
        <div>
          <Label>Cor</Label>
          <div className="flex items-center gap-2 mt-1">
            <div
              className="w-8 h-8 rounded border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: element.color }}
              onClick={() => setShowColorPicker(!showColorPicker)}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="flex items-center gap-2"
            >
              <Palette className="h-4 w-4" />
              Alterar Cor
            </Button>
          </div>
          
          {showColorPicker && (
            <div className="grid grid-cols-4 gap-2 mt-2 p-2 border rounded">
              {PRESET_COLORS.map((color) => (
                <div
                  key={color}
                  className="w-8 h-8 rounded cursor-pointer border-2 border-gray-300 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorChange(color)}
                />
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* Ações */}
        <div className="flex justify-between">
          <Button
            variant="destructive"
            onClick={() => {
              onDelete(element.id);
              onDeselect();
            }}
          >
            Deletar
          </Button>
          <Button variant="outline" onClick={onDeselect}>
            Fechar
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ElementToolbar;
