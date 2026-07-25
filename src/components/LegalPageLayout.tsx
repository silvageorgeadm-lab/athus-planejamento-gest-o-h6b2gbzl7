import { type ReactNode, useEffect } from 'react'

export function LegalPageLayout({
  title,
  lastUpdated,
  description,
  children,
}: {
  title: string
  lastUpdated: string
  description: string
  children: ReactNode
}) {
  useEffect(() => {
    document.title = `${title} | Athus`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
    window.scrollTo(0, 0)
  }, [title, description])

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-4">
          {title}
        </h1>
        <p className="text-sm font-semibold text-primary mb-12">
          Última atualização: {lastUpdated}
        </p>
        <div className="prose prose-lg max-w-none text-muted-foreground space-y-8">{children}</div>
      </div>
    </section>
  )
}
