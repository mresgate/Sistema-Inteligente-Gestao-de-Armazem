
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Box, Package, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Location {
  id: string;
  code: string;
  description: string;
  zone: string;
  shelf: string;
  position: string;
  capacity: number;
  currentOccupancy: number;
  status: "available" | "full" | "maintenance";
  lastUpdated: string;
}

const LocationManager = () => {
  const { toast } = useToast();
  const [locations, setLocations] = useState<Location[]>([
    {
      id: "1",
      code: "A-1-01",
      description: "Setor A - Prateleira 1 - Posição 01",
      zone: "A",
      shelf: "1",
      position: "01",
      capacity: 1000,
      currentOccupancy: 500,
      status: "available",
      lastUpdated: "2024-06-14"
    },
    {
      id: "2",
      code: "B-2-03",
      description: "Setor B - Prateleira 2 - Posição 03",
      zone: "B",
      shelf: "2",
      position: "03",
      capacity: 500,
      currentOccupancy: 25,
      status: "available",
      lastUpdated: "2024-06-14"
    },
    {
      id: "3",
      code: "C-1-05",
      description: "Setor C - Prateleira 1 - Posição 05",
      zone: "C",
      shelf: "1",
      position: "05",
      capacity: 200,
      currentOccupancy: 200,
      status: "full",
      lastUpdated: "2024-06-13"
    }
  ]);

  const [newLocation, setNewLocation] = useState<Partial<Location>>({});
  const [searchTerm, setSearchTerm] = useState("");

  const zones = ["A", "B", "C", "D", "E"];

  const filteredLocations = locations.filter(location =>
    location.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    location.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addLocation = () => {
    if (!newLocation.zone || !newLocation.shelf || !newLocation.position) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    const code = `${newLocation.zone}-${newLocation.shelf}-${newLocation.position}`;
    
    // Verificar se o código já existe
    if (locations.some(loc => loc.code === code)) {
      toast({
        title: "Erro",
        description: "Já existe uma localização com este código",
        variant: "destructive"
      });
      return;
    }

    const location: Location = {
      id: Date.now().toString(),
      code,
      description: newLocation.description || `Setor ${newLocation.zone} - Prateleira ${newLocation.shelf} - Posição ${newLocation.position}`,
      zone: newLocation.zone!,
      shelf: newLocation.shelf!,
      position: newLocation.position!,
      capacity: newLocation.capacity || 100,
      currentOccupancy: 0,
      status: "available",
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    setLocations([...locations, location]);
    setNewLocation({});
    
    toast({
      title: "Sucesso",
      description: "Localização adicionada com sucesso!"
    });
  };

  const updateLocationStatus = (id: string, status: Location['status']) => {
    setLocations(locations.map(location => {
      if (location.id === id) {
        return { ...location, status, lastUpdated: new Date().toISOString().split('T')[0] };
      }
      return location;
    }));

    toast({
      title: "Status atualizado",
      description: "Status da localização alterado com sucesso!"
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Disponível</Badge>;
      case "full":
        return <Badge className="bg-orange-500">Lotado</Badge>;
      case "maintenance":
        return <Badge variant="destructive">Manutenção</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  const getOccupancyColor = (occupancy: number, capacity: number) => {
    const percentage = (occupancy / capacity) * 100;
    if (percentage >= 90) return "text-red-600";
    if (percentage >= 70) return "text-orange-600";
    return "text-green-600";
  };

  const summaryStats = {
    total: locations.length,
    available: locations.filter(l => l.status === "available").length,
    full: locations.filter(l => l.status === "full").length,
    maintenance: locations.filter(l => l.status === "maintenance").length,
    totalCapacity: locations.reduce((sum, l) => sum + l.capacity, 0),
    totalOccupancy: locations.reduce((sum, l) => sum + l.currentOccupancy, 0)
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Gestão de Localizações
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">Mapeie, organize e gerencie áreas de armazenamento</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
              <Box className="mr-2 h-4 w-4" />
              Nova Localização
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                Adicionar Nova Localização
              </DialogTitle>
              <DialogDescription className="text-slate-600 dark:text-slate-400">
                Cadastre uma nova localização no armazém
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {/* Form fields: adicionar classes dark nos inputs/selects */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="zone" className="text-right text-slate-700 dark:text-slate-300">Setor*</Label>
                <select 
                  className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background dark:bg-gray-900 dark:border-gray-700"
                  value={newLocation.zone || ""}
                  onChange={(e) => setNewLocation({...newLocation, zone: e.target.value})}
                >
                  <option value="">Selecione...</option>
                  {zones.map(zone => (
                    <option key={zone} value={zone}>{zone}</option>
                  ))}
                </select>
              </div>
              {/* ...prateleira, posicao, descricao e capacidade mesma estilização dark... */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="shelf" className="text-right text-slate-700 dark:text-slate-300">Prateleira*</Label>
                <Input
                  id="shelf"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newLocation.shelf || ""}
                  onChange={(e) => setNewLocation({...newLocation, shelf: e.target.value})}
                  placeholder="1, 2, 3..."
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="position" className="text-right text-slate-700 dark:text-slate-300">Posição*</Label>
                <Input
                  id="position"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newLocation.position || ""}
                  onChange={(e) => setNewLocation({...newLocation, position: e.target.value})}
                  placeholder="01, 02, 03..."
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right text-slate-700 dark:text-slate-300">Descrição</Label>
                <Input
                  id="description"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newLocation.description || ""}
                  onChange={(e) => setNewLocation({...newLocation, description: e.target.value})}
                  placeholder="Descrição opcional..."
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="capacity" className="text-right text-slate-700 dark:text-slate-300">Capacidade</Label>
                <Input
                  id="capacity"
                  type="number"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newLocation.capacity || ""}
                  onChange={(e) => setNewLocation({...newLocation, capacity: parseInt(e.target.value)})}
                  placeholder="Capacidade máxima..."
                />
              </div>
            </div>
            <Button onClick={addLocation} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
              Adicionar Localização
            </Button>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cards: mesmo padrão dos anteriores */}
        <Card className="bg-blue-900/60 dark:bg-blue-900/70 text-white border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Localizações</CardTitle>
            <Box className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.total}</div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-700/70 dark:bg-emerald-800/60 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disponíveis</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.available}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-600/80 to-red-700/90 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lotadas</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.full}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-700/80 to-blue-900/80 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupação</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((summaryStats.totalOccupancy / summaryStats.totalCapacity) * 100)}%
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Mapa de Localizações
            </CardTitle>
            <Input
              placeholder="Buscar localizações..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-blue-950/80 dark:border-blue-900"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-900/60">
                <TableHead className="text-slate-50">Código</TableHead>
                <TableHead className="text-slate-50">Descrição</TableHead>
                <TableHead className="text-slate-50">Setor</TableHead>
                <TableHead className="text-slate-50">Capacidade</TableHead>
                <TableHead className="text-slate-50">Ocupação</TableHead>
                <TableHead className="text-slate-50">Status</TableHead>
                <TableHead className="text-slate-50">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLocations.map((location) => (
                <TableRow key={location.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                  <TableCell className="font-mono font-medium text-slate-100 dark:text-slate-200">{location.code}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{location.description}</TableCell>
                  <TableCell className="font-medium text-slate-100 dark:text-slate-200">{location.zone}</TableCell>
                  <TableCell className="text-emerald-400 font-semibold">{location.capacity}</TableCell>
                  <TableCell>
                    <span className={getOccupancyColor(location.currentOccupancy, location.capacity)}>
                      {location.currentOccupancy}/{location.capacity} ({Math.round((location.currentOccupancy / location.capacity) * 100)}%)
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(location.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {location.status !== "available" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateLocationStatus(location.id, "available")}
                          className="border-green-300 text-green-600 text-xs"
                        >
                          Liberar
                        </Button>
                      )}
                      {location.status !== "maintenance" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateLocationStatus(location.id, "maintenance")}
                          className="border-red-300 text-red-600 text-xs"
                        >
                          Manutenção
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default LocationManager;

