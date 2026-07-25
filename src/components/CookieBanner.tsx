import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useCookieConsent } from '@/components/CookieProvider'
import { CONSENT_CATEGORIES, type ConsentCategory } from '@/lib/consent'
import { Cookie } from 'lucide-react'

export function CookieBanner() {
  const {
    showBanner,
    showPreferences,
    consent,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectAll,
    savePreferences,
  } = useCookieConsent()
  const [cats, setCats] = useState<Record<ConsentCategory, boolean>>({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  })

  useEffect(() => {
    if (consent) setCats(consent.categories)
  }, [consent])

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-title"
          aria-live="polite"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 md:p-8 max-h-[40vh] md:max-h-[30vh] overflow-y-auto">
            <div className="flex items-start gap-3 mb-4">
              <Cookie className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <h2 id="cookie-title" className="text-lg font-bold text-foreground">
                  Sua privacidade é importante para nós
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Usamos cookies para melhorar sua experiência, analisar tráfego e personalizar
                  conteúdo. Você pode aceitar todos, rejeitar todos ou personalizar suas
                  preferências.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button onClick={acceptAll} className="flex-1 h-11 rounded-md font-semibold">
                Aceitar todos
              </Button>
              <Button
                onClick={rejectAll}
                variant="outline"
                className="flex-1 h-11 rounded-md font-semibold border-foreground/20 hover:bg-muted"
              >
                Rejeitar todos
              </Button>
              <Button
                onClick={openPreferences}
                variant="outline"
                className="flex-1 h-11 rounded-md font-semibold border-foreground/20 hover:bg-muted"
              >
                Personalizar
              </Button>
            </div>
          </div>
        </div>
      )}
      <Dialog open={showPreferences} onOpenChange={(o) => !o && closePreferences()}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Preferências de Cookies</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[50vh] overflow-y-auto">
            {CONSENT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-border"
              >
                <Checkbox
                  id={`cat-${cat.id}`}
                  checked={cat.required ? true : cats[cat.id]}
                  disabled={cat.required}
                  onCheckedChange={(c) => setCats((p) => ({ ...p, [cat.id]: c === true }))}
                  className="mt-1"
                />
                <div className="flex-1">
                  <label htmlFor={`cat-${cat.id}`} className="font-semibold text-sm cursor-pointer">
                    {cat.label}
                  </label>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="font-medium">Terceiros:</span> {cat.thirdParties}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button onClick={acceptAll} className="flex-1 h-11 rounded-md font-semibold">
              Aceitar todos
            </Button>
            <Button
              onClick={rejectAll}
              variant="outline"
              className="flex-1 h-11 rounded-md font-semibold border-foreground/20"
            >
              Rejeitar todos
            </Button>
            <Button
              onClick={() => savePreferences(cats)}
              className="flex-1 h-11 rounded-md font-semibold"
            >
              Salvar preferências
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
