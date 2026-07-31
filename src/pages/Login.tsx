import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import useAuthStore from '@/stores/auth'
import { useToast } from '@/hooks/use-toast'

const schema = z.object({
  email: z.string().email('E-mail inválido.'),
  password: z.string().min(1, 'Informe sua senha.'),
})
type FormValues = z.infer<typeof schema>

export default function Login() {
  const { login, requestPasswordReset } = useAuthStore()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [resetOpen, setResetOpen] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetLoading, setResetLoading] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data: FormValues) => {
    const result = await login(data.email, data.password)
    if (result.success) {
      toast({ title: 'Bem-vindo!', description: 'Login realizado com sucesso.' })
      navigate('/painel')
    } else {
      const fe = result.fieldErrors || {}
      const keys = Object.keys(fe)
      if (keys.length > 0) {
        keys.forEach((field) => {
          form.setError(field as keyof FormValues, { message: fe[field] })
        })
      } else {
        toast({
          title: 'Erro',
          description: result.message || 'Falha ao entrar.',
          variant: 'destructive',
        })
      }
    }
  }

  const handleReset = async () => {
    setResetLoading(true)
    const result = await requestPasswordReset(resetEmail)
    setResetLoading(false)
    if (result.success) {
      toast({
        title: 'E-mail enviado',
        description: 'Verifique sua caixa de entrada para redefinir sua senha.',
      })
      setResetOpen(false)
      setResetEmail('')
    } else {
      toast({ title: 'Erro', description: result.message, variant: 'destructive' })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-4 max-w-md">
        <h1 className="text-3xl font-extrabold mb-2 text-center">Entrar</h1>
        <p className="text-muted-foreground text-center mb-8">Acesse sua conta Athus</p>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-mail</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Dialog open={resetOpen} onOpenChange={setResetOpen}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="text-sm text-primary underline text-right w-full"
                  >
                    Esqueci minha senha
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Recuperar senha</DialogTitle>
                    <DialogDescription>
                      Informe seu e-mail para receber instruções de recuperação.
                    </DialogDescription>
                  </DialogHeader>
                  <Input
                    type="email"
                    placeholder="Seu e-mail"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                  />
                  <Button onClick={handleReset} disabled={resetLoading || !resetEmail}>
                    {resetLoading ? 'Enviando...' : 'Enviar'}
                  </Button>
                </DialogContent>
              </Dialog>
              <Button type="submit" className="w-full h-12" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          </Form>
          <p className="text-sm text-center mt-6 text-muted-foreground">
            Não tem conta?{' '}
            <Link to="/cadastro" className="text-primary underline">
              Cadastrar
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
