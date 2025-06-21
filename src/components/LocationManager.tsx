
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, LayoutGrid } from 'lucide-react';
import { toast } from "sonner";
import WarehouseCanvas from './warehouse/WarehouseCanvas';
import LocationFilters from './location/LocationFilters';
import LocationTabs from './location/LocationTabs';
import LocationFormDialog from './location/LocationFormDialog';
import LocationDeleteDialog from './location/LocationDeleteDialog';
import LocationDetailsDialog from './location/LocationDetailsDialog';
import { Location, LocationFilters as LocationFiltersType } from './location/types';

const LocationManager = () => {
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
      toast.success(`Localização ${newLocation.name} foi criada com sucesso!`);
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestão de Localizações</h2>
          <p className="text-muted-foreground">
            Visualize e gerencie as localizações do seu armazém
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={activeView === 'list' ? 'default' : 'outline'}
            onClick={() => setActiveView('list')}
            className="flex items-center gap-2"
          >
            <Package className="h-4 w-4" />
            Lista
          </Button>
          <Button
            variant={activeView === 'canvas' ? 'default' : 'outline'}
            onClick={() => setActiveView('canvas')}
            className="flex items-center gap-2"
          >
            <LayoutGrid className="h-4 w-4" />
            Mapa Interativo
          </Button>
        </div>
      </div>

      {activeView === 'canvas' ? (
        <Card className="p-0 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <LayoutGrid className="h-5 w-5" />
              Mapa Interativo do Armazém
            </CardTitle>
            <CardDescription>
              Visualize, organize e gerencie as localizações do armazém com interface interativa.
              Use o scroll para zoom, arraste para navegar e clique nos elementos para editar.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[600px] relative">
              <WarehouseCanvas />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <LocationFilters
            filters={filters}
            zones={zones}
            statuses={statuses}
            onSearchChange={handleSearchChange}
            onZoneChange={handleZoneChange}
            onStatusChange={handleStatusChange}
            onClearFilters={clearFilters}
          />
          
          <LocationTabs
            allLocations={allFilteredLocations}
            prateleiras={filteredPrateleiras}
            pallets={filteredPallets}
            zonas={filteredZonas}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onCreateLocation={handleCreateLocation}
            onDoubleClick={handleDoubleClick}
          />
        </div>
      )}

      {/* Modals */}
      <LocationFormDialog
        open={formDialogOpen}
        onClose={() => setFormDialogOpen(false)}
        onSave={handleSaveLocation}
        location={editingLocation}
        defaultType={defaultType}
      />

      <LocationDeleteDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        location={deletingLocation}
      />

      <LocationDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        location={viewingLocation}
      />
    </div>
  );
};

export default LocationManager;
