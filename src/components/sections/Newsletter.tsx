import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'

export function Newsletter() {
  const { toast } = useToast()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    toast({
      title: 'Inscrição realizada',
      description: 'Você passará a receber nossos materiais sobre gestão em saúde.',
    })
    ;(event.target as HTMLFormElement).reset()
  }

  return (
    <section className="bg-background pb-24 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="panel-dark mesh-petrol shadow-panel px-6 py-14 sm:px-12 lg:px-16">
          <div
            className="wave-lines pointer-events-none absolute -right-20 top-0 h-full w-64 opacity-40"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="kicker-on-dark mb-4 flex items-center gap-2">
                <Mail className="h-4 w-4" /> Conteúdo Athus
              </p>
              <h2 className="text-display-sm text-white">
                Receba insights que mudam decisões na sua caixa de entrada
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                Análises práticas sobre custos hospitalares, orçamento e indicadores — escritas para
                quem decide. Sem propaganda, com cadência mensal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="lg:justify-self-end lg:w-full lg:max-w-md">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  name="email"
                  required
                  placeholder="Seu e-mail profissional"
                  aria-label="Seu e-mail profissional"
                  className="h-12 rounded-full border-white/20 bg-white/10 px-5 text-white placeholder:text-white/40 focus-visible:border-peach focus-visible:ring-peach"
                />
                <Button
                  type="submit"
                  className="group h-12 shrink-0 rounded-full bg-primary px-7 font-semibold text-white shadow-navy hover:bg-primary/90"
                >
                  Assinar
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/50">
                Ao assinar, você concorda com a nossa{' '}
                <Link to="/politica-de-privacidade" className="underline hover:text-white">
                  Política de Privacidade
                </Link>
                . Você pode cancelar quando quiser.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
