
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Plus, Edit, Trash2, Package, LayoutGrid } from 'lucide-react';
import WarehouseCanvas from './warehouse/WarehouseCanvas';

const LocationManager = () => {
  const [activeView, setActiveView] = useState<'list' | 'canvas'>('canvas');

  // Mock data for locations
  const locations = [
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
      id: 'B2-001',
      name: 'Setor B - Pallet 1',
      type: 'Pallet',
      capacity: 50,
      occupied: 30,
      status: 'Ativo',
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
    }
  ];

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
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">Todas</TabsTrigger>
            <TabsTrigger value="prateleiras">Prateleiras</TabsTrigger>
            <TabsTrigger value="pallets">Pallets</TabsTrigger>
            <TabsTrigger value="zonas">Zonas de Carga</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Localizações Cadastradas</CardTitle>
                    <CardDescription>
                      Gerencie todas as localizações do armazém
                    </CardDescription>
                  </div>
                  <Button className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Nova Localização
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locations.map((location) => (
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
                          <Button variant="outline" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prateleiras">
            <Card>
              <CardHeader>
                <CardTitle>Prateleiras</CardTitle>
                <CardDescription>Gerencie as prateleiras do armazém</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Filtro de prateleiras será implementado aqui.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pallets">
            <Card>
              <CardHeader>
                <CardTitle>Pallets</CardTitle>
                <CardDescription>Gerencie os pallets do armazém</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Filtro de pallets será implementado aqui.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="zonas">
            <Card>
              <CardHeader>
                <CardTitle>Zonas de Carga</CardTitle>
                <CardDescription>Gerencie as zonas de carga do armazém</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Filtro de zonas de carga será implementado aqui.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

export default LocationManager;
