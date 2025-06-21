
export interface Location {
  id: string;
  name: string;
  type: 'Prateleira' | 'Pallet' | 'Zona de Carga';
  capacity: number;
  occupied: number;
  status: 'Ativo' | 'Disponível' | 'Manutenção' | 'Inativo';
  zone: string;
}

export interface LocationFilters {
  searchTerm: string;
  selectedZone: string;
  selectedStatus: string[];
}
