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
import { Checkbox } from '@/components/ui/checkbox'
import { PasswordStrength } from '@/components/PasswordStrength'
import useAuthStore from '@/stores/auth'
import { useToast } from '@/hooks/use-toast'

const schema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres.'),
  email: z.string().email('E-mail inválido.'),
  password: z
    .string()
    .refine(
      (pw) =>
        pw.length >= 8 &&
        /[A-Z]/.test(pw) &&
        /[a-z]/.test(pw) &&
        /[0-9]/.test(pw) &&
        /[^A-Za-z0-9]/.test(pw),
      'Senha não atende aos requisitos.',
    ),
  company: z.string().optional(),
  acceptTerms: z.boolean().refine((v) => v === true, 'Você deve aceitar os Termos de Uso.'),
  acceptPrivacy: z
    .boolean()
    .refine((v) => v === true, 'Você deve aceitar a Política de Privacidade.'),
})
type FormValues = z.infer<typeof schema>

export default function Register() {
  const { register } = useAuthStore()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [pw, setPw] = useState('')

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      company: '',
      acceptTerms: false,
      acceptPrivacy: false,
    },
  })

  const onSubmit = async (data: FormValues) => {
    const result = await register({
      name: data.name,
      email: data.email,
      password: data.password,
      company: data.company,
    })
    if (result.success && result.pendingConfirmation) {
      toast({
        title: 'Confirme seu e-mail',
        description: 'Enviamos um link de confirmação. Depois de confirmar, faça login.',
      })
      navigate('/login')
    } else if (result.success) {
      toast({ title: 'Cadastro realizado!', description: 'Bem-vindo à Athus.' })
      navigate('/painel')
    } else {
      const fe = result.fieldErrors || {}
      const keys = Object.keys(fe)
      if (keys.length > 0) {
        keys.forEach((field) => {
          form.setError(field as keyof FormValues, { message: fe[field] })
        })
      } else {
        toast({ title: 'Erro', description: result.message, variant: 'destructive' })
      }
    }
  }

  return (
    <section className="py-16 md:py-24 bg-background min-h-screen flex items-center">
      <div className="container mx-auto px-4 max-w-md">
        <h1 className="text-3xl font-extrabold mb-2 text-center">Criar Conta</h1>
        <p className="text-muted-foreground text-center mb-8">Acesse a área logada da Athus</p>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome completo *</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-mail *</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Empresa (opcional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>Senha *</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e)
                          setPw(e.target.value)
                        }}
                      />
                    </FormControl>
                    <PasswordStrength password={pw} />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="acceptTerms"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-start gap-2">
                      <Checkbox
                        checked={field.value === true}
                        onCheckedChange={(c) => field.onChange(c === true)}
                        className="mt-1"
                        id="terms"
                      />
                      <label htmlFor="terms" className="text-sm leading-relaxed">
                        Aceito os{' '}
                        <Link to="/termos-de-uso" className="text-primary underline">
                          Termos de Uso
                        </Link>
                      </label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="acceptPrivacy"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-start gap-2">
                      <Checkbox
                        checked={field.value === true}
                        onCheckedChange={(c) => field.onChange(c === true)}
                        className="mt-1"
                        id="privacy"
                      />
                      <label htmlFor="privacy" className="text-sm leading-relaxed">
                        Aceito a{' '}
                        <Link to="/politica-de-privacidade" className="text-primary underline">
                          Política de Privacidade
                        </Link>
                      </label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-12" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
              </Button>
            </form>
          </Form>
          <p className="text-sm text-center mt-6 text-muted-foreground">
            Já tem conta?{' '}
            <Link to="/login" className="text-primary underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
