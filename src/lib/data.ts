import {
  LineChart,
  Table,
  Search,
  Compass,
  Users,
  Building2,
  Stethoscope,
  Microscope,
  ShieldCheck,
  TrendingDown,
  Handshake,
  Target,
  TrendingUp,
  Clock,
  Wallet,
  Gauge,
  type LucideIcon,
} from 'lucide-react'

export const servicesData = [
  {
    id: 'gestao-financeira',
    title: 'Gestão Financeira Robusta',
    icon: LineChart,
    shortDescription:
      'Implementação de sistemas de controle financeiro para maximizar a eficiência dos recursos.',
    benefit: 'Controle total sobre suas finanças',
    fullDescription:
      'Nossa abordagem de Gestão Financeira transforma o setor administrativo da sua instituição de saúde. Implementamos rotinas sólidas de contas a pagar e receber, fluxo de caixa projetado e DRE gerencial, garantindo que cada centavo seja monitorado e alocado estrategicamente.',
    methodology: [
      'Diagnóstico financeiro inicial',
      'Estruturação de fluxo de caixa diário',
      'Implementação de DRE Gerencial',
      'Treinamento da equipe interna',
    ],
  },
  {
    id: 'gestao-orcamentaria',
    title: 'Planejamento Orçamentário Estratégico',
    icon: Table,
    shortDescription:
      'Orçamentos realistas e alinhados com os objetivos estratégicos da sua instituição.',
    benefit: 'Previsibilidade e segurança financeira',
    fullDescription:
      'Desenvolvemos modelos orçamentários dinâmicos que permitem previsibilidade e segurança. Através da metodologia base-zero ou histórico, criamos metas orçamentárias alcançáveis, acompanhando o previsto x realizado mensalmente para corrigir desvios rapidamente.',
    methodology: [
      'Definição de premissas orçamentárias',
      'Construção do orçamento matricial',
      'Acompanhamento mensal (Previsto x Realizado)',
      'Revisões periódicas (Forecast)',
    ],
  },
  {
    id: 'analise-de-custos',
    title: 'Análise Profunda de Custos',
    icon: Search,
    shortDescription:
      'Identificação de oportunidades de economia sem comprometer a qualidade do atendimento.',
    benefit: 'Redução de despesas desnecessárias',
    fullDescription:
      'Mapeamos todos os centros de custos da sua operação. Através de metodologias avançadas de custeio (como o custeio por absorção ou ABC), identificamos gargalos, desperdícios e oportunidades de otimização em materiais, medicamentos e folha de pagamento.',
    methodology: [
      'Mapeamento de centros de custo',
      'Análise de margem de contribuição por serviço',
      'Identificação de desperdícios',
      'Plano de ação para redução de custos',
    ],
  },
  {
    id: 'planejamento-estrategico',
    title: 'Planejamento Estratégico Financeiro',
    icon: Compass,
    shortDescription:
      'Alinhamento entre objetivos institucionais e capacidade de investimento a longo prazo.',
    benefit: 'Crescimento sustentável e previsível',
    fullDescription:
      'Traduzimos a visão dos fundadores em planos de ação mensuráveis. Desdobramos metas estratégicas em indicadores táticos e operacionais (Balanced Scorecard), garantindo que toda a equipe caminhe na mesma direção para o crescimento sustentável.',
    methodology: [
      'Análise SWOT e posicionamento',
      'Definição de OKRs e KPIs',
      'Construção do mapa estratégico',
      'Comitês de acompanhamento de resultados',
    ],
  },
  {
    id: 'consultoria-customizada',
    title: 'Consultoria Customizada',
    icon: Users,
    shortDescription:
      'Cada instituição é única. Desenvolvemos projetos específicos para seus maiores desafios.',
    benefit: 'Soluções sob medida para seu negócio',
    fullDescription:
      'Entendemos que algumas dores são muito específicas. Seja uma reestruturação de dívidas, estudo de viabilidade para um novo equipamento ou fusão de clínicas, nossa equipe sênior atua como parceira de negócio para resolver desafios complexos.',
    methodology: [
      'Imersão no desafio específico',
      'Coleta e análise de dados customizados',
      'Modelagem de cenários',
      'Acompanhamento da implementação',
    ],
  },
]

export const differentialsData = [
  {
    title: 'Especialização em Saúde',
    icon: ShieldCheck,
    description:
      'Conhecemos a fundo a complexidade do faturamento médico, glosas e a dinâmica de operadoras de saúde.',
  },
  {
    title: 'Redução Estratégica de Custos',
    icon: TrendingDown,
    description:
      'Otimizamos recursos preservando rigorosamente a qualidade assistencial e a segurança do paciente.',
  },
  {
    title: 'Abordagem Consultiva e Parceira',
    icon: Handshake,
    description:
      'Não entregamos apenas relatórios. Atuamos lado a lado com sua liderança na execução das melhorias.',
  },
  {
    title: 'Orientação a Resultados',
    icon: Target,
    description:
      'Nossos honorários e sucesso estão diretamente atrelados aos ganhos reais que geramos para sua instituição.',
  },
]

export interface Pillar {
  id: string
  title: string
  icon: LucideIcon
  tagline: string
  shortDescription: string
  fullDescription: string
  serviceIds: string[]
}

export const pillarsData: Pillar[] = [
  {
    id: 'planejamento-estrategico-e-indicadores',
    title: 'Planejamento Estratégico & Gestão de Indicadores',
    icon: Compass,
    tagline: 'Metas que viram rotina, indicadores que viram decisão',
    shortDescription:
      'Traduzimos a visão da liderança em metas claras e indicadores acompanhados de perto, com orçamento sob controle mês a mês.',
    fullDescription:
      'Ajudamos a liderança da sua instituição a sair do improviso: desdobramos a estratégia em metas mensuráveis, estruturamos indicadores (KPIs) que chegam a tempo de decidir, e colocamos o orçamento em uma rotina de acompanhamento previsto x realizado. O resultado é uma equipe alinhada, com clareza sobre prioridades e disciplina para executar o plano.',
    serviceIds: ['planejamento-estrategico', 'gestao-orcamentaria'],
  },
  {
    id: 'gestao-de-custos-para-saude',
    title: 'Gestão de Custos para Instituições de Saúde',
    icon: Search,
    tagline: 'Redução de custos sem abrir mão da qualidade assistencial',
    shortDescription:
      'Mapeamos centros de custo, materiais, medicamentos e folha para encontrar oportunidades reais de economia.',
    fullDescription:
      'Somos especialistas em custos do setor de saúde: mapeamos cada centro de custo da sua operação, aplicamos metodologias de custeio consolidadas (absorção, ABC) e identificamos desperdícios em materiais, medicamentos e escala de equipe. Cada oportunidade de economia é validada para preservar a segurança do paciente e a qualidade assistencial.',
    serviceIds: ['analise-de-custos'],
  },
  {
    id: 'gestao-financeira',
    title: 'Gestão Financeira',
    icon: LineChart,
    tagline: 'Controle diário do caixa, sem surpresas no fim do mês',
    shortDescription:
      'Rotinas sólidas de contas a pagar e receber, fluxo de caixa projetado e DRE gerencial para decisões com dados.',
    fullDescription:
      'Estruturamos a operação financeira do dia a dia da sua instituição: contas a pagar e receber organizadas, fluxo de caixa projetado com antecedência e DRE gerencial atualizado, para que a liderança tome decisões com números confiáveis em mãos, não com base em intuição.',
    serviceIds: ['gestao-financeira'],
  },
]

export function getPillarForService(serviceId: string) {
  return pillarsData.find((p) => p.serviceIds.includes(serviceId))
}

/* ------------------------------------------------------------------ *
 * ATENÇÃO — CONTEÚDO PLACEHOLDER
 * Os blocos abaixo (métricas, logos e depoimentos) foram criados com
 * valores de exemplo apenas para estruturar o layout. SUBSTITUA por
 * dados reais da Athus antes de publicar. Depoimentos e números de
 * resultado não verificados não devem ir ao ar. Os componentes que
 * consomem `clientLogos` e `testimonialsData` (LogoWall e Testimonials)
 * não estão renderizados em `src/pages/Index.tsx` até haver dados reais.
 * ------------------------------------------------------------------ */

/** Faixa de métricas do Hero. Ajuste os números para os reais. */
export const heroStats = [
  { prefix: '+', value: '80', suffix: '', label: 'Instituições de saúde atendidas' },
  { prefix: 'R$ ', value: '120', suffix: 'MI', label: 'Em custos revisados' },
  { prefix: 'Até ', value: '18', suffix: '%', label: 'De redução em custo operacional' },
  { prefix: '', value: '100', suffix: '%', label: 'Dedicados ao setor de saúde' },
]

/** Mural de prova social. Troque `name` pelos clientes reais (ou use logos em src/assets). */
export const clientLogos = [
  { name: 'Hospital Exemplo' },
  { name: 'Clínica Modelo' },
  { name: 'Laboratório Referência' },
  { name: 'Instituto Cardio' },
  { name: 'Centro Diagnóstico' },
  { name: 'Rede Vida Saúde' },
  { name: 'Clínica Oncológica' },
  { name: 'Hospital Regional' },
]

/**
 * Depoimentos — CONTEÚDO DE EXEMPLO.
 * Substitua por depoimentos reais e autorizados por escrito pelo cliente
 * antes de publicar. Remova a seção se ainda não houver material aprovado.
 */
export const testimonialsData = [
  {
    quote:
      'Coloque aqui o depoimento real do cliente, descrevendo o problema que existia antes e o resultado obtido depois do projeto.',
    name: '[Nome do cliente]',
    role: '[Cargo]',
    company: '[Instituição]',
  },
  {
    quote:
      'Um bom depoimento cita um número: prazo de fechamento reduzido, percentual de glosa recuperado ou economia obtida em uma linha de custo.',
    name: '[Nome do cliente]',
    role: '[Cargo]',
    company: '[Instituição]',
  },
  {
    quote:
      'Peça autorização por escrito para usar nome, cargo e instituição. Sem autorização, use apenas o segmento e o porte.',
    name: '[Nome do cliente]',
    role: '[Cargo]',
    company: '[Instituição]',
  },
]

export const painPointsData = [
  {
    title: 'O caixa aperta mesmo com a agenda cheia',
    icon: Wallet,
    description:
      'O volume de atendimentos cresce, mas a sobra de caixa no fim do mês não acompanha o mesmo ritmo.',
  },
  {
    title: 'Os indicadores chegam tarde demais',
    icon: Clock,
    description:
      'Os números existem, mas só aparecem quando o desvio já afetou a margem — tarde para agir.',
  },
  {
    title: 'O orçamento existe, mas ninguém acompanha',
    icon: Gauge,
    description:
      'Uma meta orçamentária foi definida no início do ano, mas o previsto x realizado nunca é revisado na prática.',
  },
  {
    title: 'Ninguém sabe o custo real de cada procedimento',
    icon: TrendingUp,
    description:
      'Decisões sobre preço, mix de serviços e novos investimentos são tomadas sem saber a margem real de cada linha.',
  },
]

export const faqData = [
  {
    question: 'A Athus atende apenas hospitais ou também clínicas e laboratórios menores?',
    answer:
      'Atendemos instituições de saúde de diferentes portes — hospitais, clínicas e laboratórios — adaptando a profundidade do projeto à realidade e à capacidade de investimento de cada uma.',
  },
  {
    question:
      'Preciso contratar as 3 frentes (planejamento, custos e financeiro) ao mesmo tempo?',
    answer:
      'Não. Cada frente pode ser contratada separadamente, de acordo com a dor mais urgente da sua instituição no momento. Muitos clientes começam por uma frente e expandem para as demais depois de ver resultado.',
  },
  {
    question: 'Quanto tempo leva para ver os primeiros resultados?',
    answer:
      'Depende da frente e da complexidade da instituição, mas o diagnóstico inicial já aponta as primeiras oportunidades de ganho nas primeiras semanas de projeto.',
  },
  {
    question: 'A Athus substitui minha equipe financeira interna?',
    answer:
      'Não. Trabalhamos lado a lado com a equipe interna, estruturando processos, indicadores e rotinas — o objetivo é fortalecer a gestão existente, não substituí-la.',
  },
  {
    question: 'Meu desafio não se encaixa em nenhuma das 3 frentes. E agora?',
    answer:
      'Para desafios muito específicos — como reestruturação de dívidas ou fusão de clínicas — oferecemos Consultoria Customizada, com um projeto desenhado sob medida para o seu caso.',
  },
]

export const personasData = [
  {
    title: 'Diretor Financeiro de Hospital',
    icon: Building2,
    focus: 'Foco em custos operacionais e gestão de suprimentos.',
    description:
      'Lide com a alta complexidade de folha de pagamento, glosas e estoque de alto custo com indicadores claros e precisos.',
  },
  {
    title: 'Proprietário de Clínica',
    icon: Stethoscope,
    focus: 'Foco em rentabilidade e planejamento de investimentos.',
    description:
      'Saiba exatamente a margem de lucro de cada procedimento e tenha segurança para expandir seu corpo clínico ou espaço.',
  },
  {
    title: 'CFO de Laboratório',
    icon: Microscope,
    focus: 'Foco em custo por exame e gestão de inventário.',
    description:
      'Otimize a escala de produção, entenda o break-even de novos equipamentos e controle os insumos com rigor.',
  },
]
