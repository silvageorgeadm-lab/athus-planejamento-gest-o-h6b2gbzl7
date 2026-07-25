import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import {
  getConsent,
  saveConsent,
  initConsentMode,
  type ConsentCategory,
  type ConsentRecord,
} from '@/lib/consent'

interface CookieContextValue {
  showBanner: boolean
  showPreferences: boolean
  consent: ConsentRecord | null
  openBanner: () => void
  openPreferences: () => void
  closePreferences: () => void
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (cats: Record<ConsentCategory, boolean>) => void
}

const CookieContext = createContext<CookieContextValue | null>(null)

export function CookieProvider({ children }: { children: ReactNode }) {
  const [showBanner, setShowBanner] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [consent, setConsent] = useState<ConsentRecord | null>(null)

  useEffect(() => {
    initConsentMode()
    const existing = getConsent()
    setConsent(existing)
    if (!existing) setShowBanner(true)
  }, [])

  const acceptAll = useCallback(() => {
    const r = saveConsent({ necessary: true, analytics: true, marketing: true, functional: true })
    setConsent(r)
    setShowBanner(false)
    setShowPreferences(false)
  }, [])

  const rejectAll = useCallback(() => {
    const r = saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    })
    setConsent(r)
    setShowBanner(false)
    setShowPreferences(false)
  }, [])

  const savePreferences = useCallback((cats: Record<ConsentCategory, boolean>) => {
    const r = saveConsent(cats)
    setConsent(r)
    setShowBanner(false)
    setShowPreferences(false)
  }, [])

  const openPreferences = useCallback(() => {
    setShowPreferences(true)
    setShowBanner(false)
  }, [])

  const closePreferences = useCallback(() => setShowPreferences(false), [])

  const openBanner = useCallback(() => {
    const existing = getConsent()
    if (!existing) {
      setShowBanner(true)
    } else {
      setShowPreferences(true)
    }
  }, [])

  return (
    <CookieContext.Provider
      value={{
        showBanner,
        showPreferences,
        consent,
        openBanner,
        openPreferences,
        closePreferences,
        acceptAll,
        rejectAll,
        savePreferences,
      }}
    >
      {children}
    </CookieContext.Provider>
  )
}

export function useCookieConsent() {
  const ctx = useContext(CookieContext)
  if (!ctx) throw new Error('useCookieConsent must be used within CookieProvider')
  return ctx
}
