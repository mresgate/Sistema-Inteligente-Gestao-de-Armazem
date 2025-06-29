import { useState, useMemo } from 'react';
import { toast } from "sonner";
import { Location, LocationFilters as LocationFiltersType } from '@/components/location/types';
import { useLanguage } from "@/contexts/LanguageContext";

export const useLocationManager = () => {
  const { t } = useLanguage();
  const [activeView, setActiveView] = useState<'list' | 'canvas'>('canvas');
  const [filters, setFilters] = useState<LocationFiltersType>({
    searchTerm: '',
    selectedZone: 'all',
    selectedStatus: []
  });

  // Modal states
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [deletingLocation, setDeletingLocation] = useState<Location | null>(null);
  const [viewingLocation, setViewingLocation] = useState<Location | null>(null);
  const [defaultType, setDefaultType] = useState<string>('');

  // Mock data for locations
  const [locations, setLocations] = useState<Location[]>([
    {
      id: 'A1-001',
      name: 'Setor A - Prateleira 1',
      type: 'Prateleira',
      capacity: 100,
      occupied: 75,
      status: 'Ativo',
      zone: 'A'
    },
    {
      id: 'A1-002',
      name: 'Setor A - Prateleira 2',
      type: 'Prateleira',
      capacity: 100,
      occupied: 50,
      status: 'Ativo',
      zone: 'A'
    },
    {
      id: 'A2-001',
      name: 'Setor A - Prateleira 3',
      type: 'Prateleira',
      capacity: 80,
      occupied: 20,
      status: 'Manutenção',
      zone: 'A'
    },
    {
      id: 'B2-001',
      name: 'Setor B - Pallet 1',
      type: 'Pallet',
      capacity: 50,
      occupied: 30,
      status: 'Ativo',
      zone: 'B'
    },
    {
      id: 'B2-002',
      name: 'Setor B - Pallet 2',
      type: 'Pallet',
      capacity: 50,
      occupied: 50,
      status: 'Ativo',
      zone: 'B'
    },
    {
      id: 'B3-001',
      name: 'Setor B - Pallet 3',
      type: 'Pallet',
      capacity: 40,
      occupied: 0,
      status: 'Disponível',
      zone: 'B'
    },
    {
      id: 'C1-001',
      name: 'Zona de Carga 1',
      type: 'Zona de Carga',
      capacity: 0,
      occupied: 0,
      status: 'Disponível',
      zone: 'C'
    },
    {
      id: 'C1-002',
      name: 'Zona de Carga 2',
      type: 'Zona de Carga',
      capacity: 0,
      occupied: 0,
      status: 'Ativo',
      zone: 'C'
    },
    {
      id: 'C2-001',
      name: 'Zona de Carga 3',
      type: 'Zona de Carga',
      capacity: 0,
      occupied: 0,
      status: 'Inativo',
      zone: 'C'
    }
  ]);

  const zones = [...new Set(locations.map(loc => loc.zone))];
  const statuses = [...new Set(locations.map(loc => loc.status))];

  // Função para filtrar localizações
  const filterLocations = (type?: string) => {
    return locations.filter(location => {
      const matchesSearch = location.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                           location.id.toLowerCase().includes(filters.searchTerm.toLowerCase());
      const matchesZone = filters.selectedZone === 'all' || location.zone === filters.selectedZone;
      const matchesStatus = filters.selectedStatus.length === 0 || filters.selectedStatus.includes(location.status);
      const matchesType = !type || location.type === type;

      return matchesSearch && matchesZone && matchesStatus && matchesType;
    });
  };

  const filteredPrateleiras = useMemo(() => filterLocations('Prateleira'), [filters, locations]);
  const filteredPallets = useMemo(() => filterLocations('Pallet'), [filters, locations]);
  const filteredZonas = useMemo(() => filterLocations('Zona de Carga'), [filters, locations]);
  const allFilteredLocations = useMemo(() => filterLocations(), [filters, locations]);

  // Handler functions
  const handleSearchChange = (value: string) => {
    setFilters(prev => ({ ...prev, searchTerm: value }));
  };

  const handleZoneChange = (value: string) => {
    setFilters(prev => ({ ...prev, selectedZone: value }));
  };

  const handleStatusChange = (status: string, checked: boolean) => {
    if (checked) {
      setFilters(prev => ({ ...prev, selectedStatus: [...prev.selectedStatus, status] }));
    } else {
      setFilters(prev => ({ ...prev, selectedStatus: prev.selectedStatus.filter(s => s !== status) }));
    }
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      selectedZone: 'all',
      selectedStatus: []
    });
  };

  // Modal handlers
  const handleCreateLocation = (type?: string) => {
    setDefaultType(type || '');
    setEditingLocation(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (locationId: string) => {
    const location = locations.find(loc => loc.id === locationId);
    if (location) {
      setEditingLocation(location);
      setDefaultType('');
      setFormDialogOpen(true);
    }
  };

  const handleDelete = (locationId: string) => {
    const location = locations.find(loc => loc.id === locationId);
    if (location) {
      setDeletingLocation(location);
      setDeleteDialogOpen(true);
    }
  };

  const handleDoubleClick = (location: Location) => {
    setViewingLocation(location);
    setDetailsDialogOpen(true);
  };

  const handleSaveLocation = (locationData: Partial<Location>) => {
    if (editingLocation) {
      // Editar localização existente
      setLocations(prev => prev.map(loc => 
        loc.id === editingLocation.id 
          ? { ...loc, ...locationData } as Location
          : loc
      ));
      toast.success(`Localização ${locationData.name} foi atualizada com sucesso!`);
    } else {
      // Criar nova localização
      const newLocation: Location = {
        id: locationData.id!,
        name: locationData.name!,
        type: locationData.type as any,
        capacity: locationData.capacity || 0,
        occupied: locationData.occupied || 0,
        status: locationData.status as any,
        zone: locationData.zone!
      };
      setLocations(prev => [...prev, newLocation]);
      toast.success(`${t('location')} ${newLocation.name} ${t('created_success')}`);
    }
  };

  const handleConfirmDelete = () => {
    if (deletingLocation) {
      setLocations(prev => prev.filter(loc => loc.id !== deletingLocation.id));
      toast.success(`Localização ${deletingLocation.name} foi removida com sucesso!`);
      setDeleteDialogOpen(false);
      setDeletingLocation(null);
    }
  };

  return {
    // State
    activeView,
    setActiveView,
    filters,
    formDialogOpen,
    setFormDialogOpen,
    deleteDialogOpen,
    setDeleteDialogOpen,
    detailsDialogOpen,
    setDetailsDialogOpen,
    editingLocation,
    deletingLocation,
    viewingLocation,
    defaultType,
    
    // Data
    locations,
    zones,
    statuses,
    filteredPrateleiras,
    filteredPallets,
    filteredZonas,
    allFilteredLocations,
    
    // Handlers
    handleSearchChange,
    handleZoneChange,
    handleStatusChange,
    clearFilters,
    handleCreateLocation,
    handleEdit,
    handleDelete,
    handleDoubleClick,
    handleSaveLocation,
    handleConfirmDelete,
  };
}; 