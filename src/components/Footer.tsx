import { Link, useLocation } from 'react-router-dom'
import { Instagram, Linkedin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { pillarsData, servicesData } from '@/lib/data'
import { useCookieConsent } from '@/components/CookieProvider'
import athusLogoImg from '@/assets/logo-athus_branco-0a21f.jpeg'

const customConsulting = servicesData.find((s) => s.id === 'consultoria-customizada')

export function Footer() {
  const { toast } = useToast()
  const { openPreferences } = useCookieConsent()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast({
      title: 'Inscrição realizada!',
      description: 'Você passará a receber nossos conteúdos exclusivos.',
    })
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t-8 border-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <img
              src={athusLogoImg}
              alt="Athus"
              className="h-16 md:h-20 w-auto object-contain invert"
            />
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Especialistas em transformar a gestão financeira de instituições de saúde, garantindo
              previsibilidade, redução de custos e crescimento sustentável.
            </p>
            <div className="text-gray-400 text-xs space-y-1">
              <p className="font-semibold text-white">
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
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 tracking-wide">Links Rápidos</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Início
                </Link>
              </li>
              <li>
                <a
                  href={isHome ? '#diferenciais' : '/#diferenciais'}
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Nossos Diferenciais
                </a>
              </li>
              <li>
                <a
                  href={isHome ? '#publico-alvo' : '/#publico-alvo'}
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Para Quem É
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Fale Conosco
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 tracking-wide">Nossos Serviços</h4>
            <ul className="space-y-4">
              {pillarsData.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/solucoes/${p.id}`}
                    className="text-gray-400 hover:text-white font-medium transition-colors"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
              {customConsulting && (
                <li>
                  <Link
                    to={`/servicos/${customConsulting.id}`}
                    className="text-gray-400 hover:text-white font-medium transition-colors"
                  >
                    {customConsulting.title}
                  </Link>
                </li>
              )}
            </ul>
            <h4 className="text-xl font-bold mb-4 mt-8 tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/politica-de-privacidade"
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-de-cookies"
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  to="/termos-de-uso"
                  className="text-gray-400 hover:text-white font-medium transition-colors"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <button
                  onClick={openPreferences}
                  className="text-gray-400 hover:text-white font-medium transition-colors text-left"
                >
                  Preferências de Cookies
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 tracking-wide">Receba Conteúdo</h4>
            <p className="text-gray-400 text-sm mb-6 font-medium">
              Inscreva-se para receber insights de alto nível sobre gestão em saúde.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12 rounded-md focus-visible:ring-primary focus-visible:border-primary"
              />
              <Button
                type="submit"
                className="w-full h-12 rounded-md font-bold text-white bg-primary hover:bg-primary/90 flex items-center justify-center group"
              >
                <span>Inscrever agora</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-xs text-gray-500 leading-relaxed">
                Ao inscrever-se, você concorda com nossa{' '}
                <Link to="/politica-de-privacidade" className="underline hover:text-white">
                  Política de Privacidade
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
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
