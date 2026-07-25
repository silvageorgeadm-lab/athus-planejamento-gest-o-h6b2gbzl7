import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import useAuthStore from '@/stores/auth'
import { Download, Edit, Trash2, LogOut } from 'lucide-react'

export default function Dashboard() {
  const { user, logout, updateProfile, requestDeletion, exportData } = useAuthStore()
  const { toast } = useToast()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [company, setCompany] = useState(user?.company || '')

  if (!user) return <Navigate to="/login" replace />

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meus-dados-athus.json'
    a.click()
    URL.revokeObjectURL(url)
    toast({ title: 'Dados exportados', description: 'Seus dados foram baixados.' })
  }

  const handleSave = () => {
    updateProfile({ name, email, company })
    setEditing(false)
    toast({ title: 'Dados atualizados', description: 'Suas informações foram corrigidas.' })
  }

  const handleDelete = () => {
    if (confirm('Tem certeza? Esta ação não pode ser desfeita.')) {
      requestDeletion()
      toast({ title: 'Exclusão solicitada', description: 'Sua conta será excluída.' })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold">Meu Painel</h1>
          <Button variant="outline" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Dados da Conta</h2>
            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nome</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">E-mail</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Empresa</label>
                  <Input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="flex gap-3">
                  <Button onClick={handleSave}>Salvar</Button>
                  <Button variant="outline" onClick={() => setEditing(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Nome:</dt>
                  <dd className="font-medium">{user.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">E-mail:</dt>
                  <dd className="font-medium">{user.email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Empresa:</dt>
                  <dd className="font-medium">{user.company || '—'}</dd>
                </div>
              </dl>
            )}
          </div>
          <hr className="border-border" />
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Gerenciar Dados</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" onClick={handleExport} className="flex-1">
                <Download className="mr-2 h-4 w-4" /> Exportar meus dados
              </Button>
              {!editing && (
                <Button variant="outline" onClick={() => setEditing(true)} className="flex-1">
                  <Edit className="mr-2 h-4 w-4" /> Corrigir meus dados
                </Button>
              )}
              <Button variant="destructive" onClick={handleDelete} className="flex-1">
                <Trash2 className="mr-2 h-4 w-4" /> Solicitar exclusão
              </Button>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-6 text-center">
          Para exercer seus direitos sobre dados pessoais, consulte nossa{' '}
          <Link to="/politica-de-privacidade" className="text-primary underline">
            Política de Privacidade
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
