import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Loader2, Search, Edit, Eye, Shield, User } from "lucide-react"
import { AdminUser } from "@/data/mockAdminData"
import { useState, useEffect } from "react"

interface UsersTabProps {
  users: AdminUser[] | undefined
  isLoading: boolean
}

const UsersTab = ({ users, isLoading }: UsersTabProps) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)
  const [modalType, setModalType] = useState<null | 'view' | 'edit' | 'toggle'> (null)
  const [editForm, setEditForm] = useState<{name: string, email: string, companyName: string, role: string}>({name: '', email: '', companyName: '', role: 'user'})
  const [editError, setEditError] = useState<string | null>(null)
  const [editLoading, setEditLoading] = useState(false)
  const [userList, setUserList] = useState<AdminUser[]>(users || [])
  const [newModalOpen, setNewModalOpen] = useState(false)
  const [newForm, setNewForm] = useState<{name: string, email: string, companyName: string, role: string}>({name: '', email: '', companyName: '', role: 'user'})
  const [newError, setNewError] = useState<string | null>(null)
  const [newLoading, setNewLoading] = useState(false)

  useEffect(() => {
    if (users) setUserList(users)
  }, [users])

  const getRoleBadge = (role: string) => (
    <Badge variant={role === 'admin' ? "default" : "secondary"}>
      {role === 'admin' ? 'Administrador' : 'Usuário'}
    </Badge>
  )

  const getStatusBadge = (active: boolean) => (
    <Badge variant={active ? "default" : "destructive"}>
      {active ? "Ativo" : "Inativo"}
    </Badge>
  )

  const filteredUsers = users?.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEditUser = (user: AdminUser) => {
    setSelectedUser(user)
    setEditForm({ name: user.name, email: user.email, companyName: user.companyName, role: user.role })
    setEditError(null)
    setModalType('edit')
  }

  const handleViewUser = (user: AdminUser) => {
    setSelectedUser(user)
    setModalType('view')
  }

  const handleToggleUserStatus = (user: AdminUser) => {
    setSelectedUser(user)
    setModalType('toggle')
  }

  const closeModal = () => {
    setSelectedUser(null)
    setModalType(null)
  }

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setEditForm(prev => ({ ...prev, [name]: value }))
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEditError(null)
    if (!editForm.name.trim() || !editForm.email.trim() || !editForm.companyName.trim()) {
      setEditError('Todos os campos são obrigatórios.')
      return
    }
    setEditLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert('Usuário atualizado (mock)!')
    setEditLoading(false)
    closeModal()
  }

  const handleToggleStatusConfirm = async () => {
    await new Promise(resolve => setTimeout(resolve, 800))
    alert('Status do usuário alterado (mock)!')
    closeModal()
  }

  const handleNewInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setNewForm(prev => ({ ...prev, [name]: value }))
  }

  const handleNewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewError(null)
    if (!newForm.name.trim() || !newForm.email.trim() || !newForm.companyName.trim()) {
      setNewError('Todos os campos são obrigatórios.')
      return
    }
    setNewLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1200))
    const newUser: AdminUser = {
      id: Math.random().toString(36).slice(2),
      name: newForm.name,
      email: newForm.email,
      companyName: newForm.companyName,
      role: newForm.role,
      active: true,
      nif: Math.floor(Math.random() * 900000000 + 100000000).toString(), // NIF mock
    }
    setUserList(prev => [newUser, ...prev])
    setNewLoading(false)
    setNewModalOpen(false)
    setNewForm({name: '', email: '', companyName: '', role: 'user'})
    alert('Usuário criado (mock)!')
  }

  const stats = {
    total: users?.length || 0,
    active: users?.filter(u => u.active).length || 0,
    inactive: users?.filter(u => !u.active).length || 0,
    admins: users?.filter(u => u.role === 'admin').length || 0,
    regularUsers: users?.filter(u => u.role === 'user').length || 0
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Usuários do Sistema</CardTitle>
          <Button variant="outline" size="sm" onClick={() => setNewModalOpen(true)}>
            + Novo Usuário
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Estatísticas */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.active}</div>
                <div className="text-xs text-muted-foreground">Ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{stats.inactive}</div>
                <div className="text-xs text-muted-foreground">Inativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.admins}</div>
                <div className="text-xs text-muted-foreground">Admins</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">{stats.regularUsers}</div>
                <div className="text-xs text-muted-foreground">Usuários</div>
              </div>
            </div>

            {/* Busca */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, email ou empresa..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Perfil</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userList.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="font-mono text-sm">{user.email}</TableCell>
                    <TableCell>{user.companyName}</TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell>{getStatusBadge(user.active)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewUser(user)}
                          className="cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditUser(user)}
                          className="cursor-pointer"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleUserStatus(user)}
                          className={user.active ? "text-orange-600 cursor-pointer" : "text-green-600 cursor-pointer"}
                        >
                          {user.active ? <User className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        {/* Modais */}
        {modalType === 'view' && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-background rounded-lg p-6 min-w-[320px] max-w-[90vw] shadow-xl">
              <h2 className="text-lg font-bold mb-2">Visualizar Usuário</h2>
              <div className="mb-4 space-y-1">
                <div><b>Nome:</b> {selectedUser.name}</div>
                <div><b>Email:</b> {selectedUser.email}</div>
                <div><b>Empresa:</b> {selectedUser.companyName}</div>
                <div><b>Perfil:</b> {selectedUser.role === 'admin' ? 'Administrador' : 'Usuário'}</div>
                <div><b>Status:</b> {selectedUser.active ? 'Ativo' : 'Inativo'}</div>
              </div>
              <Button onClick={closeModal}>Fechar</Button>
            </div>
          </div>
        )}
        {modalType === 'edit' && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-background rounded-lg p-6 min-w-[320px] max-w-[90vw] shadow-xl">
              <h2 className="text-lg font-bold mb-2">Editar Usuário</h2>
              <form className="space-y-4" onSubmit={handleEditSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-1">Nome</label>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Empresa</label>
                  <input
                    type="text"
                    name="companyName"
                    value={editForm.companyName}
                    onChange={handleEditInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Perfil</label>
                  <select
                    name="role"
                    value={editForm.role}
                    onChange={handleEditInputChange}
                    className="w-full border rounded px-2 py-1"
                  >
                    <option value="admin">Administrador</option>
                    <option value="user">Usuário</option>
                  </select>
                </div>
                {editError && <div className="text-destructive text-sm">{editError}</div>}
                <div className="flex gap-2 mt-2">
                  <Button type="button" variant="outline" onClick={closeModal} disabled={editLoading}>Cancelar</Button>
                  <Button type="submit" disabled={editLoading}>
                    {editLoading ? 'Salvando...' : 'Salvar'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
        {modalType === 'toggle' && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-background rounded-lg p-6 min-w-[320px] max-w-[90vw] shadow-xl">
              <h2 className="text-lg font-bold mb-2">{selectedUser.active ? 'Desativar' : 'Ativar'} Usuário</h2>
              <div className="mb-4">Tem certeza que deseja {selectedUser.active ? 'desativar' : 'ativar'} o usuário <b>{selectedUser.name}</b>?</div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={closeModal}>Cancelar</Button>
                <Button variant={selectedUser.active ? 'destructive' : 'default'} onClick={handleToggleStatusConfirm}>
                  {selectedUser.active ? 'Desativar' : 'Ativar'}
                </Button>
              </div>
            </div>
          </div>
        )}
        {/* Modal Novo Usuário */}
        {newModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-background rounded-lg p-6 min-w-[320px] max-w-[90vw] shadow-xl">
              <h2 className="text-lg font-bold mb-2">Novo Usuário</h2>
              <form className="space-y-4" onSubmit={handleNewSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-1">Nome</label>
                  <input
                    type="text"
                    name="name"
                    value={newForm.name}
                    onChange={handleNewInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={newForm.email}
                    onChange={handleNewInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Empresa</label>
                  <input
                    type="text"
                    name="companyName"
                    value={newForm.companyName}
                    onChange={handleNewInputChange}
                    className="w-full border rounded px-2 py-1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Perfil</label>
                  <select
                    name="role"
                    value={newForm.role}
                    onChange={handleNewInputChange}
                    className="w-full border rounded px-2 py-1"
                  >
                    <option value="admin">Administrador</option>
                    <option value="user">Usuário</option>
                  </select>
                </div>
                {newError && <div className="text-destructive text-sm">{newError}</div>}
                <div className="flex gap-2 mt-2">
                  <Button type="button" variant="outline" onClick={() => setNewModalOpen(false)} disabled={newLoading}>Cancelar</Button>
                  <Button type="submit" disabled={newLoading}>
                    {newLoading ? 'Criando...' : 'Criar'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default UsersTab 