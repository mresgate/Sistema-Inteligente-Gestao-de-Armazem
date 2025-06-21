
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Edit, Trash2 } from 'lucide-react';
import { Location } from './types';

interface LocationListProps {
  locations: Location[];
  onEdit: (locationId: string) => void;
  onDelete: (locationId: string) => void;
  onDoubleClick: (location: Location) => void;
}

const LocationList: React.FC<LocationListProps> = ({
  locations,
  onEdit,
  onDelete,
  onDoubleClick
}) => {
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

  if (locations.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Nenhuma localização encontrada com os filtros aplicados.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {locations.map((location) => (
        <div
          key={location.id}
          className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
          onDoubleClick={() => onDoubleClick(location)}
          title="Duplo clique para ver detalhes"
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
                  onEdit(location.id);
                }}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(location.id);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LocationList;
