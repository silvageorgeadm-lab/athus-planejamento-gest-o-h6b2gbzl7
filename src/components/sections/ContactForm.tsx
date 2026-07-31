import { useState } from 'react'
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
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { createContactRequest } from '@/services/contact-requests'
import { extractFieldErrors, getErrorMessage } from '@/lib/pocketbase/errors'

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'E-mail inválido.' }),
  phone: z.string().min(10, { message: 'Telefone inválido.' }),
  institutionType: z.string().min(1, { message: 'Selecione o tipo de instituição.' }),
  message: z.string().min(10, { message: 'Mensagem deve ter pelo menos 10 caracteres.' }),
})

type ContactFormValues = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const { ref, isVisible } = useScrollAnimation(0.2)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      institutionType: '',
      message: '',
    },
  })

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true)
    try {
      await createContactRequest({
        name: data.name,
        email: data.email,
        phone: data.phone,
        institution_type: data.institutionType,
        message: data.message,
      })
      toast({
        title: 'Solicitação Enviada!',
        description: 'Em breve um de nossos especialistas entrará em contato.',
      })
      form.reset()
    } catch (err) {
      const fe = extractFieldErrors(err)
      const keys = Object.keys(fe)
      if (keys.length > 0) {
        keys.forEach((field) => {
          const formField = field === 'institution_type' ? 'institutionType' : field
          form.setError(formField as keyof ContactFormValues, { message: fe[field] })
        })
      } else {
        toast({
          title: 'Erro',
          description: getErrorMessage(err),
          variant: 'destructive',
        })
      }
    }
    setIsSubmitting(false)
  }

  return (
    <section id="contato" className="bg-secondary/40 py-24 lg:py-32">
      <div className="container mx-auto max-w-6xl px-4">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          <div>
            <p className="kicker mb-4">Fale com a Athus</p>
            <h2 className="text-display-sm md:text-display">
              Pronto para transformar seus resultados?
            </h2>
            <p className="mb-10 mt-6 text-lg leading-relaxed text-muted-foreground">
              Fale com um de nossos especialistas e descubra onde estão as oportunidades ocultas na
              sua instituição.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="font-display text-lg font-semibold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Preencha o formulário</h4>
                  <p className="text-sm text-muted-foreground">
                    Conte-nos um pouco sobre seu desafio atual.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="font-display text-lg font-semibold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Análise Preliminar</h4>
                  <p className="text-sm text-muted-foreground">
                    Nossa equipe avaliará seu perfil em até 24h.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="font-display text-lg font-semibold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Reunião de Diagnóstico</h4>
                  <p className="text-sm text-muted-foreground">
                    Sessão de 45min com um sócio-diretor para alinhar expectativas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-panel border border-border bg-white p-8 shadow-elevation md:p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome Completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Dr. João Silva" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mail Corporativo</FormLabel>
                        <FormControl>
                          <Input placeholder="joao@hospital.com.br" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefone / WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="(11) 99999-9999" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="institutionType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Instituição</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione uma opção" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="hospital">Hospital</SelectItem>
                          <SelectItem value="clinica">Clínica</SelectItem>
                          <SelectItem value="laboratorio">Laboratório</SelectItem>
                          <SelectItem value="operadora">Operadora de Saúde</SelectItem>
                          <SelectItem value="outros">Outros</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descreva seu principal desafio</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ex: Estamos com alto índice de glosas e dificuldade em gerenciar o fluxo de caixa..."
                          className="resize-none min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-full bg-primary text-base font-semibold text-white shadow-navy hover:bg-primary/90"
                >
                  {isSubmitting ? 'Enviando...' : 'Agendar diagnóstico'}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  )
}
