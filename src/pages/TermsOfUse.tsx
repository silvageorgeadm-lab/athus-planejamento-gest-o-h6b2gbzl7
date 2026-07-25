import { LegalPageLayout } from '@/components/LegalPageLayout'

export default function TermsOfUse() {
  return (
    <LegalPageLayout
      title="Termos de Uso"
      lastUpdated="15 de julho de 2025"
      description="Termos de Uso do site da Athus Planejamento e Gestão de Resultados. Regras e condições para utilização da plataforma."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">1. Objeto e aceitação</h2>
        <p>
          Estes Termos de Uso regulam o acesso e utilização do site da Athus Planejamento e Gestão
          de Resultados Ltda. Ao navegar ou utilizar nossos serviços, você concorda integralmente
          com estes termos.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">
          2. Cadastro e responsabilidade pelas credenciais
        </h2>
        <p>
          Para acesso à área logada, é necessário cadastro. Você é responsável pela manutenção da
          confidencialidade de suas credenciais (e-mail e senha) e por todas as atividades
          realizadas em sua conta.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">3. Condutas vedadas</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Utilizar o site para fins ilícitos ou em desacordo com estes termos;</li>
          <li>Tentar acessar áreas restritas sem autorização;</li>
          <li>Submeter, publicar ou transmitir vírus, malware ou códigos nocivos;</li>
          <li>Reproduzir, distribuir ou comercializar o conteúdo sem autorização;</li>
          <li>Utilizar ferramentas automatizadas para extração de dados sem consentimento.</li>
        </ul>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">4. Propriedade intelectual</h2>
        <p>
          Todo o conteúdo do site — incluindo textos, imagens, logotipos, layouts e código — é de
          propriedade da Athus ou de seus licenciadores, protegido pela legislação de direitos
          autorais. É proibida a reprodução sem autorização expressa.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">5. Limitação de responsabilidade</h2>
        <p>
          A Athus não se responsabiliza por danos indiretos, consequenciais ou lucros cessantes
          decorrentes do uso do site. O conteúdo informativo não substitui consultoria profissional
          especializada.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">6. Links externos</h2>
        <p>
          O site pode conter links para sites de terceiros. A Athus não se responsabiliza pelo
          conteúdo ou políticas de privacidade desses sites.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">7. Suspensão de acesso</h2>
        <p>
          A Athus pode suspender ou encerrar o acesso de usuários que violem estes termos, a seu
          critério exclusivo.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">8. Alterações dos termos</h2>
        <p>
          Estes termos podem ser atualizados a qualquer momento. Recomendamos consulta periódica. O
          uso continuado após alterações implica aceitação.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">9. Foro</h2>
        <p>
          Fica eleito o foro da Comarca de <strong>Goiânia/GO</strong> para dirimir quaisquer
          controvérsias decorrentes destes termos.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">10. Legislação aplicável</h2>
        <p>
          Estes termos são regidos pelas leis da República Federativa do Brasil, incluindo a Lei nº
          12.965/2014 (Marco Civil da Internet) e a Lei nº 13.709/2018 (LGPD).
        </p>
      </div>
    </LegalPageLayout>
  )
}
