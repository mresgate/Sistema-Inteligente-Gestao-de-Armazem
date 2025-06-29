import React, { useRef, useCallback, useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useWarehouseState } from '@/hooks/useWarehouseState';
import WarehouseElement from './WarehouseElement';
import WarehouseControls from './WarehouseControls';
import ElementToolbar from './ElementToolbar';
import { Card } from '@/components/ui/card';
import { useLanguage } from "@/contexts/LanguageContext";

const GRID_SIZE = 20;
const MIN_SCALE = 0.1;
const MAX_SCALE = 3;

const WarehouseCanvas: React.FC = () => {
  const {
    elements,
    viewport,
    selectedElement,
    setSelectedElement,
    moveElement,
    addElement,
    removeElement,
    updateElement,
    saveViewport
  } = useWarehouseState();

  const { t } = useLanguage();

  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Função para desenhar o grid
  const renderGrid = () => {
    const gridLines = [];
    const canvasWidth = 2000;
    const canvasHeight = 1500;

    // Linhas verticais
    for (let x = 0; x <= canvasWidth; x += GRID_SIZE) {
      gridLines.push(
        <line
          key={`v-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={canvasHeight}
          stroke="#e5e7eb"
          strokeWidth={0.5}
          opacity={0.5}
        />
      );
    }

    // Linhas horizontais
    for (let y = 0; y <= canvasHeight; y += GRID_SIZE) {
      gridLines.push(
        <line
          key={`h-${y}`}
          x1={0}
          y1={y}
          x2={canvasWidth}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth={0.5}
          opacity={0.5}
        />
      );
    }

    return gridLines;
  };

  // Snap para o grid
  const snapToGrid = (value: number) => {
    return Math.round(value / GRID_SIZE) * GRID_SIZE;
  };

  // Manipular zoom com scroll
  const handleWheel = useCallback((event: React.WheelEvent) => {
    event.preventDefault();
    
    const delta = event.deltaY > 0 ? -0.1 : 0.1;
    const newScale = Math.min(Math.max(viewport.scale + delta, MIN_SCALE), MAX_SCALE);
    
    if (newScale !== viewport.scale) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        
        // Ajustar posição para manter o ponto do mouse fixo durante o zoom
        const newX = viewport.x - (mouseX / viewport.scale - mouseX / newScale);
        const newY = viewport.y - (mouseY / viewport.scale - mouseY / newScale);
        
        saveViewport({ x: newX, y: newY, scale: newScale });
      }
    }
  }, [viewport, saveViewport]);

  // Manipular panorâmica
  const handlePanStart = () => {
    setIsDraggingCanvas(true);
  };

  const handlePan = useCallback((_: any, info: PanInfo) => {
    if (isDraggingCanvas) {
      const newX = viewport.x + info.delta.x;
      const newY = viewport.y + info.delta.y;
      saveViewport({ ...viewport, x: newX, y: newY });
    }
  }, [isDraggingCanvas, viewport, saveViewport]);

  const handlePanEnd = () => {
    setIsDraggingCanvas(false);
  };

  // Manipular movimento de elementos
  const handleElementMove = useCallback((id: string, x: number, y: number) => {
    const snappedX = snapToGrid(x);
    const snappedY = snapToGrid(y);
    moveElement(id, snappedX, snappedY);
  }, [moveElement]);

  // Manipular clique no canvas (deselecionar elementos)
  const handleCanvasClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      setSelectedElement(null);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="relative w-full h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
        {/* Canvas principal */}
        <motion.div
          ref={canvasRef}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          onWheel={handleWheel}
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          onClick={handleCanvasClick}
          drag
          dragMomentum={false}
          style={{
            cursor: isDraggingCanvas ? 'grabbing' : 'grab'
          }}
        >
          <svg
            width="100%"
            height="100%"
            className="absolute inset-0"
            style={{
              transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`
            }}
          >
            {/* Grid de fundo */}
            <g opacity={viewport.scale > 0.5 ? 1 : 0}>
              {renderGrid()}
            </g>
          </svg>

          {/* Container dos elementos do armazém */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
              transformOrigin: '0 0'
            }}
          >
            {elements.map((element) => (
              <WarehouseElement
                key={element.id}
                element={element}
                isSelected={selectedElement === element.id}
                onSelect={() => setSelectedElement(element.id)}
                onMove={handleElementMove}
                scale={viewport.scale}
              />
            ))}
          </div>
        </motion.div>

        {/* Controles de zoom e navegação */}
        <WarehouseControls
          viewport={viewport}
          onViewportChange={saveViewport}
          onAddElement={addElement}
        />

        {/* Toolbar de elemento selecionado */}
        {selectedElement && (
          <ElementToolbar
            element={elements.find(e => e.id === selectedElement)!}
            onUpdate={updateElement}
            onDelete={removeElement}
            onDeselect={() => setSelectedElement(null)}
          />
        )}

        {/* Informações da viewport */}
        <Card className="absolute top-4 left-4 p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
          <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
            <div>Zoom: {Math.round(viewport.scale * 100)}%</div>
            <div>X: {Math.round(viewport.x)}, Y: {Math.round(viewport.y)}</div>
            <div className="text-blue-600 dark:text-blue-400">
              {t('scroll_zoom_drag_navigate')}
            </div>
          </div>
        </Card>
      </div>
    </DndProvider>
  );
};

export default WarehouseCanvas;
