import { useState } from 'react'
import { Navigate, Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import useAuthStore from '@/stores/auth'
import pb from '@/lib/pocketbase/client'
import { Download, Edit, Trash2, LogOut, Loader2, User } from 'lucide-react'

export default function Dashboard() {
  const { user, loading, logout, updateProfile, requestDeletion, exportData } = useAuthStore()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [company, setCompany] = useState(user?.company || '')
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-background min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </section>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  const avatarUrl = user.avatar ? `${pb.baseURL}/api/files/users/${user.id}/${user.avatar}` : null

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatarFile(file)
      setAvatarPreview(URL.createObjectURL(file))
    }
  }

  const handleExport = async () => {
    const data = await exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meus-dados-athus.json'
    a.click()
    URL.revokeObjectURL(url)
    toast({ title: 'Dados exportados', description: 'Seus dados foram baixados.' })
  }

  const handleSave = async () => {
    setSaving(true)
    const result = await updateProfile({
      name,
      company,
      avatar: avatarFile || undefined,
    })
    setSaving(false)
    if (result.success) {
      setEditing(false)
      setAvatarFile(null)
      if (avatarPreview) URL.revokeObjectURL(avatarPreview)
      setAvatarPreview(null)
      toast({ title: 'Dados atualizados', description: 'Suas informações foram salvas.' })
    } else {
      toast({ title: 'Erro', description: result.message, variant: 'destructive' })
    }
  }

  const handleDelete = async () => {
    if (!confirm('Tem certeza? Esta ação não pode ser desfeita.')) return
    const result = await requestDeletion()
    if (result.success) {
      toast({ title: 'Conta excluída', description: 'Sua conta foi removida permanentemente.' })
      navigate('/')
    } else {
      toast({ title: 'Erro', description: result.message, variant: 'destructive' })
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <section className="py-16 md:py-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold">Meu Painel</h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Dados da Conta</h2>
            {editing ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 rounded-full overflow-hidden bg-muted flex items-center justify-center">
                    {avatarPreview || avatarUrl ? (
                      <img
                        src={avatarPreview || avatarUrl!}
                        alt="Avatar"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Foto de perfil</label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Nome</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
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
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? 'Salvando...' : 'Salvar'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditing(false)
                      setAvatarFile(null)
                      setAvatarPreview(null)
                    }}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-6">
                <div className="h-20 w-20 rounded-full overflow-hidden bg-muted flex items-center justify-center shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
                <dl className="space-y-2 text-sm flex-1">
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
              </div>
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
                  <Edit className="mr-2 h-4 w-4" /> Editar perfil
                </Button>
              )}
              <Button variant="destructive" onClick={handleDelete} className="flex-1">
                <Trash2 className="mr-2 h-4 w-4" /> Excluir conta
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
