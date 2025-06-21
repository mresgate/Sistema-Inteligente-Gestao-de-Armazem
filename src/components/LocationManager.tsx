
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Plus, Edit, Trash2, Package, LayoutGrid, Search, Filter } from 'lucide-react';
import WarehouseCanvas from './warehouse/WarehouseCanvas';

interface Location {
  id: string;
  name: string;
  type: 'Prateleira' | 'Pallet' | 'Zona de Carga';
  capacity: number;
  occupied: number;
  status: 'Ativo' | 'Disponível' | 'Manutenção' | 'Inativo';
  zone: string;
}

const LocationManager = () => {
  const [activeView, setActiveView] = useState<'list' | 'canvas'>('canvas');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);

  // Mock data for locations
  const locations: Location[] = [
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
  ];

  const zones = [...new Set(locations.map(loc => loc.zone))];
  const statuses = [...new Set(locations.map(loc => loc.status))];

  // Função para filtrar localizações
  const filterLocations = (type?: string) => {
    return locations.filter(location => {
      const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           location.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesZone = selectedZone === 'all' || location.zone === selectedZone;
      const matchesStatus = selectedStatus.length === 0 || selectedStatus.includes(location.status);
      const matchesType = !type || location.type === type;

      return matchesSearch && matchesZone && matchesStatus && matchesType;
    });
  };

  const filteredPrateleiras = useMemo(() => filterLocations('Prateleira'), [searchTerm, selectedZone, selectedStatus]);
  const filteredPallets = useMemo(() => filterLocations('Pallet'), [searchTerm, selectedZone, selectedStatus]);
  const filteredZonas = useMemo(() => filterLocations('Zona de Carga'), [searchTerm, selectedZone, selectedStatus]);
  const allFilteredLocations = useMemo(() => filterLocations(), [searchTerm, selectedZone, selectedStatus]);

  const handleStatusChange = (status: string, checked: boolean) => {
    if (checked) {
      setSelectedStatus([...selectedStatus, status]);
    } else {
      setSelectedStatus(selectedStatus.filter(s => s !== status));
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedZone('all');
    setSelectedStatus([]);
  };

  // Função para editar localização
  const handleEdit = (locationId: string) => {
    console.log('Editando localização:', locationId);
    // Aqui você pode implementar a lógica de edição
    alert(`Editar localização: ${locationId}`);
  };

  // Função para remover localização
  const handleDelete = (locationId: string) => {
    console.log('Removendo localização:', locationId);
    // Aqui você pode implementar a lógica de remoção
    if (confirm(`Tem certeza que deseja remover a localização ${locationId}?`)) {
      alert(`Localização ${locationId} removida!`);
    }
  };

  // Função para criar nova localização
  const handleCreateLocation = (type?: string) => {
    console.log('Criando nova localização do tipo:', type || 'geral');
    // Aqui você pode implementar a lógica de criação
    alert(`Criar nova ${type || 'localização'}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo': return 'bg-green-100 text-green-800';
      case 'Disponível': return 'bg-blue-100 text-blue-800';
      case 'Manutenção': return 'bg-yellow-100 text-yellow-800';
      case 'Inativo': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOccupancyColor = (occupied: number, capacity: number) => {
    if (capacity === 0) return 'bg-gray-200';
    const percentage = (occupied / capacity) * 100;
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const renderLocationList = (locationList: Location[]) => (
    <div className="space-y-4">
      {locationList.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          Nenhuma localização encontrada com os filtros aplicados.
        </div>
      ) : (
        locationList.map((location) => (
          <div
            key={location.id}
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <MapPin className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold">{location.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {location.id} • Zona {location.zone}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <Badge className={getStatusColor(location.status)}>
                  {location.status}
                </Badge>
                {location.capacity > 0 && (
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getOccupancyColor(location.occupied, location.capacity)}`}
                        style={{
                          width: `${(location.occupied / location.capacity) * 100}%`
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {location.occupied}/{location.capacity}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(location.id);
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(location.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const FilterSection = () => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
          <Button variant="outline" size="sm" onClick={clearFilters}>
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por zona */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Zona</label>
            <Select value={selectedZone} onValueChange={setSelectedZone}>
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
                    checked={selectedStatus.includes(status)}
                    onCheckedChange={(checked) => handleStatusChange(status, checked as boolean)}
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
          <FilterSection />
          
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">
                Todas ({allFilteredLocations.length})
              </TabsTrigger>
              <TabsTrigger value="prateleiras">
                Prateleiras ({filteredPrateleiras.length})
              </TabsTrigger>
              <TabsTrigger value="pallets">
                Pallets ({filteredPallets.length})
              </TabsTrigger>
              <TabsTrigger value="zonas">
                Zonas de Carga ({filteredZonas.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Todas as Localizações</CardTitle>
                      <CardDescription>
                        {allFilteredLocations.length} localizações encontradas
                      </CardDescription>
                    </div>
                    <Button 
                      className="flex items-center gap-2"
                      onClick={() => handleCreateLocation()}
                    >
                      <Plus className="h-4 w-4" />
                      Nova Localização
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderLocationList(allFilteredLocations)}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prateleiras" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Prateleiras</CardTitle>
                      <CardDescription>
                        {filteredPrateleiras.length} prateleiras encontradas
                      </CardDescription>
                    </div>
                    <Button 
                      className="flex items-center gap-2"
                      onClick={() => handleCreateLocation('Prateleira')}
                    >
                      <Plus className="h-4 w-4" />
                      Nova Prateleira
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderLocationList(filteredPrateleiras)}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pallets" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Pallets</CardTitle>
                      <CardDescription>
                        {filteredPallets.length} pallets encontrados
                      </CardDescription>
                    </div>
                    <Button 
                      className="flex items-center gap-2"
                      onClick={() => handleCreateLocation('Pallet')}
                    >
                      <Plus className="h-4 w-4" />
                      Novo Pallet
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderLocationList(filteredPallets)}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="zonas" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Zonas de Carga</CardTitle>
                      <CardDescription>
                        {filteredZonas.length} zonas de carga encontradas
                      </CardDescription>
                    </div>
                    <Button 
                      className="flex items-center gap-2"
                      onClick={() => handleCreateLocation('Zona de Carga')}
                    >
                      <Plus className="h-4 w-4" />
                      Nova Zona de Carga
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {renderLocationList(filteredZonas)}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default LocationManager;
