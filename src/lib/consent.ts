export const CONSENT_EXPIRY_MONTHS = 12
export const CONSENT_POLICY_VERSION = '1.0.0'
export const CONSENT_STORAGE_KEY = 'athus_cookie_consent'

export type ConsentCategory = 'necessary' | 'analytics' | 'marketing' | 'functional'

export interface ConsentRecord {
  anonymousId: string
  timestamp: string
  policyVersion: string
  categories: Record<ConsentCategory, boolean>
  ipTruncated: string
  pendingSync: boolean
}

export const CONSENT_CATEGORIES: Array<{
  id: ConsentCategory
  label: string
  description: string
  thirdParties: string
  required: boolean
}> = [
  {
    id: 'necessary',
    label: 'Necessários',
    description:
      'Cookies essenciais para o funcionamento do site, como segurança e acesso. Impossível desativar.',
    thirdParties: 'Nenhum (próprios)',
    required: true,
  },
  {
    id: 'analytics',
    label: 'Analíticos/Desempenho',
    description: 'Cookies que nos ajudam a entender como você usa o site (ex.: Google Analytics).',
    thirdParties: 'Google LLC',
    required: false,
  },
  {
    id: 'marketing',
    label: 'Marketing/Publicidade',
    description: 'Cookies usados para exibir anúncios relevantes (ex.: Google Ads, Meta Pixel).',
    thirdParties: 'Google LLC, Meta Platforms, Inc.',
    required: false,
  },
  {
    id: 'functional',
    label: 'Funcionais/Preferências',
    description: 'Cookies que lembram suas preferências (ex.: idioma, região).',
    thirdParties: 'Nenhum (próprios)',
    required: false,
  },
]

export function generateAnonymousId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

export function getConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const record = JSON.parse(raw) as ConsentRecord
    if (record.policyVersion !== CONSENT_POLICY_VERSION) return null
    const expiryDate = new Date(record.timestamp)
    expiryDate.setMonth(expiryDate.getMonth() + CONSENT_EXPIRY_MONTHS)
    if (new Date() > expiryDate) return null
    return record
  } catch {
    return null
  }
}

export function saveConsent(categories: Record<ConsentCategory, boolean>): ConsentRecord {
  const record: ConsentRecord = {
    anonymousId: generateAnonymousId(),
    timestamp: new Date().toISOString(),
    policyVersion: CONSENT_POLICY_VERSION,
    categories: { ...categories, necessary: true },
    ipTruncated: '0.0.0',
    pendingSync: true,
  }
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  pushConsentUpdate(record.categories)
  return record
}

export function hasConsent(category: ConsentCategory): boolean {
  const consent = getConsent()
  return consent?.categories[category] ?? false
}

export function initConsentMode(): void {
  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.gtag =
    w.gtag ||
    function (...args: any[]) {
      w.dataLayer.push(args)
    }
  w.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'denied',
    security_storage: 'granted',
    wait_for_update: 500,
  })
}

export function pushConsentUpdate(categories: Record<ConsentCategory, boolean>): void {
  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.gtag =
    w.gtag ||
    function (...args: any[]) {
      w.dataLayer.push(args)
    }
  w.gtag('consent', 'update', {
    analytics_storage: categories.analytics ? 'granted' : 'denied',
    ad_storage: categories.marketing ? 'granted' : 'denied',
    ad_user_data: categories.marketing ? 'granted' : 'denied',
    ad_personalization: categories.marketing ? 'granted' : 'denied',
    functionality_storage: categories.functional ? 'granted' : 'denied',
  })
}

export function revokeConsent(): void {
  localStorage.removeItem(CONSENT_STORAGE_KEY)
  initConsentMode()
}
