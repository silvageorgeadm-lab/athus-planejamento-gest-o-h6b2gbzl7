import { Link, Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Footer } from '@/components/Footer'
import { CookieBanner } from '@/components/CookieBanner'
import { SocialRail } from '@/components/SocialRail'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { pillarsData } from '@/lib/data'
import athusLogoWhite from '@/assets/athus-logo-branco-37c2c.svg'
import athusLogoBlack from '@/assets/athus-logo-preto-cdcd4.svg'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [{ label: 'Início', href: '/' }]
  const trailingNavLinks = [
    { label: 'Diferenciais', href: isHome ? '#diferenciais' : '/#diferenciais' },
    { label: 'Público-Alvo', href: isHome ? '#publico-alvo' : '/#publico-alvo' },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <CookieBanner />
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'glass-header py-3' : 'border-b border-transparent bg-white py-5'}`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity shrink-0">
            <img
              src={athusLogoBlack}
              alt="Athus - Planejamento e Gestão de Resultados"
              className="h-12 w-auto object-contain md:h-14"
            />
          </Link>
          <nav className="hidden md:flex items-center">
            <NavigationMenu>
              <NavigationMenuList className="space-x-2">
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link to={link.href} className="text-sm font-medium">
                        {link.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium">
                    Soluções
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[320px] gap-1 p-3">
                      {pillarsData.map((pillar) => (
                        <li key={pillar.id}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={`/solucoes/${pillar.id}`}
                              className="block rounded-md p-3 hover:bg-accent text-sm font-medium leading-snug"
                            >
                              {pillar.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                {trailingNavLinks.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <a href={link.href} className="text-sm font-medium">
                        {link.label}
                      </a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-primary/40 px-6 text-sm font-semibold text-primary hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              <Link to="/login">Área do cliente</Link>
            </Button>
            <Button
              asChild
              className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-navy transition-all hover:bg-primary/90"
            >
              <a href="#contato">Fale conosco</a>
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
                <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
                <SheetDescription className="sr-only">
                  Links de navegação principal da Athus
                </SheetDescription>
                <div className="pb-4 border-b border-border">
                  <Link to="/" onClick={() => setIsSheetOpen(false)}>
                    <img src={athusLogoBlack} alt="Athus" className="h-10 w-auto object-contain" />
                  </Link>
                </div>
                <nav className="flex flex-col mt-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="border-b border-border py-3 text-lg font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                  {pillarsData.map((pillar) => (
                    <Link
                      key={pillar.id}
                      to={`/solucoes/${pillar.id}`}
                      onClick={() => setIsSheetOpen(false)}
                      className="border-b border-border py-3 text-lg font-medium transition-colors hover:text-primary"
                    >
                      {pillar.title}
                    </Link>
                  ))}
                  {trailingNavLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="border-b border-border py-3 text-lg font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="flex flex-col gap-3 pt-8">
                    <Button
                      asChild
                      size="lg"
                      className="h-12 w-full rounded-full bg-primary font-semibold text-white shadow-navy hover:bg-primary/90"
                    >
                      <a href="#contato" onClick={() => setIsSheetOpen(false)}>
                        Agendar diagnóstico
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-12 w-full rounded-full border-primary/40 font-semibold text-primary hover:bg-primary/5 hover:text-primary"
                    >
                      <Link to="/login" onClick={() => setIsSheetOpen(false)}>
                        Área do cliente
                      </Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <SocialRail />
      <main className="flex-grow pt-[96px] md:pt-[112px]">
        <Outlet />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  )
}
