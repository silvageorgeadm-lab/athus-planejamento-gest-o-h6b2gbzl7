import { Link, Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Footer } from '@/components/Footer'
import { CookieBanner } from '@/components/CookieBanner'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { pillarsData } from '@/lib/data'
import athusLogoImg from '@/assets/logo-athus_branco-0a21f.jpeg'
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
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-header py-3' : 'bg-white py-5 border-b border-transparent'}`}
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
            <NavigationMenu>
              <NavigationMenuList className="space-x-2">
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link to={link.href} className="text-base font-semibold">
                        {link.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-base font-semibold">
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
                      <a href={link.href} className="text-base font-semibold">
                        {link.label}
                      </a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
          <div className="hidden md:block">
            <Button
              asChild
              size="lg"
              className="rounded-md font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
            >
              <a href="#contato">Fale Conosco</a>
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
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
                    >
                      {link.label}
                    </Link>
                  ))}
                  {pillarsData.map((pillar) => (
                    <Link
                      key={pillar.id}
                      to={`/solucoes/${pillar.id}`}
                      onClick={() => setIsSheetOpen(false)}
                      className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
                    >
                      {pillar.title}
                    </Link>
                  ))}
                  {trailingNavLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="text-xl font-bold hover:text-primary transition-colors py-3 border-b border-border"
                    >
                      {link.label}
                    </a>
                  ))}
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
      <Footer />
    </div>
  )
}
