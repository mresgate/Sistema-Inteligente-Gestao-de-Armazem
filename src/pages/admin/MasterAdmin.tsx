import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useQuery } from "@tanstack/react-query"
import { 
  Loader2, 
  Users, 
  Building2, 
  ShieldCheck, 
  Settings2, 
  Activity, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  Server
} from "lucide-react"
import { mockAdminCompanies, mockAdminUsers, mockAuditLogs } from "@/data/mockAdminData"
import CompaniesTab from "@/components/admin/CompaniesTab"
import UsersTab from "@/components/admin/UsersTab"
import AuditTab from "@/components/admin/AuditTab"
import SettingsTab from "@/components/admin/SettingsTab"
import EmergencyModal from "@/components/admin/EmergencyModal"
import { useState, useEffect } from "react"

const MasterAdmin = () => {
  const [systemStatus, setSystemStatus] = useState({
    uptime: 0,
    activeUsers: 0,
    totalRequests: 0,
    errorRate: 0,
    databaseConnections: 0,
    serverLoad: 0
  })

  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false)

  // Queries para dados
  const { data: companies, isLoading: loadingCompanies } = useQuery({
    queryKey: ["admin", "companies"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockAdminCompanies;
    },
  })

  const { data: users, isLoading: loadingUsers } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockAdminUsers;
    },
  })

  const { data: logs, isLoading: loadingLogs } = useQuery({
    queryKey: ["admin", "audit-logs"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
      return mockAuditLogs;
    },
  })

  // Simula atualização de status do sistema
  useEffect(() => {
    const updateSystemStatus = () => {
      setSystemStatus({
        uptime: Math.floor(Math.random() * 100) + 50,
        activeUsers: Math.floor(Math.random() * 50) + 10,
        totalRequests: Math.floor(Math.random() * 10000) + 5000,
        errorRate: Math.random() * 2,
        databaseConnections: Math.floor(Math.random() * 20) + 5,
        serverLoad: Math.random() * 100
      })
    }

    updateSystemStatus()
    const interval = setInterval(updateSystemStatus, 30000) // Atualiza a cada 30s

    return () => clearInterval(interval)
  }, [])

  const getSystemHealthStatus = () => {
    const { errorRate, serverLoad } = systemStatus
    if (errorRate > 1.5 || serverLoad > 80) return "critical"
    if (errorRate > 0.5 || serverLoad > 60) return "warning"
    return "healthy"
  }

  const getSystemHealthBadge = () => {
    const status = getSystemHealthStatus()
    const variants = {
      healthy: "default",
      warning: "secondary",
      critical: "destructive"
    } as const

    const icons = {
      healthy: CheckCircle,
      warning: AlertTriangle,
      critical: AlertTriangle
    }

    const Icon = icons[status]

    return (
      <Badge variant={variants[status]} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status === 'healthy' && 'Saudável'}
        {status === 'warning' && 'Atenção'}
        {status === 'critical' && 'Crítico'}
      </Badge>
    )
  }

  const formatUptime = (minutes: number) => {
    const days = Math.floor(minutes / 1440)
    const hours = Math.floor((minutes % 1440) / 60)
    const mins = minutes % 60
    
    if (days > 0) return `${days}d ${hours}h ${mins}m`
    if (hours > 0) return `${hours}h ${mins}m`
    return `${mins}m`
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('pt-BR').format(num)
  }

  const handleRefreshData = () => {
    // Força refetch de todos os dados
    window.location.reload()
  }

  const handleEmergencyMode = () => {
    setIsEmergencyModalOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header com título e ações */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Painel Master Admin</h1>
          <p className="text-muted-foreground mt-1">
            Gestão completa do sistema e monitoramento
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleRefreshData}>
            <Activity className="mr-2 h-4 w-4" />
            Atualizar
          </Button>
          <Button variant="destructive" onClick={handleEmergencyMode}>
            <AlertTriangle className="mr-2 h-4 w-4" />
            Emergência
          </Button>
        </div>
      </div>

      {/* Status do Sistema */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              Status do Sistema
            </CardTitle>
            {getSystemHealthBadge()}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-lg font-bold">{formatUptime(systemStatus.uptime)}</div>
              <div className="text-xs text-muted-foreground">Uptime</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Users className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-lg font-bold">{systemStatus.activeUsers}</div>
              <div className="text-xs text-muted-foreground">Usuários Ativos</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </div>
              <div className="text-lg font-bold">{formatNumber(systemStatus.totalRequests)}</div>
              <div className="text-xs text-muted-foreground">Requisições</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </div>
              <div className="text-lg font-bold">{systemStatus.errorRate.toFixed(2)}%</div>
              <div className="text-xs text-muted-foreground">Taxa de Erro</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Database className="h-4 w-4 text-indigo-600" />
              </div>
              <div className="text-lg font-bold">{systemStatus.databaseConnections}</div>
              <div className="text-xs text-muted-foreground">Conexões DB</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <Server className="h-4 w-4 text-red-600" />
              </div>
              <div className="text-lg font-bold">{systemStatus.serverLoad.toFixed(1)}%</div>
              <div className="text-xs text-muted-foreground">Carga do Servidor</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs principais */}
      <Tabs defaultValue="empresas" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="empresas" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Empresas
          </TabsTrigger>
          <TabsTrigger value="usuarios" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Usuários
          </TabsTrigger>
          <TabsTrigger value="auditoria" className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            Auditoria
          </TabsTrigger>
          <TabsTrigger value="configuracoes" className="flex items-center gap-2">
            <Settings2 className="h-4 w-4" />
            Configurações
          </TabsTrigger>
        </TabsList>

        <TabsContent value="empresas">
          <CompaniesTab companies={companies} isLoading={loadingCompanies} />
        </TabsContent>

        <TabsContent value="usuarios">
          <UsersTab users={users} isLoading={loadingUsers} />
        </TabsContent>

        <TabsContent value="auditoria">
          <AuditTab logs={logs} isLoading={loadingLogs} />
        </TabsContent>

        <TabsContent value="configuracoes">
          <SettingsTab />
        </TabsContent>
      </Tabs>

      {/* Footer com informações */}
      <div className="text-center text-sm text-muted-foreground border-t pt-4">
        <p>
          Última atualização: {new Date().toLocaleString('pt-BR')} | 
          Versão do Sistema: 2.1.0 | 
          Ambiente: {import.meta.env.MODE === 'production' ? 'Produção' : 'Desenvolvimento'}
        </p>
      </div>

      {/* Modal de Emergência */}
      <EmergencyModal 
        isOpen={isEmergencyModalOpen} 
        onClose={() => setIsEmergencyModalOpen(false)} 
      />
    </div>
  )
}

export default MasterAdmin 