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
