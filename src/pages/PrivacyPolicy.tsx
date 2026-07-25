import { LegalPageLayout } from '@/components/LegalPageLayout'
import { PrivacyContent } from '@/components/legal/PrivacyContent'

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Política de Privacidade"
      lastUpdated="15 de julho de 2025"
      description="Política de Privacidade da Athus Planejamento e Gestão de Resultados. Saiba como tratamos seus dados pessoais conforme a LGPD."
    >
      <PrivacyContent />
    </LegalPageLayout>
  )
}
