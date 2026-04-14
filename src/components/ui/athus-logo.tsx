import { cn } from '@/lib/utils'

interface AthusLogoProps {
  className?: string
  variant?: 'dark' | 'light'
}

export function AthusLogo({ className, variant = 'dark' }: AthusLogoProps) {
  const isLight = variant === 'light'

  return (
    <div className={cn('flex flex-col items-center select-none', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center border-2 p-1.5 w-12 h-10 mb-1',
          isLight ? 'border-white' : 'border-black',
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('w-full h-full', isLight ? 'text-white' : 'text-black')}
        >
          <polyline points="2 16 8 16 12 6 16 20 22 4" />
          <polyline points="18 4 22 4 22 8" />
        </svg>
      </div>
      <span
        className={cn(
          'text-2xl font-semibold tracking-widest leading-none',
          isLight ? 'text-white' : 'text-black',
        )}
      >
        ATHUS
      </span>
      <div className={cn('h-[1px] w-full mt-1 mb-0.5', isLight ? 'bg-white/50' : 'bg-black/50')} />
      <span
        className={cn(
          'text-[0.4rem] font-medium tracking-[0.2em] uppercase leading-tight text-center w-full whitespace-nowrap',
          isLight ? 'text-white/90' : 'text-black/80',
        )}
      >
        Planejamento e Gestão
        <br />
        de Resultados
      </span>
    </div>
  )
}
