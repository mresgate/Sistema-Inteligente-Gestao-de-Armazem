import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from 'lucide-react';
import { Location } from './types';
import LocationList from './LocationList';
import { useLanguage } from "@/contexts/LanguageContext";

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
  const { t } = useLanguage();
  return (
    <Tabs defaultValue="all" className="space-y-4">
      <TabsList>
        <TabsTrigger value="all">
          {t('all_locations')} ({allLocations.length})
        </TabsTrigger>
        <TabsTrigger value="prateleiras">
          {t('shelves')} ({prateleiras.length})
        </TabsTrigger>
        <TabsTrigger value="pallets">
          {t('pallets')} ({pallets.length})
        </TabsTrigger>
        <TabsTrigger value="zonas">
          {t('loading_zones')} ({zonas.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>{t('all_locations')}</CardTitle>
                <CardDescription>
                  {allLocations.length} {t('locations_found')}
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation()}
              >
                <Plus className="h-4 w-4" />
                {t('new_location')}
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
                <CardTitle>{t('shelves')}</CardTitle>
                <CardDescription>
                  {prateleiras.length} {t('shelves_found')}
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Prateleira')}
              >
                <Plus className="h-4 w-4" />
                {t('new_shelf')}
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
                <CardTitle>{t('pallets')}</CardTitle>
                <CardDescription>
                  {pallets.length} {t('pallets_found')}
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Pallet')}
              >
                <Plus className="h-4 w-4" />
                {t('new_pallet')}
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
                <CardTitle>{t('loading_zones')}</CardTitle>
                <CardDescription>
                  {zonas.length} {t('loading_zones_found')}
                </CardDescription>
              </div>
              <Button 
                className="flex items-center gap-2"
                onClick={() => onCreateLocation('Zona de Carga')}
              >
                <Plus className="h-4 w-4" />
                {t('new_loading_zone')}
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
