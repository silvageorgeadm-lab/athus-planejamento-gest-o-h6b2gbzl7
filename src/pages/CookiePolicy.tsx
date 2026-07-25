import { LegalPageLayout } from '@/components/LegalPageLayout'
import { Button } from '@/components/ui/button'
import { useCookieConsent } from '@/components/CookieProvider'

const cookies = [
  {
    name: 'athus_cookie_consent',
    category: 'Necessários',
    purpose: 'Armazena preferências de consentimento',
    owner: 'Próprio',
    domain: 'athuspgr.com.br',
    expiry: '12 meses',
  },
  {
    name: 'XSRF-TOKEN',
    category: 'Necessários',
    purpose: 'Proteção contra CSRF',
    owner: 'Próprio',
    domain: 'athuspgr.com.br',
    expiry: 'Sessão',
  },
  {
    name: '_ga',
    category: 'Analíticos',
    purpose: 'Identificação de usuário (Google Analytics)',
    owner: 'Google LLC',
    domain: 'athuspgr.com.br',
    expiry: '2 anos',
  },
  {
    name: '_gid',
    category: 'Analíticos',
    purpose: 'Distinção de usuários (Google Analytics)',
    owner: 'Google LLC',
    domain: 'athuspgr.com.br',
    expiry: '24 horas',
  },
  {
    name: '_fbp',
    category: 'Marketing',
    purpose: 'Pixel do Meta para anúncios',
    owner: 'Meta Platforms, Inc.',
    domain: '.facebook.com',
    expiry: '90 dias',
  },
  {
    name: '_gcl_au',
    category: 'Marketing',
    purpose: 'Conversão do Google Ads',
    owner: 'Google LLC',
    domain: 'athuspgr.com.br',
    expiry: '90 dias',
  },
]

export default function CookiePolicy() {
  const { openPreferences } = useCookieConsent()
  return (
    <LegalPageLayout
      title="Política de Cookies"
      lastUpdated="15 de julho de 2025"
      description="Política de Cookies da Athus. Entenda quais cookies utilizamos, sua finalidade e como gerenciá-los."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">Visão geral</h2>
        <p>
          Esta política descreve os cookies utilizados no site da Athus. Cookies necessários são
          essenciais e não podem ser desativados. Os demais exigem seu consentimento.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">Tabela de cookies</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border min-w-[600px]">
            <thead>
              <tr className="bg-muted">
                <th className="p-2 text-left">Nome</th>
                <th className="p-2 text-left">Categoria</th>
                <th className="p-2 text-left">Finalidade</th>
                <th className="p-2 text-left">Terceiro</th>
                <th className="p-2 text-left">Domínio</th>
                <th className="p-2 text-left">Expiração</th>
              </tr>
            </thead>
            <tbody>
              {cookies.map((c) => (
                <tr key={c.name} className="border-t border-border">
                  <td className="p-2 font-mono">{c.name}</td>
                  <td className="p-2">{c.category}</td>
                  <td className="p-2">{c.purpose}</td>
                  <td className="p-2">{c.owner}</td>
                  <td className="p-2">{c.domain}</td>
                  <td className="p-2">{c.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-yellow-600 font-semibold text-xs">
          PENDENTE – confirmar domínios e expirações exatas com a Athus.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">Gerenciar preferências</h2>
        <p>Você pode alterar suas preferências de cookies a qualquer momento:</p>
        <Button onClick={openPreferences} className="mt-2">
          Abrir preferências de cookies
        </Button>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">Bloquear cookies pelo navegador</h2>
        <p>
          <strong>Chrome:</strong> Configurações → Privacidade e segurança → Cookies e outros dados
          de site.
        </p>
        <p>
          <strong>Firefox:</strong> Preferências → Privacidade e segurança → Cookies e dados de
          sites.
        </p>
        <p>
          <strong>Edge:</strong> Configurações → Cookies e permissões de site → Gerenciar e excluir
          cookies.
        </p>
        <p>
          <strong>Safari:</strong> Preferências → Privacidade → Cookies e dados de sites.
        </p>
      </div>
    </LegalPageLayout>
  )
}
