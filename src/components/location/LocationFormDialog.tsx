import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Location } from './types';
import { useLanguage } from "@/contexts/LanguageContext";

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
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    type: defaultType || t('shelf'),
    capacity: 0,
    occupied: 0,
    status: t('available'),
    zone: 'A'
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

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
        type: defaultType || t('shelf'),
        capacity: 0,
        occupied: 0,
        status: t('available'),
        zone: 'A'
      });
    }
  }, [location, defaultType, open, t]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};
    if (!formData.id) newErrors.id = t('fill_required_field');
    if (!formData.name) newErrors.name = t('fill_required_field');
    if (!formData.type) newErrors.type = t('fill_required_field');
    if (!formData.zone) newErrors.zone = t('fill_required_field');
    if (formData.capacity < 0) newErrors.capacity = t('fill_required_field');
    if (formData.occupied < 0) newErrors.occupied = t('fill_required_field');
    if (!formData.status) newErrors.status = t('fill_required_field');
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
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

  // Função para traduzir o nome da localização
  const getTranslatedLocationName = (name: string) => {
    let translated = name;
    // Traduzir 'Setor' para o idioma
    translated = translated.replace(/^Setor /i, t('sector') + ' ');
    // Traduzir tipos
    translated = translated.replace(/Prateleira/i, t('shelf'));
    translated = translated.replace(/Pallet/i, t('pallet'));
    translated = translated.replace(/Zona de Carga/i, t('loading_zone'));
    return translated;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? t('edit_location') : t('new_location')}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? t('edit_location_desc')
              : t('new_location_desc')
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
                placeholder={t('example_id')}
                disabled={isEditing}
              />
              {errors.id && <span className="text-xs text-red-500">{errors.id}</span>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="zone">{t('zone')}</Label>
              <Select value={formData.zone} onValueChange={(value) => setFormData(prev => ({ ...prev, zone: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-60 overflow-y-auto">
                  {zones.map((zone) => (
                    <SelectItem key={zone} value={zone}>
                      {t('zone')} {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.zone && <span className="text-xs text-red-500">{errors.zone}</span>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">{t('name')}</Label>
            <Input
              id="name"
              value={isEditing ? getTranslatedLocationName(formData.name) : formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder={t('example_location_name')}
              readOnly={isEditing}
            />
            {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">{t('type')}</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value as 'Prateleira' | 'Pallet' | 'Zona de Carga' }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={t('shelf')}>{t('shelf')}</SelectItem>
                <SelectItem value={t('pallet')}>{t('pallet')}</SelectItem>
                <SelectItem value={t('loading_zone')}>{t('loading_zone')}</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && <span className="text-xs text-red-500">{errors.type}</span>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacity">{t('capacity')}</Label>
              <Input
                id="capacity"
                type="number"
                min="0"
                value={formData.capacity}
                onChange={(e) => setFormData(prev => ({ ...prev, capacity: parseInt(e.target.value) || 0 }))}
              />
              {errors.capacity && <span className="text-xs text-red-500">{errors.capacity}</span>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="occupied">{t('occupied')}</Label>
              <Input
                id="occupied"
                type="number"
                min="0"
                max={formData.capacity}
                value={formData.occupied}
                onChange={(e) => setFormData(prev => ({ ...prev, occupied: parseInt(e.target.value) || 0 }))}
              />
              {errors.occupied && <span className="text-xs text-red-500">{errors.occupied}</span>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">{t('status')}</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as 'Ativo' | 'Disponível' | 'Manutenção' | 'Inativo' }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={t('active')}>{t('active')}</SelectItem>
                <SelectItem value={t('available')}>{t('available')}</SelectItem>
                <SelectItem value={t('maintenance')}>{t('maintenance')}</SelectItem>
                <SelectItem value={t('inactive')}>{t('inactive')}</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && <span className="text-xs text-red-500">{errors.status}</span>}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t('cancel')}
            </Button>
            <Button type="submit">
              {isEditing ? t('save_changes') : t('create_location')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LocationFormDialog;
