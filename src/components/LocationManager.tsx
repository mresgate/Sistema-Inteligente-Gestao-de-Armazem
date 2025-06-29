import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutGrid } from 'lucide-react';
import WarehouseCanvas from './warehouse/WarehouseCanvas';
import LocationFilters from './location/LocationFilters';
import LocationTabs from './location/LocationTabs';
import LocationFormDialog from './location/LocationFormDialog';
import LocationDeleteDialog from './location/LocationDeleteDialog';
import LocationDetailsDialog from './location/LocationDetailsDialog';
import { useLocationManager } from '@/hooks/useLocationManager';
import { useLanguage } from "@/contexts/LanguageContext";

const LocationManager = () => {
  const { t } = useLanguage();
  const {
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
  } = useLocationManager();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            {t('location_management')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            {t('location_management_desc')}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeView === 'list' ? 'default' : 'outline'}
            onClick={() => setActiveView('list')}
          >
            {t('list')}
          </Button>
          <Button
            variant={activeView === 'canvas' ? 'default' : 'outline'}
            onClick={() => setActiveView('canvas')}
          >
            <LayoutGrid className="mr-2 h-4 w-4" />
            {t('interactive_map')}
          </Button>
        </div>
      </div>
      
      {activeView === 'list' ? (
        <>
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
        </>
      ) : (
        <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              {t('warehouse_interactive_map')}
            </CardTitle>
            <CardDescription>
              {t('warehouse_interactive_map_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <WarehouseCanvas />
          </CardContent>
        </Card>
      )}
      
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
