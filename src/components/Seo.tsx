import { useEffect } from 'react'

const SITE_URL = 'https://www.athuspgr.com.br'

interface SeoProps {
  title?: string
  description?: string
  path?: string
}

function setMeta(attr: 'property' | 'name', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL}${path ?? '/'}`

    if (title) {
      document.title = title
      setMeta('property', 'og:title', title)
    }

    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }

    setMeta('property', 'og:url', url)
    setCanonical(url)

    return () => {
      const homeUrl = `${SITE_URL}/`
      const homeTitle = 'Athus Planejamento e Gestão de Resultados'
      const homeDesc =
        'Consultoria especializada para hospitais, clínicas e laboratórios. Reduza custos, ganhe previsibilidade e cresça de forma sustentável sem abrir mão da qualidade assistencial.'

      document.title = homeTitle
      setMeta('property', 'og:title', homeTitle)
      setMeta('name', 'description', homeDesc)
      setMeta('property', 'og:description', homeDesc)
      setMeta('property', 'og:url', homeUrl)
      setCanonical(homeUrl)
    }
  }, [title, description, path])

  return null
}
