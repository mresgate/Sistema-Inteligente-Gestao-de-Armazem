import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Loader2, 
  Save, 
  Globe, 
  Shield, 
  Database, 
  Mail, 
  Bell, 
  Palette,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw,
  MapPin
} from "lucide-react"
import { useState } from "react"
import { useTimezoneManager } from "@/hooks/useTimezoneManager"
import { TimezoneInfoCard } from "./TimezoneInfoCard"

const SettingsTab = () => {
  const [isSaving, setIsSaving] = useState(false)
  
  const {
    timezoneMode,
    setTimezoneMode,
    selectedTimezone,
    setSelectedTimezone,
    isLoadingTimezones,
    loadAllTimezones,
    getTimezonesForMode,
    getCurrentTimezoneTime,
    getSelectedTimezoneInfo
  } = useTimezoneManager()
  
  const [settings, setSettings] = useState({
    platform: {
      name: "Stock Savvy Shelf Flow",
      description: "Sistema inteligente de gestão de estoque e prateleiras",
      language: "pt",
      timezone: selectedTimezone,
      maintenance: false
    },
    security: {
      sessionTimeout: 30,
      requireMFA: false,
      passwordPolicy: "strong",
      maxLoginAttempts: 5
    },
    notifications: {
      email: true,
      push: false,
      sms: false,
      auditAlerts: true,
      systemUpdates: true
    },
    performance: {
      cacheEnabled: true,
      compressionEnabled: true,
      analyticsEnabled: true,
      debugMode: false
    }
  })

  // Sincronizar o fuso horário do settings com o selectedTimezone do hook
  const updateSettingsTimezone = (newTimezone: string) => {
    setSettings(prev => ({
      ...prev,
      platform: {
        ...prev.platform,
        timezone: newTimezone
      }
    }))
    setSelectedTimezone(newTimezone)
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simula delay de salvamento
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSaving(false)
    console.log("Configurações salvas:", settings)
  }

  const updateSetting = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }))
    
    // Atualizar o fuso horário no hook quando alterado
    if (section === 'platform' && key === 'timezone') {
      setSelectedTimezone(value)
    }
  }

  const getStatusBadge = (enabled: boolean) => (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${
      enabled 
        ? "border-transparent bg-primary text-primary-foreground hover:bg-primary/80" 
        : "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80"
    }`}>
      {enabled ? "Ativo" : "Inativo"}
    </span>
  )

  const selectedTimezoneInfo = getSelectedTimezoneInfo()

  return (
    <div className="space-y-6">
      {/* Configurações da Plataforma */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <CardTitle>Configurações da Plataforma</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Nome da Plataforma</Label>
              <Input
                id="platform-name"
                value={settings.platform.name}
                onChange={(e) => updateSetting('platform', 'name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-language">Idioma Padrão</Label>
              <Select 
                value={settings.platform.language} 
                onValueChange={(value) => updateSetting('platform', 'language', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt">Português</SelectItem>
                  <SelectItem value="en">Inglês</SelectItem>
                  <SelectItem value="es">Espanhol</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="platform-description">Descrição</Label>
            <Textarea
              id="platform-description"
              value={settings.platform.description}
              onChange={(e) => updateSetting('platform', 'description', e.target.value)}
              rows={3}
            />
          </div>

          {/* Configuração de Fuso Horário */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Fuso Horário do Sistema</Label>
                <p className="text-sm text-muted-foreground">
                  Hora atual: <span className="font-mono">{getCurrentTimezoneTime()}</span>
                </p>
                {selectedTimezoneInfo && (
                  <p className="text-xs text-muted-foreground">
                    {selectedTimezoneInfo.country && `${selectedTimezoneInfo.country} • `}
                    Offset: {selectedTimezoneInfo.offset}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadAllTimezones}
                  disabled={isLoadingTimezones}
                >
                  {isLoadingTimezones ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Card de informações do fuso horário */}
            <TimezoneInfoCard 
              timezoneInfo={selectedTimezoneInfo}
              currentTime={getCurrentTimezoneTime()}
              mode={timezoneMode}
            />

            {/* Seletor de modo de fuso horário */}
            <Tabs value={timezoneMode} onValueChange={(value) => setTimezoneMode(value as any)}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="europe" className="flex items-center gap-2">
                  <MapPin className="h-3 w-3" />
                  Europa
                </TabsTrigger>
                <TabsTrigger value="brazil" className="flex items-center gap-2">
                  <MapPin className="h-3 w-3" />
                  Brasil
                </TabsTrigger>
                <TabsTrigger value="all" className="flex items-center gap-2">
                  <Globe className="h-3 w-3" />
                  Todos
                </TabsTrigger>
              </TabsList>

              <TabsContent value={timezoneMode} className="mt-4">
                <div className="space-y-2">
                  <Label htmlFor="platform-timezone">Selecionar Fuso Horário</Label>
                  <Select 
                    value={selectedTimezone} 
                    onValueChange={updateSettingsTimezone}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {timezoneMode === 'all' && isLoadingTimezones && (
                        <div className="flex items-center justify-center p-4">
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          Carregando fusos horários...
                        </div>
                      )}
                      {getTimezonesForMode().map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            <span>{tz.label}</span>
                            {tz.country && (
                              <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
                                {tz.country}
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Modo de Manutenção</Label>
              <p className="text-sm text-muted-foreground">
                Bloqueia acesso temporariamente
              </p>
            </div>
            <Switch
              checked={settings.platform.maintenance}
              onCheckedChange={(checked) => updateSetting('platform', 'maintenance', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Segurança */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <CardTitle>Segurança</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="session-timeout">Timeout da Sessão (minutos)</Label>
              <Select 
                value={settings.security.sessionTimeout.toString()} 
                onValueChange={(value) => updateSetting('security', 'sessionTimeout', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutos</SelectItem>
                  <SelectItem value="30">30 minutos</SelectItem>
                  <SelectItem value="60">1 hora</SelectItem>
                  <SelectItem value="120">2 horas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-policy">Política de Senha</Label>
              <Select 
                value={settings.security.passwordPolicy} 
                onValueChange={(value) => updateSetting('security', 'passwordPolicy', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Básica</SelectItem>
                  <SelectItem value="strong">Forte</SelectItem>
                  <SelectItem value="very-strong">Muito Forte</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Autenticação Multi-Fator</Label>
              <p className="text-sm text-muted-foreground">
                Requer código adicional para login
              </p>
            </div>
            <Switch
              checked={settings.security.requireMFA}
              onCheckedChange={(checked) => updateSetting('security', 'requireMFA', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Notificações */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <CardTitle>Notificações</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações por Email</Label>
                <p className="text-sm text-muted-foreground">Alertas e relatórios</p>
              </div>
              <Switch
                checked={settings.notifications.email}
                onCheckedChange={(checked) => updateSetting('notifications', 'email', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações Push</Label>
                <p className="text-sm text-muted-foreground">Alertas em tempo real</p>
              </div>
              <Switch
                checked={settings.notifications.push}
                onCheckedChange={(checked) => updateSetting('notifications', 'push', checked)}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertas de Auditoria</Label>
                <p className="text-sm text-muted-foreground">Atividades suspeitas</p>
              </div>
              <Switch
                checked={settings.notifications.auditAlerts}
                onCheckedChange={(checked) => updateSetting('notifications', 'auditAlerts', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Atualizações do Sistema</Label>
                <p className="text-sm text-muted-foreground">Novidades e correções</p>
              </div>
              <Switch
                checked={settings.notifications.systemUpdates}
                onCheckedChange={(checked) => updateSetting('notifications', 'systemUpdates', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Performance */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            <CardTitle>Performance</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Cache Habilitado</Label>
                <p className="text-sm text-muted-foreground">Melhora velocidade</p>
              </div>
              <Switch
                checked={settings.performance.cacheEnabled}
                onCheckedChange={(checked) => updateSetting('performance', 'cacheEnabled', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Compressão</Label>
                <p className="text-sm text-muted-foreground">Reduz uso de banda</p>
              </div>
              <Switch
                checked={settings.performance.compressionEnabled}
                onCheckedChange={(checked) => updateSetting('performance', 'compressionEnabled', checked)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Analytics</Label>
                <p className="text-sm text-muted-foreground">Coleta dados de uso</p>
              </div>
              <Switch
                checked={settings.performance.analyticsEnabled}
                onCheckedChange={(checked) => updateSetting('performance', 'analyticsEnabled', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Modo Debug</Label>
                <p className="text-sm text-muted-foreground">Logs detalhados</p>
              </div>
              <Switch
                checked={settings.performance.debugMode}
                onCheckedChange={(checked) => updateSetting('performance', 'debugMode', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botão Salvar */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving} className="min-w-[120px]">
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Salvar
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

export default SettingsTab 