import { Link, Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, Instagram, Linkedin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { servicesData } from '@/lib/data'
import athusLogoImg from '@/assets/logo-athus_branco-0a21f.jpeg'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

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

  const DesktopNav = () => (
    <NavigationMenu>
      <NavigationMenuList className="space-x-2">
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to="/" className="text-base font-semibold">
              Início
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <a href={isHome ? '#servicos' : '/#servicos'} className="text-base font-semibold">
              Serviços
            </a>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <a
              href={isHome ? '#diferenciais' : '/#diferenciais'}
              className="text-base font-semibold"
            >
              Diferenciais
            </a>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <a
              href={isHome ? '#publico-alvo' : '/#publico-alvo'}
              className="text-base font-semibold"
            >
              Público-Alvo
            </a>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )

  const MobileNavLinks = () => (
    <>
      <Link
        to="/"
        onClick={() => setIsSheetOpen(false)}
        className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
      >
        Início
      </Link>
      <a
        href={isHome ? '#servicos' : '/#servicos'}
        onClick={() => setIsSheetOpen(false)}
        className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
      >
        Serviços
      </a>
      <a
        href={isHome ? '#diferenciais' : '/#diferenciais'}
        onClick={() => setIsSheetOpen(false)}
        className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
      >
        Diferenciais
      </a>
      <a
        href={isHome ? '#publico-alvo' : '/#publico-alvo'}
        onClick={() => setIsSheetOpen(false)}
        className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
      >
        Público-Alvo
      </a>
    </>
  )

  return (
    <div className="flex flex-col min-h-screen">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass-header py-3' : 'bg-white py-5 border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity shrink-0">
            <img
              src={athusLogoImg}
              alt="Athus"
              className="h-16 md:h-20 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          <nav className="hidden md:flex items-center">
            <DesktopNav />
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              size="lg"
              className="rounded-md font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
            >
              <a href="#contato">Agendar Diagnóstico</a>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="border-border">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col pt-12">
                <nav className="flex flex-col mt-8">
                  <MobileNavLinks />
                  <div className="pt-8">
                    <Button asChild size="lg" className="w-full text-lg rounded-md font-bold">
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

      <main className="flex-grow pt-[104px] md:pt-[120px]">
        <Outlet />
      </main>

      <WhatsAppButton />

      <footer className="bg-black text-white pt-20 pb-10 border-t-8 border-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <img
                src={athusLogoImg}
                alt="Athus"
                className="h-16 md:h-20 w-auto object-contain invert"
              />
              <p className="text-gray-400 text-sm leading-relaxed font-medium">
                Especialistas em transformar a gestão financeira de instituições de saúde,
                garantindo previsibilidade, redução de custos e crescimento sustentável.
              </p>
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
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/servicos/${service.id}`}
                      className="text-gray-400 hover:text-white font-medium transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6 tracking-wide">Receba Conteúdo</h4>
              <p className="text-gray-400 text-sm mb-6 font-medium">
                Inscreva-se para receber insights de alto nível sobre gestão em saúde.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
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
              </form>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
            <p>
              © {new Date().getFullYear()} Athus Planejamento e Gestão de Resultados. Todos os
              direitos reservados.
            </p>
            <div className="mt-4 md:mt-0 space-x-6">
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
