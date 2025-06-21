
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Location } from './types';

interface LocationFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (location: Partial<Location>) => void;
  location?: Location | null;
  defaultType?: string;
}

const LocationFormDialog: React.FC<LocationFormDialogProps> = ({
  open,
  onClose,
  onSave,
  location,
  defaultType
}) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    type: defaultType || 'Prateleira',
    capacity: 0,
    occupied: 0,
    status: 'Disponível',
    zone: 'A'
  });

  // Generate zones A-Z
  const zones = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  useEffect(() => {
    if (location) {
      setFormData({
        id: location.id,
        name: location.name,
        type: location.type,
        capacity: location.capacity,
        occupied: location.occupied,
        status: location.status,
        zone: location.zone
      });
    } else {
      setFormData({
        id: '',
        name: '',
        type: defaultType || 'Prateleira',
        capacity: 0,
        occupied: 0,
        status: 'Disponível',
        zone: 'A'
      });
    }
  }, [location, defaultType, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Cast explicitly to the correct types
    const locationData: Partial<Location> = {
      ...formData,
      type: formData.type as 'Prateleira' | 'Pallet' | 'Zona de Carga',
      status: formData.status as 'Ativo' | 'Disponível' | 'Manutenção' | 'Inativo'
    };
    onSave(locationData);
    onClose();
  };

  const isEditing = !!location;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Localização' : 'Nova Localização'}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? 'Faça as alterações necessárias na localização.' 
              : 'Preencha os dados para criar uma nova localização.'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="id">ID</Label>
              <Input
                id="id"
                value={formData.id}
                onChange={(e) => setFormData(prev => ({ ...prev, id: e.target.value }))}
                placeholder="Ex: A1-001"
                required
                disabled={isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="zone">Zona</Label>
              <Select value={formData.zone} onValueChange={(value) => setFormData(prev => ({ ...prev, zone: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-60 overflow-y-auto">
                  {zones.map((zone) => (
                    <SelectItem key={zone} value={zone}>
                      Zona {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ex: Setor A - Prateleira 1"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Prateleira">Prateleira</SelectItem>
                <SelectItem value="Pallet">Pallet</SelectItem>
                <SelectItem value="Zona de Carga">Zona de Carga</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">Capacidade</Label>
              <Input
                id="capacity"
                type="number"
                min="0"
                value={formData.capacity}
                onChange={(e) => setFormData(prev => ({ ...prev, capacity: parseInt(e.target.value) || 0 }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="occupied">Ocupado</Label>
              <Input
                id="occupied"
                type="number"
                min="0"
                max={formData.capacity}
                value={formData.occupied}
                onChange={(e) => setFormData(prev => ({ ...prev, occupied: parseInt(e.target.value) || 0 }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ativo">Ativo</SelectItem>
                <SelectItem value="Disponível">Disponível</SelectItem>
                <SelectItem value="Manutenção">Manutenção</SelectItem>
                <SelectItem value="Inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">
              {isEditing ? 'Salvar Alterações' : 'Criar Localização'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LocationFormDialog;
