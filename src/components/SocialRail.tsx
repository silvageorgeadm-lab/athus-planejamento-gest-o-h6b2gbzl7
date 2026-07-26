import { Instagram, Linkedin, Youtube } from 'lucide-react'

const socials = [
  { label: 'LinkedIn', href: '#', Icon: Linkedin },
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'YouTube', href: '#', Icon: Youtube },
]

/**
 * Trilha vertical de redes sociais fixada na borda esquerda (desktop).
 * Troque os `href: '#'` pelos perfis reais da Athus.
 */
export function SocialRail() {
  return (
    <div className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-muted-foreground shadow-subtle backdrop-blur transition hover:border-primary hover:bg-primary hover:text-white"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  )
}
