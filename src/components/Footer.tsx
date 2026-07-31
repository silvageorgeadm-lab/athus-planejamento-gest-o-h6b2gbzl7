import { Link, useLocation } from 'react-router-dom'
import { Instagram, Linkedin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { pillarsData, servicesData } from '@/lib/data'
import { useCookieConsent } from '@/components/CookieProvider'
import { subscribe } from '@/services/subscribers'
import { extractFieldErrors, getErrorMessage } from '@/lib/pocketbase/errors'
import athusLogoWhite from '@/assets/athus-logo-branco-37c2c.svg'

const customConsulting = servicesData.find((s) => s.id === 'consultoria-customizada')

export function Footer() {
  const { toast } = useToast()
  const { openPreferences } = useCookieConsent()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement
    const email = emailInput?.value
    if (!email) return
    try {
      await subscribe(email)
      toast({
        title: 'Inscrição realizada!',
        description: 'Você passará a receber nossos conteúdos exclusivos.',
      })
      form.reset()
    } catch (err) {
      const fe = extractFieldErrors(err)
      toast({
        title: 'Erro',
        description: fe.email ? 'E-mail já cadastrado.' : getErrorMessage(err),
        variant: 'destructive',
      })
    }
  }

  return (
    <footer className="border-t-4 border-primary bg-ink pb-10 pt-20 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <img
              src={athusLogoWhite}
              alt="Athus - Planejamento e Gestão de Resultados"
              className="h-12 w-auto object-contain md:h-14"
            />
            <p className="text-sm leading-relaxed text-white/60">
              Especialistas em transformar a gestão financeira de instituições de saúde, garantindo
              previsibilidade, redução de custos e crescimento sustentável.
            </p>
            <div className="space-y-1 text-xs text-white/50">
              <p className="font-semibold text-white/90">
                Athus Planejamento e Gestão de Resultados Ltda.
              </p>
              <p>CNPJ: 12.218.130/0001-84</p>
              <p>Av. Portugal, Nº 1148, Sala C 2501, Setor Marista</p>
              <p>CEP 74150-030, Goiânia/GO</p>
              <p>E-mail: contato@athuspgr.com.br</p>
            </div>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-kicker text-peach">
              Links Rápidos
            </h4>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-sm text-white/60 transition-colors hover:text-white">
                  Início
                </Link>
              </li>
              <li>
                <a
                  href={isHome ? '#diferenciais' : '/#diferenciais'}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Nossos Diferenciais
                </a>
              </li>
              <li>
                <a
                  href={isHome ? '#publico-alvo' : '/#publico-alvo'}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Para Quem É
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Fale Conosco
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-kicker text-peach">
              Nossos Serviços
            </h4>
            <ul className="space-y-4">
              {pillarsData.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/solucoes/${p.id}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
              {customConsulting && (
                <li>
                  <Link
                    to={`/servicos/${customConsulting.id}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {customConsulting.title}
                  </Link>
                </li>
              )}
            </ul>
            <h4 className="mb-4 mt-10 text-xs font-semibold uppercase tracking-kicker text-peach">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/politica-de-privacidade"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-de-cookies"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  to="/termos-de-uso"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <button
                  onClick={openPreferences}
                  className="text-left text-sm text-white/60 transition-colors hover:text-white"
                >
                  Preferências de Cookies
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-kicker text-peach">
              Receba Conteúdo
            </h4>
            <p className="mb-6 text-sm leading-relaxed text-white/60">
              Inscreva-se para receber insights de alto nível sobre gestão em saúde.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                type="email"
                name="email"
                placeholder="Seu melhor e-mail"
                required
                className="h-12 rounded-full border-white/15 bg-white/5 px-5 text-white placeholder:text-white/40 focus-visible:border-peach focus-visible:ring-peach"
              />
              <Button
                type="submit"
                className="group flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-white shadow-navy hover:bg-primary/90"
              >
                <span>Inscrever agora</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-xs leading-relaxed text-white/40">
                Ao inscrever-se, você concorda com nossa{' '}
                <Link to="/politica-de-privacidade" className="underline hover:text-white">
                  Política de Privacidade
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} Athus Planejamento e Gestão de Resultados. Todos os
            direitos reservados.
          </p>
          <div className="mt-4 md:mt-0 space-x-6">
            <Link to="/politica-de-privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
