import type { Article, Brand, Category, Development, Partner, Property } from '@/types/content'

export const DEFAULT_BRAND: Brand = {
  name: 'Marcio Rogério',
  tagline: 'Corretor de Imóveis',
  demoNotice: '',
  whatsapp: '5541991080293',
  email: 'marciorogerio.corretor@gmail.com',
  professionalRegistration: 'CRECI F-59.138-F',
  serviceLocation: 'Curitiba, São Paulo e Serra Gaúcha',
  heroVideoUrl: '',
  heroSlides: [
    {
      mediaType: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80',
        alt: 'Residência contemporânea de alto padrão',
      },
      caption: 'Arquitetura e curadoria consciente',
    },
    {
      mediaType: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80',
        alt: 'Espaços com luz natural e sofisticação',
      },
      caption: 'O valor de uma boa escolha',
    },
  ],
  homeCollectionEyebrow: 'Uma seleção, não apenas uma busca',
  homeCollectionTitle: 'Imóveis com identidade.',
  homeCollectionTitleEmphasis: 'Escolhas com significado.',
  homeCollectionLinkLabel: 'Conheça a curadoria completa',
  homeCollectionEmptyTitle: 'Uma nova seleção está sendo preparada.',
  homeCollectionEmptyText:
    'Converse com nossa consultoria para encontrar referências alinhadas ao seu momento.',
  homeCollectionEmptyLinkLabel: 'Solicitar atendimento',
  homeCollectionFooterText:
    'Para cada momento de vida, um jeito de morar. Descubra o que faz sentido para o seu.',
  homeCollectionFooterEmphasis: 'O essencial é pessoal.',
  homeSegmentFirstLabel: 'Primeiro imóvel',
  homeSegmentMediumLabel: 'Médio padrão',
  homeSegmentHighLabel: 'Alto padrão',
  consultingEyebrow: 'A perspectiva de Marcio Rogério',
  consultingImageEyebrow: 'Nosso ponto de vista',
  consultingImageCaption: 'O valor está no olhar.',
  consultingTitle: 'Não é sobre encontrar um imóvel.',
  consultingTitleEmphasis: 'É sobre reconhecer o seu lugar.',
  consultingText:
    'Entendemos que uma decisão imobiliária envolve muito mais do que metros quadrados. Envolve planos, patrimônio e o jeito como você quer viver.',
  consultingSecondaryText:
    'Por isso, combinamos escuta, curadoria e visão de mercado para acompanhar cada escolha com a atenção que ela merece.',
  consultingLinkLabel: 'Conheça o nosso olhar',
  consultingImage: {
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Consultoria e atendimento personalizado',
  },
  investImage: {
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'Investimento imobiliário estratégico',
  },
  sellImage: {
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Estratégia exclusiva para venda de imóveis',
  },
  aboutImage: {
    url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Marcio Rogério - Corretor de Imóveis',
  },
  profileName: 'Marcio Rogério',
  profileRole: 'Corretor de Imóveis',
  biography:
    'Com ampla trajetória no mercado imobiliário, Marcio Rogério atua com foco em consultoria transparente, curadoria rigorosa de imóveis e assessoria completa em compras, vendas e investimentos de alto padrão.',
  philosophy:
    'Acreditamos que um imóvel não é apenas uma estrutura física, mas o cenário onde a história e o patrimônio de uma família são construídos.',
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Mercado & Inteligência',
    slug: 'mercado',
    description: 'Análises, tendências e perspectivas econômicas do setor imobiliário.',
    tone: 'navy',
    order: 1,
  },
  {
    id: 2,
    name: 'Arquitetura & Design',
    slug: 'arquitetura',
    description: 'Projetos autorais, inovação e o bem viver.',
    tone: 'sand',
    order: 2,
  },
  {
    id: 3,
    name: 'Investimento Patrimonial',
    slug: 'investimento',
    description: 'Estratégias de valorização, rentabilidade e proteção de capital.',
    tone: 'gold',
    order: 3,
  },
]

export const DEFAULT_PROPERTIES: Property[] = [
  {
    id: 1,
    title: 'Residência Jardim Europa',
    slug: 'residencia-jardim-europa',
    subtitle: 'Arquitetura contemporânea integrada à natureza',
    description:
      'Uma residência pensada para quem valoriza amplitude, luminosidade e acabamentos nobres. Living com pé direito duplo, integração total com jardim e área gourmet privativa.',
    image: {
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      alt: 'Residência Jardim Europa',
    },
    segment: 'high',
    type: 'Casa',
    location: 'Jardim Europa, São Paulo',
    area: 520,
    bedrooms: 4,
    suites: 4,
    parking: 5,
    price: 8500000,
    featured: true,
    investment: false,
    features: [
      { text: 'Piscina aquecida com borda infinita' },
      { text: 'Espaço gourmet com churrasqueira' },
      { text: 'Automação residencial completa' },
      { text: 'Segurança e guarita blindada' },
    ],
  },
  {
    id: 2,
    title: 'Apartamento Vista Parque',
    slug: 'apartamento-vista-parque',
    subtitle: 'Conforto e elegância com vista panorâmica',
    description:
      'Apartamento com planta funcional e varanda espaçosa. Acabamentos selecionados, marcenaria de alto padrão e localização privilegiada próxima a parques e serviços essenciais.',
    image: {
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Apartamento Vista Parque',
    },
    segment: 'medium',
    type: 'Apartamento',
    location: 'Moema, São Paulo',
    area: 185,
    bedrooms: 3,
    suites: 3,
    parking: 3,
    price: 2600000,
    featured: true,
    investment: true,
    features: [
      { text: 'Varanda gourmet envidraçada' },
      { text: 'Condomínio com lazer completo' },
      { text: 'Depósito privativo no subsolo' },
    ],
  },
  {
    id: 3,
    title: 'Studio Design Itaim',
    slug: 'studio-design-itaim',
    subtitle: 'Inteligência espacial para moradia ou locação ágil',
    description:
      'Studio compacto de alta rentabilidade no coração financeiro. Ideal para profissionais dinâmicos ou investidores que buscam alta liquidez e retorno consistente.',
    image: {
      url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      alt: 'Studio Design Itaim',
    },
    segment: 'first',
    type: 'Studio',
    location: 'Itaim Bibi, São Paulo',
    area: 42,
    bedrooms: 1,
    suites: 1,
    parking: 1,
    price: 680000,
    featured: true,
    investment: true,
    features: [
      { text: 'Fechadura eletrônica e biometria' },
      { text: 'Rooftop com piscina e coworking' },
      { text: 'Lavanderia compartilhada OMO' },
    ],
  },
]

export const DEFAULT_DEVELOPMENTS: Development[] = [
  {
    id: 1,
    title: 'Horizonte Jardins',
    slug: 'horizonte-jardins',
    subtitle: 'Empreendimento de luxo assinado por renomados arquitetos',
    description:
      'Uma torre única que redefine o skyline da região. Plantas amplas e customizáveis com vistas definitivas e infraestrutura sustentável.',
    image: {
      url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      alt: 'Fachada Horizonte Jardins',
    },
    location: 'Jardins, São Paulo',
    launchStage: 'launch',
    architecture: 'Studio Arthur Casas',
    features: [
      { text: 'Lobby com pé-direito triplo' },
      { text: 'Academia assinada por especialistas' },
      { text: 'Piscina coberta com raia de 25m' },
    ],
  },
]

export const DEFAULT_ARTICLES: Article[] = [
  {
    id: 1,
    title: 'Critérios fundamentais para avaliar um imóvel de alto padrão',
    slug: 'criterios-fundamentais-imovel-alto-padrao',
    subtitle:
      'Da orientação solar à liquidez patrimonial: o que deve guiar uma decisão imobiliária consciente.',
    cover: {
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Interior contemporâneo',
    },
    category: DEFAULT_CATEGORIES[0],
    publishedAt: '2026-11-10T10:00:00.000Z',
    readingTime: 5,
    featured: false,
    format: 'article',
    content:
      '<p>Ao avaliar um imóvel de alto padrão, a localização é apenas o primeiro dos fatores determinantes. Aspectos como a iluminação natural, a ventilação cruzada, a flexibilidade da planta e a reputação da construtora exercem impacto direto sobre a qualidade de vida e a valorização do patrimônio a longo prazo.</p><p>Neste guia, analisamos as variáveis mais relevantes para quem busca segurança e exclusividade em cada negociação.</p>',
    pullquote: 'O verdadeiro luxo reside na coerência entre espaço, luz e rotina.',
  },
  {
    id: 2,
    title: 'Por que Gramado e Canela lideram a valorização do metro quadrado no Sul do Brasil',
    slug: 'investimento-imobiliario-serra-gaucha',
    subtitle:
      'Guia prático sobre o crescimento de 305% no turismo internacional, projetos de R$ 1 Bilhão e métricas de rentabilidade na Serra Gaúcha.',
    cover: {
      url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      alt: 'Arquitetura e paisagem da Serra Gaúcha',
    },
    category: DEFAULT_CATEGORIES[2],
    publishedAt: '2026-11-14T10:00:00.000Z',
    readingTime: 6,
    featured: true,
    format: 'article',
    content: `
      <p>Sabia que o número de visitantes internacionais na Serra Gaúcha disparou <strong>305%</strong> no início de 2026, transformando a região num dos destinos de investimento imobiliário mais cobiçados do Brasil?</p>
      
      <p>Este guia prático explora as forças que impulsionam a valorização de Gramado e Canela, detalhando o potencial financeiro e os cuidados essenciais antes de investir.</p>

      <div class="article-highlights-grid">
        <div class="article-highlight-card">
          <span class="highlight-number">+305%</span>
          <span class="highlight-label">Turismo Internacional</span>
          <p class="highlight-desc">Crescimento registrado entre janeiro e maio de 2026.</p>
        </div>
        <div class="article-highlight-card">
          <span class="highlight-number">R$ 825 Mi</span>
          <span class="highlight-label">VGV Lançado (2T)</span>
          <p class="highlight-desc">51% concentrado em empreendimentos de luxo e superluxo.</p>
        </div>
        <div class="article-highlight-card">
          <span class="highlight-number">+32,8%</span>
          <span class="highlight-label">Vendas de Novos</span>
          <p class="highlight-desc">Alta na procura por ativos imobiliários na região.</p>
        </div>
      </div>

      <h2>O Motor do Mercado: Turismo de Massa e Empreendimentos de Alto Padrão</h2>
      <p>O mercado imobiliário da Serra Gaúcha não cresce por acaso; ele é sustentado por um fluxo turístico sólido e em expansão. Em 2025, Gramado recebeu <strong>7,9 milhões de turistas</strong>, dos quais 97 mil eram estrangeiros. Esse afluxo contínuo cria uma procura constante por alojamentos e apartamentos mobiliados para short-stay.</p>
      
      <p>Para responder a este interesse, grandes grupos têm injetado capital significativo na região:</p>
      <ul>
        <li><strong>Senso Properties:</strong> plano de investimento de <strong>R$ 155 milhões</strong> em 4 projetos até 2028, focados em segunda residência e aluguel por temporada em Gramado e Canela.</li>
        <li><strong>Complexo Sirena Gramado:</strong> investimentos previstos que ultrapassam <strong>R$ 1 bilhão</strong>, trazendo ao Brasil o primeiro <em>Club Med Exclusive Collection</em>.</li>
      </ul>

      <h2>Dinâmica Financeira: VGV de Luxo e Potencial do Aluguel por Temporada</h2>
      <p>A escassez natural de terrenos disponíveis atua como um catalisador de valor: por haver espaço limitado para expansão geográfica, os imóveis bem localizados preservam a sua exclusividade e tendem a valorizar expressivamente a longo prazo.</p>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Tipologia</th>
              <th>Investimento Médio</th>
              <th>Estimativa de Rendimento Bruto/Ano</th>
              <th>Perfil de Ocupação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Studio / 1 Quarto</strong></td>
              <td>R$ 480.000 – R$ 650.000</td>
              <td><strong>R$ 50.000 / ano</strong></td>
              <td>Casais, turismo de negócios e fins de semana</td>
            </tr>
            <tr>
              <td><strong>Apartamento 2 Quartos</strong></td>
              <td>R$ 850.000 – R$ 1.200.000</td>
              <td><strong>R$ 75.000 / ano</strong></td>
              <td>Famílias, férias de inverno e Natal Luz</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Checklist de Mitigação de Risco Antes de Investir</h2>
      <p>Embora o cenário seja extremamente promissor, o investimento imobiliário inteligente exige rigor técnico. Antes de assinar qualquer proposta, valide os 5 pontos cruciais:</p>
      
      <ol>
        <li><strong>Localização Real:</strong> Meça a distância efetiva até a Avenida Borges de Medeiros e os principais atrativos gastronômicos.</li>
        <li><strong>Governança da Região:</strong> Avalie a qualidade dos acessos viários e a infraestrutura urbana do entorno.</li>
        <li><strong>Solidez da Incorporadora:</strong> Exija histórico comprovado de entregas no prazo e patrimônio de afetação instituído.</li>
        <li><strong>Convenção de Condomínio:</strong> Garanta que as regras condominiais autorizam expressamente a locação de curta temporada (short-stay / Airbnb).</li>
        <li><strong>Viabilidade Financeira:</strong> Calcule o retorno com base em taxas de ocupação conservadoras (45% a 55%), descontando taxas de administração e custos de manutenção.</li>
      </ol>
    `,
    pullquote:
      'A escassez geográfica de terrenos na Serra Gaúcha atua como uma barreira natural, blindando o patrimônio e impulsionando a valorização de ativos bem posicionados.',
    conclusion:
      '<p>A Serra Gaúcha consolidou-se como um polo imobiliário de alta performance. Com a devida análise jurídica e mercadológica, investir em Gramado e Canela é uma decisão que une valorização patrimonial e geração consistente de renda passiva.</p>',
    contactPrompt:
      'Deseja receber uma simulação financeira detalhada e conhecer os lançamentos com melhor yield em Gramado e Canela? Converse com Márcio Rogério.',
  },
]

export const DEFAULT_PARTNERS: Partner[] = [
  {
    id: 1,
    name: 'QuintoAndar',
    description: 'Portal Homologado',
    url: 'https://www.quintoandar.com.br',
  },
  {
    id: 2,
    name: 'Loft',
    description: 'Parceria de Co-corretagem',
    url: 'https://loft.com.br',
  },
  {
    id: 3,
    name: 'Zap Imóveis',
    description: 'Divulgação em Grande Escala',
    url: 'https://www.zapimoveis.com.br',
  },
  {
    id: 4,
    name: 'Viva Real',
    description: 'Rede de Alcance Nacional',
    url: 'https://www.vivareal.com.br',
  },
]

/**
 * Funções de consulta de conteúdo (100% Estático e Local)
 * Rápidas, seguras, sem dependências de CMS ou APIs externas.
 */

export async function getBrand(): Promise<Brand> {
  return DEFAULT_BRAND
}

export async function getPartners(): Promise<Partner[]> {
  return DEFAULT_PARTNERS
}

export async function getProperties(): Promise<Property[]> {
  return DEFAULT_PROPERTIES
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const found = DEFAULT_PROPERTIES.find((p) => p.slug === slug)
  return found || null
}

export async function getArticles(): Promise<Article[]> {
  return DEFAULT_ARTICLES
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const found = DEFAULT_ARTICLES.find((a) => a.slug === slug)
  return found || null
}

export async function getCategories(): Promise<Category[]> {
  return DEFAULT_CATEGORIES
}

export async function getDevelopments(): Promise<Development[]> {
  return DEFAULT_DEVELOPMENTS
}

export async function getDevelopmentBySlug(slug: string): Promise<Development | null> {
  const found = DEFAULT_DEVELOPMENTS.find((d) => d.slug === slug)
  return found || null
}

/**
 * Função de conveniência genérica para lookup por slug
 */
export async function findBySlug(
  collection: 'properties' | 'articles' | 'developments',
  slug: string,
): Promise<any | null> {
  if (collection === 'properties') return getPropertyBySlug(slug)
  if (collection === 'articles') return getArticleBySlug(slug)
  if (collection === 'developments') return getDevelopmentBySlug(slug)
  return null
}
