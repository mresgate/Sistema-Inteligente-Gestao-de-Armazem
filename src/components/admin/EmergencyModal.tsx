import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Loader2, AlertTriangle, Send, Users, User, Bell } from "lucide-react"
import { mockAdminCompanies } from "@/data/mockAdminData"

interface EmergencyModalProps {
  isOpen: boolean
  onClose: () => void
}

const EmergencyModal = ({ isOpen, onClose }: EmergencyModalProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const [messageType, setMessageType] = useState<'all' | 'specific'>('all')
  const [selectedCompany, setSelectedCompany] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSendMessage = async () => {
    if (!subject.trim() || !message.trim()) {
      alert('Por favor, preencha o assunto e a mensagem')
      return
    }

    if (messageType === 'specific' && !selectedCompany) {
      alert('Por favor, selecione uma empresa')
      return
    }

    setIsLoading(true)

    try {
      // Simula envio da mensagem
      await new Promise(resolve => setTimeout(resolve, 2000))

      const messageData = {
        type: messageType,
        company: messageType === 'specific' ? selectedCompany : 'Todas',
        priority,
        subject,
        message,
        timestamp: new Date().toISOString(),
        recipients: messageType === 'all' 
          ? mockAdminCompanies.filter(c => c.active).length 
          : 1
      }

      console.log('Mensagem de emergência enviada:', messageData)

      // Limpar formulário
      setSubject('')
      setMessage('')
      setSelectedCompany('')
      setPriority('medium')

      // Fechar modal
      onClose()

      // Mostrar confirmação
      alert(`Mensagem enviada com sucesso para ${messageData.recipients} destinatário(s)!`)

    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      alert('Erro ao enviar mensagem. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPriorityBadge = (priority: string) => {
    const variants = {
      low: "secondary",
      medium: "default",
      high: "destructive",
      critical: "destructive"
    } as const

    const colors = {
      low: "text-blue-600",
      medium: "text-orange-600",
      high: "text-red-600",
      critical: "text-red-800"
    }

    return (
      <Badge variant={variants[priority as keyof typeof variants]} className={colors[priority as keyof typeof colors]}>
        {priority === 'low' && 'Baixa'}
        {priority === 'medium' && 'Média'}
        {priority === 'high' && 'Alta'}
        {priority === 'critical' && 'Crítica'}
      </Badge>
    )
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'low':
        return <Bell className="h-4 w-4 text-blue-600" />
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-800" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Mensagem de Emergência
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tipo de Mensagem */}
          <div className="space-y-3">
            <Label>Tipo de Envio</Label>
            <div className="flex gap-4">
              <Button
                variant={messageType === 'all' ? 'default' : 'outline'}
                onClick={() => setMessageType('all')}
                className="flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                Todos os Clientes
              </Button>
              <Button
                variant={messageType === 'specific' ? 'default' : 'outline'}
                onClick={() => setMessageType('specific')}
                className="flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                Cliente Específico
              </Button>
            </div>
          </div>

          {/* Seleção de Empresa (se específico) */}
          {messageType === 'specific' && (
            <div className="space-y-2">
              <Label htmlFor="company-select">Selecionar Empresa</Label>
              <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                <SelectTrigger>
                  <SelectValue placeholder="Escolha uma empresa" />
                </SelectTrigger>
                <SelectContent>
                  {mockAdminCompanies
                    .filter(company => company.active)
                    .map(company => (
                      <SelectItem key={company.id} value={company.id}>
                        {company.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Prioridade */}
          <div className="space-y-2">
            <Label htmlFor="priority-select">Prioridade</Label>
            <Select value={priority} onValueChange={(value: any) => setPriority(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-blue-600" />
                    Baixa
                  </div>
                </SelectItem>
                <SelectItem value="medium">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    Média
                  </div>
                </SelectItem>
                <SelectItem value="high">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    Alta
                  </div>
                </SelectItem>
                <SelectItem value="critical">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-800" />
                    Crítica
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Assunto */}
          <div className="space-y-2">
            <Label htmlFor="subject">Assunto</Label>
            <Input
              id="subject"
              placeholder="Digite o assunto da mensagem"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={priority === 'critical' ? 'border-red-500 focus:border-red-500' : ''}
            />
          </div>

          {/* Mensagem */}
          <div className="space-y-2">
            <Label htmlFor="message">Mensagem</Label>
            <Textarea
              id="message"
              placeholder="Digite sua mensagem de emergência..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className={priority === 'critical' ? 'border-red-500 focus:border-red-500' : ''}
            />
          </div>

          {/* Resumo */}
          <div className="p-4 bg-muted/50 rounded-lg space-y-2">
            <h4 className="font-medium">Resumo da Mensagem</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Destinatários:</span>
                <span className="ml-2 font-medium">
                  {messageType === 'all' 
                    ? `${mockAdminCompanies.filter(c => c.active).length} empresas ativas`
                    : mockAdminCompanies.find(c => c.id === selectedCompany)?.name || 'Nenhuma selecionada'
                  }
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Prioridade:</span>
                <span className="ml-2">{getPriorityBadge(priority)}</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSendMessage} 
            disabled={isLoading || !subject.trim() || !message.trim()}
            className="bg-red-600 hover:bg-red-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Enviar Mensagem
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default EmergencyModal 