import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AdminCompany } from "@/data/mockAdminData"
import { Calendar, Building2, Hash, CheckCircle, XCircle, Clock } from "lucide-react"

interface CompanyDetailsModalProps {
  company: AdminCompany | null
  onClose: () => void
  onEdit: () => void
}

const CompanyDetailsModal = ({ company, onClose, onEdit }: CompanyDetailsModalProps) => {
  if (!company) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-primary" />
              <div>
                <CardTitle className="text-xl">{company.name}</CardTitle>
                <p className="text-sm text-muted-foreground">Ficha da Empresa</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Status e Informações Principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">NIF</span>
                </div>
                <p className="text-lg font-mono">{company.nif}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  {company.active ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-sm font-medium text-muted-foreground">Status</span>
                </div>
                <Badge variant={company.active ? "default" : "destructive"}>
                  {company.active ? "Ativa" : "Inativa"}
                </Badge>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Data de Cadastro */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Data de Cadastro</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm">
                  {new Date(company.createdAt).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Informações Adicionais */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações Adicionais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">ID da Empresa:</span>
                  <p className="font-mono text-xs bg-muted p-2 rounded mt-1">{company.id}</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Tempo no Sistema:</span>
                  <p className="mt-1">
                    {Math.floor((Date.now() - new Date(company.createdAt).getTime()) / (1000 * 60 * 60 * 24))} dias
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ações */}
          <div className="flex gap-3 pt-4">
            <Button onClick={onEdit} className="flex-1">
              Editar Empresa
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Fechar
            </Button>
          </div>
        </CardContent>
      </div>
    </div>
  )
}

export default CompanyDetailsModal 