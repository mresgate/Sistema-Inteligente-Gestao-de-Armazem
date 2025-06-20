
import { useState, useEffect, useCallback } from 'react';

export interface WarehouseElement {
  id: string;
  type: 'shelf' | 'pallet' | 'loading-zone';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
  label: string;
  capacity?: number;
  currentStock?: number;
}

export interface ViewportState {
  x: number;
  y: number;
  scale: number;
}

const STORAGE_KEY = 'warehouse-layout';
const VIEWPORT_KEY = 'warehouse-viewport';

export const useWarehouseState = () => {
  const [elements, setElements] = useState<WarehouseElement[]>([]);
  const [viewport, setViewport] = useState<ViewportState>({ x: 0, y: 0, scale: 1 });
  const [selectedElement, setSelectedElement] = useState<string | null>(null);

  // Carregar estado inicial do localStorage
  useEffect(() => {
    const savedElements = localStorage.getItem(STORAGE_KEY);
    const savedViewport = localStorage.getItem(VIEWPORT_KEY);
    
    if (savedElements) {
      try {
        setElements(JSON.parse(savedElements));
      } catch (error) {
        console.error('Erro ao carregar elementos do armazém:', error);
      }
    } else {
      // Estado inicial padrão
      setElements([
        {
          id: 'shelf-1',
          type: 'shelf',
          x: 100,
          y: 100,
          width: 120,
          height: 40,
          rotation: 0,
          color: '#3b82f6',
          label: 'Prateleira A1',
          capacity: 100,
          currentStock: 75
        },
        {
          id: 'pallet-1',
          type: 'pallet',
          x: 300,
          y: 150,
          width: 80,
          height: 80,
          rotation: 0,
          color: '#10b981',
          label: 'Pallet B1',
          capacity: 50,
          currentStock: 30
        },
        {
          id: 'loading-1',
          type: 'loading-zone',
          x: 500,
          y: 200,
          width: 150,
          height: 100,
          rotation: 0,
          color: '#f59e0b',
          label: 'Zona de Carga 1'
        }
      ]);
    }

    if (savedViewport) {
      try {
        setViewport(JSON.parse(savedViewport));
      } catch (error) {
        console.error('Erro ao carregar viewport:', error);
      }
    }
  }, []);

  // Persistir elementos no localStorage
  const saveElements = useCallback((newElements: WarehouseElement[]) => {
    setElements(newElements);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newElements));
  }, []);

  // Persistir viewport no localStorage
  const saveViewport = useCallback((newViewport: ViewportState) => {
    setViewport(newViewport);
    localStorage.setItem(VIEWPORT_KEY, JSON.stringify(newViewport));
  }, []);

  // Mover elemento
  const moveElement = useCallback((id: string, x: number, y: number) => {
    const newElements = elements.map(element =>
      element.id === id ? { ...element, x, y } : element
    );
    saveElements(newElements);
  }, [elements, saveElements]);

  // Adicionar novo elemento
  const addElement = useCallback((element: Omit<WarehouseElement, 'id'>) => {
    const newElement: WarehouseElement = {
      ...element,
      id: `${element.type}-${Date.now()}`
    };
    saveElements([...elements, newElement]);
  }, [elements, saveElements]);

  // Remover elemento
  const removeElement = useCallback((id: string) => {
    const newElements = elements.filter(element => element.id !== id);
    saveElements(newElements);
  }, [elements, saveElements]);

  // Atualizar elemento
  const updateElement = useCallback((id: string, updates: Partial<WarehouseElement>) => {
    const newElements = elements.map(element =>
      element.id === id ? { ...element, ...updates } : element
    );
    saveElements(newElements);
  }, [elements, saveElements]);

  return {
    elements,
    viewport,
    selectedElement,
    setSelectedElement,
    moveElement,
    addElement,
    removeElement,
    updateElement,
    saveViewport
  };
};
