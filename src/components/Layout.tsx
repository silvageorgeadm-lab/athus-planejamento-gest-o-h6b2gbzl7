import { Link, Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, Instagram, Linkedin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { servicesData } from '@/lib/data'
import athusLogoImg from '@/assets/logo-athus_branco-0a21f.jpeg'

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const { toast } = useToast()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast({
      title: 'Inscrição realizada!',
      description: 'Você passará a receber nossos conteúdos exclusivos.',
    })
    ;(e.target as HTMLFormElement).reset()
  }

  const NavLinks = () => (
    <>
      <Link to="/" onClick={() => setIsSheetOpen(false)} className="nav-link">
        Início
      </Link>
      <a
        href={isHome ? '#servicos' : '/#servicos'}
        onClick={() => setIsSheetOpen(false)}
        className="nav-link"
      >
        Serviços
      </a>
      <a
        href={isHome ? '#diferenciais' : '/#diferenciais'}
        onClick={() => setIsSheetOpen(false)}
        className="nav-link"
      >
        Diferenciais
      </a>
      <a
        href={isHome ? '#publico-alvo' : '/#publico-alvo'}
        onClick={() => setIsSheetOpen(false)}
        className="nav-link"
      >
        Público-Alvo
      </a>
    </>
  )

  return (
    <div className="flex flex-col min-h-screen">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass-header py-2 shadow-sm' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity">
            <img
              src={athusLogoImg}
              alt="Athus"
              className="h-10 md:h-12 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="rounded-full shadow-md hover:shadow-lg transition-all hover:scale-105"
            >
              <a href="#contato">Agendar Diagnóstico</a>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col pt-12">
                <nav className="flex flex-col space-y-6 text-lg">
                  <NavLinks />
                  <div className="pt-6 mt-6 border-t border-border">
                    <Button asChild className="w-full">
                      <a href="#contato" onClick={() => setIsSheetOpen(false)}>
                        Agendar Diagnóstico
                      </a>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24 md:pt-28">
        <Outlet />
      </main>

      <footer className="bg-black text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <img
                src={athusLogoImg}
                alt="Athus"
                className="h-12 md:h-16 w-auto object-contain invert mb-6"
              />
              <p className="text-gray-400 text-sm leading-relaxed">
                Especialistas em transformar a gestão financeira de instituições de saúde,
                garantindo previsibilidade, redução de custos e crescimento sustentável.
              </p>
              <div className="flex space-x-4 pt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Links Rápidos</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Início
                  </Link>
                </li>
                <li>
                  <a
                    href={isHome ? '#diferenciais' : '/#diferenciais'}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Nossos Diferenciais
                  </a>
                </li>
                <li>
                  <a
                    href={isHome ? '#publico-alvo' : '/#publico-alvo'}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Para Quem É
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Fale Conosco
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Nossos Serviços</h4>
              <ul className="space-y-3">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/servicos/${service.id}`}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Receba Conteúdo Exclusivo</h4>
              <p className="text-gray-400 text-sm mb-4">
                Inscreva-se para receber insights sobre gestão em saúde.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-white/30"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full flex items-center justify-between group"
                >
                  <span>Inscrever</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 mt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>
              © {new Date().getFullYear()} Athus Planejamento e Gestão de Resultados. Todos os
              direitos reservados.
            </p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
