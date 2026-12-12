import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import supabase from '@/lib/supabase/client'
import useAuthStore from '@/stores/auth'

/** Página aberta pelo link de "esqueci minha senha" enviado pelo Supabase. */
export default function ResetPassword() {
  const { updatePassword } = useAuthStore()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) setReady(true)
    })
    supabase.auth.getSession().then(({ data: s }) => s.session && setReady(true))
    return () => data.subscription.unsubscribe()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 8) {
      toast({ title: 'Erro', description: 'A senha deve ter pelo menos 8 caracteres.', variant: 'destructive' })
      return
    }
    if (password !== confirm) {
      toast({ title: 'Erro', description: 'As senhas não conferem.', variant: 'destructive' })
      return
    }
    setSaving(true)
    const result = await updatePassword(password)
    setSaving(false)
    if (result.success) {
      toast({ title: 'Senha alterada', description: 'Sua nova senha já está valendo.' })
      navigate('/painel')
    } else {
      toast({ title: 'Erro', description: result.message, variant: 'destructive' })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-4 max-w-md">
        <h1 className="text-3xl font-extrabold mb-2 text-center">Redefinir senha</h1>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border mt-6">
          {ready ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Nova senha</label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Confirme a nova senha</label>
                <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="mt-1" />
              </div>
              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? 'Salvando...' : 'Salvar nova senha'}
              </Button>
            </form>
          ) : (
            <p className="text-center text-muted-foreground">
              Abra esta página pelo link enviado ao seu e-mail. Se o link expirou, peça um novo na tela de login.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
