
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from 'lucide-react';
import { Location } from './types';
import LocationList from './LocationList';

interface LocationTabsProps {
  allLocations: Location[];
  prateleiras: Location[];
  pallets: Location[];
  zonas: Location[];
  onEdit: (locationId: string) => void;
  onDelete: (locationId: string) => void;
  onCreateLocation: (type?: string) => void;
  onDoubleClick: (location: Location) => void;
}

const LocationTabs: React.FC<LocationTabsProps> = ({
  allLocations,
  prateleiras,
  pallets,
  zonas,
  onEdit,
  onDelete,
  onCreateLocation,
  onDoubleClick
}) => {
  return (
    <Tabs defaultValue="all" className="space-y-4">
      <TabsList>
        <TabsTrigger value="all">
          Todas ({allLocations.length})
        </TabsTrigger>
        <TabsTrigger value="prateleiras">
          Prateleiras ({prateleiras.length})
        </TabsTrigger>
        <TabsTrigger value="pallets">
          Pallets ({pallets.length})
        </TabsTrigger>
        <TabsTrigger value="zonas">
          Zonas de Carga ({zonas.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Todas as Localizações</CardTitle>
                <CardDescription>
                  {allLocations.length} localizações encontradas
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation()}
              >
                <Plus className="h-4 w-4" />
                Nova Localização
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <LocationList 
              locations={allLocations}
              onEdit={onEdit}
              onDelete={onDelete}
              onDoubleClick={onDoubleClick}
            />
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
                  {prateleiras.length} prateleiras encontradas
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Prateleira')}
              >
                <Plus className="h-4 w-4" />
                Nova Prateleira
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <LocationList 
              locations={prateleiras}
              onEdit={onEdit}
              onDelete={onDelete}
              onDoubleClick={onDoubleClick}
            />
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
                  {pallets.length} pallets encontrados
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Pallet')}
              >
                <Plus className="h-4 w-4" />
                Novo Pallet
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <LocationList 
              locations={pallets}
              onEdit={onEdit}
              onDelete={onDelete}
              onDoubleClick={onDoubleClick}
            />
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
                  {zonas.length} zonas de carga encontradas
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Zona de Carga')}
              >
                <Plus className="h-4 w-4" />
                Nova Zona de Carga
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <LocationList 
              locations={zonas}
              onEdit={onEdit}
              onDelete={onDelete}
              onDoubleClick={onDoubleClick}
            />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

export default LocationTabs;
