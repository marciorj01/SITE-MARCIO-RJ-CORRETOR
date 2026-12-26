import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs, Eyebrow, container } from '@/components/ui'
import { Icon } from '@/components/icons'

export const metadata: Metadata = {
  title: 'Financiamento Imobiliário e Garantia Locatícia sem Fiador | Márcio Rogério',
  description:
    'Orientação especializada para simulação de financiamento imobiliário com parceiros Loft e Sprint, e solução de aluguel sem fiador com Loft/ Fiança Aluguel.',
  alternates: {
    canonical: 'https://marciorjcorretor.com.br/solucoes/',
  },
  openGraph: {
    title: 'Financiamento e Garantia Locatícia sem Fiador | Márcio Rogério Corretor',
    description:
      'Conheça opções de financiamento com Loft e Sprint e aluguel sem fiador com Loft/ Fiança Aluguel. Atendimento com orientação e transparência.',
    url: 'https://marciorjcorretor.com.br/solucoes/',
    type: 'website',
  },
}

// Links oficiais de WhatsApp centralizados
const WA_PHONE = '5541991080293'
const WA_URLS = {
  financiamento: `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
    'Olá, Márcio! Vim pelo site e gostaria de orientação para simular um financiamento imobiliário.',
  )}`,
  inquilino: `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
    'Olá, Márcio! Vim pelo site e gostaria de consultar uma opção para alugar sem fiador.',
  )}`,
  proprietario: `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
    'Olá, Márcio! Sou proprietário e gostaria de conhecer as condições de garantia locatícia para meu imóvel.',
  )}`,
}

export default function SolucoesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Posso alugar um imóvel sem fiador?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. Por meio da solução Loft/ Fiança Aluguel, é possível substituir a exigência de fiador ou caução em dinheiro por uma garantia locatícia digital, sujeita à análise de cadastro e aceitação pelo locador.',
        },
      },
      {
        '@type': 'Question',
        name: 'A garantia locatícia da Loft é um seguro-fiança?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não. Trata-se de uma fiança locatícia digital oferecida por empresa garantidora no âmbito da Lei do Inquilinato, e não de uma apólice de seguro-fiança emitida por seguradora tradicional, embora ambas visem assegurar as obrigações do contrato de locação.',
        },
      },
      {
        '@type': 'Question',
        name: 'A garantia locatícia tem custo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. A contratação do serviço de garantia possui um custo calculado pela plataforma da Loft de acordo com o valor da locação e encargos, geralmente pago de forma mensal ou parcelada pelo inquilino.',
        },
      },
      {
        '@type': 'Question',
        name: 'A contratação da garantia depende de análise cadastral?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. A liberação do plano depende da aprovação na análise de perfil e crédito realizada pelos sistemas da Loft, que avaliam a capacidade financeira e critérios cadastrais.',
        },
      },
      {
        '@type': 'Question',
        name: 'O proprietário ou a imobiliária precisa aceitar a garantia?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. A modalidade de garantia contratual deve ser aceita pelas partes do contrato de locação. O locador ou a imobiliária administradora precisa concordar em adotar a garantia locatícia.',
        },
      },
      {
        '@type': 'Question',
        name: 'A simulação de financiamento garante aprovação do crédito?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não. A simulação apresenta estimativas de valores, prazos e parcelas. A concessão efetiva do financiamento depende da análise documental e das regras vigentes da instituição financeira.',
        },
      },
    ],
  }

  return (
    <main id="main-content" className="relative bg-ivory text-navy">
      {/* Dados Estruturados Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SEÇÃO A — HERO / ABERTURA */}
      <section className={`${container} pt-8 pb-16 md:pt-12 md:pb-20`}>
        <Breadcrumbs items={[{ label: 'Soluções' }]} />

        <div className="mt-10 max-w-4xl">
          <Eyebrow className="mb-4">SOLUÇÕES PARA COMPRA E LOCAÇÃO</Eyebrow>

          <h1 className="font-display text-[40px] leading-[1.08] font-semibold tracking-[-.02em] sm:text-[52px] md:text-[64px]">
            Quer financiar seu imóvel
            <br />
            <em className="text-gold-dark font-normal not-italic">ou alugar sem fiador?</em>
          </h1>

          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[16px]">
            Conheça soluções de financiamento e garantia locatícia por meio de parceiros, com
            orientação para entender as condições e encaminhar sua solicitação com clareza e
            segurança.
          </p>

          {/* Botões de Ação Imediata (Âncoras) */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#financiamento"
              className="inline-flex min-h-12 items-center justify-center border border-navy bg-navy px-7 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-navy-light"
            >
              Quero financiar um imóvel
            </a>
            <a
              href="#garantia-locaticia"
              className="inline-flex min-h-12 items-center justify-center border border-champagne bg-champagne px-7 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-navy transition-all hover:bg-champagne-light"
            >
              Quero alugar sem fiador
            </a>
          </div>

          {/* Opção secundária para proprietários */}
          <div className="mt-5">
            <a
              href="#para-proprietarios"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-navy/80 hover:text-gold-dark transition-colors"
            >
              <span>Sou proprietário e quero conhecer a garantia locatícia</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Aviso Legal de Abertura */}
          <div className="mt-8 border-l-2 border-champagne/60 pl-4 py-1">
            <p className="text-[12px] leading-relaxed text-muted/90">
              Soluções sujeitas à disponibilidade, análise e condições da instituição ou empresa
              responsável.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO B — ESCOLHA SUA SOLUÇÃO (DOIS CARTÕES COM PESO VISUAL EQUILIBRADO) */}
      <section className="border-t border-line bg-white/60 py-16 md:py-20">
        <div className={container}>
          <div className="max-w-2xl mb-12">
            <Eyebrow className="mb-3">FRENTES DE ATENDIMENTO</Eyebrow>
            <h2 className="font-display text-[32px] md:text-[40px] font-semibold text-navy leading-tight">
              Duas alternativas estruturadas para o seu momento
            </h2>
            <p className="mt-3 text-[14px] text-muted leading-relaxed">
              Seja para conquistar a compra com crédito planejado ou alugar um imóvel com agilidade,
              conte com meu atendimento para esclarecer dúvidas e iniciar o encaminhamento correto.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Cartão 1: Financiamento Imobiliário */}
            <article className="flex flex-col justify-between rounded-lg border border-line bg-white p-8 md:p-10 shadow-sm transition-all hover:border-champagne hover:shadow-md">
              <div>
                <span className="inline-block rounded bg-ivory px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-gold-dark border border-line">
                  COMPRA DE IMÓVEL
                </span>
                <h3 className="mt-5 font-display text-[26px] md:text-[30px] font-semibold text-navy">
                  Financiamento Imobiliário
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">
                  Orientação para entender etapas, documentos necessários e solicitar simulação de
                  crédito por meio dos parceiros homologados <strong>Loft</strong> e{' '}
                  <strong>Sprint</strong>.
                </p>
                <ul className="mt-6 space-y-2.5 text-[13px] text-navy/85">
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Levantamento de dados para simulação inicial</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Orientação sobre composição de renda e documentação</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Encaminhamento transparente aos parceiros de crédito</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-line/60">
                <a
                  href="#financiamento"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-navy hover:text-gold-dark transition-colors"
                >
                  <span>Conhecer financiamento</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            {/* Cartão 2: Aluguel sem Fiador */}
            <article className="flex flex-col justify-between rounded-lg border border-line bg-white p-8 md:p-10 shadow-sm transition-all hover:border-champagne hover:shadow-md">
              <div>
                <span className="inline-block rounded bg-ivory px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-gold-dark border border-line">
                  LOCAÇÃO DESCOMPLICADA
                </span>
                <h3 className="mt-5 font-display text-[26px] md:text-[30px] font-semibold text-navy">
                  Aluguel sem Fiador
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">
                  Solução de garantia locatícia digital por meio da{' '}
                  <strong>Loft/ Fiança Aluguel</strong>, facilitando a locação para o inquilino e
                  trazendo segurança e previsibilidade ao proprietário.
                </p>
                <ul className="mt-6 space-y-2.5 text-[13px] text-navy/85">
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Dispensa de fiador e de depósito caução elevado</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Análise cadastral digital, rápida e sem papéis</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold-dark font-bold">✓</span>
                    <span>Garantia de recebimento para o proprietário locador</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-line/60">
                <a
                  href="#garantia-locaticia"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-navy hover:text-gold-dark transition-colors"
                >
                  <span>Conhecer garantia locatícia</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SEÇÃO C — FINANCIAMENTO IMOBILIÁRIO (LOFT & SPRINT) */}
      <section
        id="financiamento"
        className="scroll-mt-24 border-t border-line py-16 md:py-24"
        aria-label="Financiamento Imobiliário"
      >
        <div className={container}>
          <div className="max-w-3xl">
            <Eyebrow className="mb-3">PLANEJAMENTO DE CRÉDITO</Eyebrow>
            <h2 className="font-display text-[32px] sm:text-[42px] font-semibold text-navy leading-tight">
              Planeje a compra do seu imóvel com orientação
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Comprar um imóvel envolve planejamento financeiro cuidadoso. Como corretor e avaliador
              (CRECI F 59.138), meu papel é orientar você sobre os documentos necessários, coletar as
              informações preliminares e encaminhar sua solicitação para avaliação dos parceiros
              homologados <strong>Loft</strong> e <strong>Sprint</strong>.
            </p>
          </div>

          {/* O Papel de Cada Parte */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-white/80 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-navy text-white text-[11px] font-bold">
                  1
                </span>
                <h3 className="font-display text-[20px] font-semibold text-navy">
                  Meu papel no atendimento
                </h3>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">
                Presto atendimento consultivo, auxilio no levantamento dos dados do imóvel e da
                composição de renda, esclareço dúvidas documentais e acompanho os retornos da
                proposta junto às empresas parceiras.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-white/80 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-champagne text-navy text-[11px] font-bold">
                  2
                </span>
                <h3 className="font-display text-[20px] font-semibold text-navy">
                  O papel dos parceiros (Loft & Sprint)
                </h3>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">
                As empresas parceiras realizam as simulações técnicas, analisam a conformidade de
                crédito e conduzem os trâmites perante as instituições financeiras pertinentes às suas
                respectivas operações.
              </p>
            </div>
          </div>

          {/* Fluxo em 4 Etapas */}
          <div className="mt-14">
            <h3 className="font-display text-[22px] font-semibold text-navy mb-8">
              Como funciona o fluxo de atendimento para financiamento
            </h3>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: '01',
                  title: 'Conte o que você procura',
                  desc: 'Conversamos sobre a faixa de valor do imóvel, cidade, valor disponível de entrada e objetivo da compra.',
                },
                {
                  step: '02',
                  title: 'Solicite uma simulação',
                  desc: 'Reunimos as informações básicas necessárias para encaminhar uma consulta aos parceiros disponíveis.',
                },
                {
                  step: '03',
                  title: 'Confira as condições e documentos',
                  desc: 'Você recebe as opções simuladas com estimativas de prazos, taxas e lista de documentos exigidos.',
                },
                {
                  step: '04',
                  title: 'Acompanhe a análise',
                  desc: 'Com a documentação enviada ao parceiro, acompanhamos o retorno cadastral e os próximos passos da contratação.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-lg border border-line bg-white p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="font-display text-[28px] font-semibold text-gold-dark/60 block mb-2">
                      {item.step}
                    </span>
                    <h4 className="font-sans text-[15px] font-bold text-navy mb-2">
                      {item.title}
                    </h4>
                    <p className="text-[13px] leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA & Ressalva Obrigatória */}
          <div className="mt-12 rounded-lg border border-line bg-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h4 className="font-display text-[22px] font-semibold text-navy mb-2">
                Deseja simular seu financiamento imobiliário?
              </h4>
              <p className="text-[13px] leading-relaxed text-muted">
                Inicie uma conversa no WhatsApp para receber orientações iniciais e entender as etapas
                da simulação com os parceiros.
              </p>
              <p className="mt-3 text-[11.5px] leading-normal text-muted/80 border-t border-line/60 pt-2">
                <strong>Aviso importante:</strong> A simulação não garante aprovação. Taxas, prazos,
                percentual financiável e demais condições dependem da análise cadastral e das
                regras da instituição financeira responsável.
              </p>
            </div>
            <a
              href={WA_URLS.financiamento}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 border border-navy bg-navy px-7 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-navy-light"
            >
              <Icon name="whatsapp" className="size-4" />
              <span>Solicitar simulação de financiamento</span>
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO D — GARANTIA LOCATÍCIA LOFT (LOFT/ FIANÇA ALUGUEL) */}
      <section
        id="garantia-locaticia"
        className="scroll-mt-24 border-t border-line bg-surface-container-lowest/40 py-16 md:py-24"
        aria-label="Garantia Locatícia Loft"
      >
        <div className={container}>
          <div className="max-w-3xl">
            <Eyebrow className="mb-3">GARANTIA LOCATÍCIA DIGITAL</Eyebrow>
            <h2 className="font-display text-[32px] sm:text-[42px] font-semibold text-navy leading-tight">
              Uma alternativa para alugar sem fiador
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Por meio da <strong>Loft/ Fiança Aluguel</strong>, oferecemos um caminho prático para
              viabilizar locações residenciais e comerciais. O inquilino aluga sem a necessidade de
              fiador ou caução pesada, e o proprietário obtém garantia para o cumprimento das
              obrigações contratuais acordadas.
            </p>
          </div>

          {/* Esclarecimento de Natureza do Produto (Transparência) */}
          <div className="mt-8 rounded-lg border border-line bg-white p-6 md:p-8">
            <h3 className="font-display text-[18px] font-semibold text-navy mb-2">
              Entenda a natureza da solução
            </h3>
            <div className="grid gap-4 text-[13px] leading-relaxed text-muted sm:grid-cols-2">
              <p>
                • <strong>Fiança locatícia digital:</strong> Trata-se de uma garantia prestada pela
                Loft no âmbito da legislação de locação (Lei do Inquilinato), constituindo uma
                alternativa aos modelos tradicionais de garantia. Não se confunde com seguro-fiança
                tradicional emitido por seguradora nem com seguro patrimonial de incêndio.
              </p>
              <p>
                • <strong>Papel de mediação e orientação:</strong> Atuo como corretor orientador no
                esclarecimento dos processos e no encaminhamento da proposta. Não realizo
                administração predial ou de locação em nome de terceiros sem contrato específico.
              </p>
            </div>
          </div>

          {/* Dois Blocos: Inquilino e Proprietário */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* BLOCO 1: PARA O INQUILINO */}
            <div className="rounded-lg border border-line bg-white p-8 md:p-10 flex flex-col justify-between shadow-xs">
              <div>
                <div className="inline-flex items-center gap-2 rounded bg-ivory px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy border border-line">
                  <span>PARA O INQUILINO</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold text-navy">
                  Alugue sem depender de fiador ou caução
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  A Loft/ Fiança Aluguel é pensada para quem busca rapidez e independência para alugar
                  o imóvel desejado, sem o constrangimento de pedir favores a terceiros.
                </p>

                <div className="mt-6 space-y-3.5 text-[13px] text-navy/90">
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Dispensa de fiador e caução:</strong> Elimina a necessidade de
                      imobilizar capital em depósitos adiantados ou apresentar bens de familiares.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Análise cadastral ágil:</strong> Processo digital simplificado conduzido
                      pela plataforma da Loft para checar a compatibilidade cadastral.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Custo do serviço transparente:</strong> A fiança possui taxa de serviço
                      calculada sobre os valores da locação, informada antes da contratação e com
                      pagamento facilitado (geralmente mensal/recorrente).
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Consulta de aceitação:</strong> A adoção da garantia precisa ser aceita
                      pelo proprietário ou pela imobiliária responsável pela administração do imóvel.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Responsabilidade contratual mantida:</strong> A contratação da fiança
                      não isenta o inquilino de suas obrigações mensais de aluguel e encargos.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-line">
                <a
                  href={WA_URLS.inquilino}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-navy bg-navy px-6 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-navy-light"
                >
                  <Icon name="whatsapp" className="size-4" />
                  <span>Quero consultar aluguel sem fiador</span>
                </a>
              </div>
            </div>

            {/* BLOCO 2: PARA O PROPRIETÁRIO */}
            <div
              id="para-proprietarios"
              className="scroll-mt-24 rounded-lg border border-line bg-white p-8 md:p-10 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded bg-ivory px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark border border-line">
                  <span>PARA O PROPRIETÁRIO</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold text-navy">
                  Mais segurança e previsibilidade na sua locação
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  Disponibilize seu imóvel para locação com a proteção de uma garantia contratual que
                  ampara o recebimento dos valores acordados em caso de imprevistos.
                </p>

                <div className="mt-6 space-y-3.5 text-[13px] text-navy/90">
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Finalidade da garantia:</strong> Assegurar o adimplemento das
                      obrigações contratuais pactuadas (aluguel e encargos elegíveis), conforme os
                      termos do plano contratado.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Redução de vacância:</strong> Imóveis que aceitam garantia sem fiador
                      atraem um volume maior de interessados qualificados e alugam com mais agilidade.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Condições e limites contratuais:</strong> Existem limites máximos de
                      cobertura, carências, prazos e exclusões que devem ser consultados na proposta
                      formal emitida pela Loft.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold-dark font-bold text-base mt-[-2px]">•</span>
                    <div>
                      <strong>Conferência da proposta:</strong> A formalização é transparente e
                      garante que o locador conheça todos os direitos e procedimentos antes da
                      assinatura da locação.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-line">
                <a
                  href={WA_URLS.proprietario}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-champagne bg-champagne px-6 py-3.5 text-[12px] font-semibold uppercase tracking-wider text-navy transition-all hover:bg-champagne-light"
                >
                  <Icon name="whatsapp" className="size-4" />
                  <span>Quero conhecer a garantia para minha locação</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO E — COMO FUNCIONA A CONSULTA DE GARANTIA */}
      <section className="border-t border-line py-16 md:py-20" aria-label="Como Funciona a Consulta">
        <div className={container}>
          <div className="max-w-2xl mb-12">
            <Eyebrow className="mb-3">PASSO A PASSO</Eyebrow>
            <h2 className="font-display text-[30px] md:text-[38px] font-semibold text-navy leading-tight">
              Como funciona a consulta da garantia locatícia
            </h2>
            <p className="mt-3 text-[14px] text-muted leading-relaxed">
              Um processo simples e direto para esclarecer dúvidas e verificar as condições antes de
              qualquer compromisso.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '1',
                title: 'Entre em contato',
                desc: 'Inicie uma conversa no WhatsApp informando se você é inquilino pretendente ou proprietário do imóvel.',
              },
              {
                step: '2',
                title: 'Informe o perfil da locação',
                desc: 'Compartilhe os valores básicos do aluguel, condomínio e IPTU, além da localização do imóvel.',
              },
              {
                step: '3',
                title: 'Receba orientação sobre a análise',
                desc: 'Entenda como funciona o envio das informações para a análise cadastral na plataforma da Loft.',
              },
              {
                step: '4',
                title: 'Confira as condições antes de contratar',
                desc: 'Avalie custos, prazos de validade e termos da garantia para seguir com a locação com total tranquilidade.',
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-lg border border-line bg-white p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="flex size-8 items-center justify-center rounded-full bg-navy text-white text-[12px] font-bold mb-4">
                    {s.step}
                  </span>
                  <h3 className="font-sans text-[15px] font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO F — PERGUNTAS FREQUENTES (FAQ ACESSÍVEL) */}
      <section
        className="border-t border-line bg-white/70 py-16 md:py-24"
        aria-label="Perguntas Frequentes"
      >
        <div className={container}>
          <div className="max-w-3xl mb-12">
            <Eyebrow className="mb-3">TIRA-DÚVIDAS</Eyebrow>
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold text-navy leading-tight">
              Perguntas frequentes sobre financiamento e garantias
            </h2>
            <p className="mt-3 text-[14px] text-muted leading-relaxed">
              Confira respostas diretas e transparentes sobre as condições de atendimento e os
              produtos dos parceiros.
            </p>
          </div>

          <div className="max-w-3xl divide-y divide-line border-y border-line">
            {[
              {
                q: 'Posso alugar sem fiador?',
                a: 'Sim. Por meio da solução Loft/ Fiança Aluguel, é possível substituir o fiador ou o depósito caução por uma garantia locatícia digital. A liberação está sujeita à análise de cadastro do inquilino e à aceitação pelo locador ou imobiliária responsável.',
              },
              {
                q: 'Essa garantia é um seguro-fiança?',
                a: 'Não. Trata-se de uma fiança locatícia digital prestada por empresa garantidora no âmbito da Lei do Inquilinato, e não de uma apólice de seguro-fiança emitida por seguradora tradicional regulada pela SUSEP. Ambas visam assegurar o cumprimento das obrigações da locação, mas possuem estruturas jurídicas e operacionais distintas.',
              },
              {
                q: 'A garantia tem custo?',
                a: 'Sim. O serviço de fiança locatícia tem um custo calculado com base no valor do aluguel e dos encargos da locação. Esse valor é informado previamente de maneira transparente e geralmente é pago pelo inquilino de forma mensal ou parcelada durante o contrato.',
              },
              {
                q: 'A contratação depende de análise?',
                a: 'Sim. A contratação depende da aprovação na análise de perfil e crédito conduzida pela Loft, que avalia a compatibilidade de renda e as informações cadastrais do interessado.',
              },
              {
                q: 'O proprietário ou a imobiliária precisa aceitar a garantia?',
                a: 'Sim. A escolha da modalidade de garantia do contrato cabe às partes envolvidas. O proprietário do imóvel ou a administradora da locação precisa concordar em aceitar a Loft/ Fiança Aluguel como garantia do contrato.',
              },
              {
                q: 'Quais condições e coberturas devo conferir?',
                a: 'É fundamental verificar na proposta formal e no contrato de garantia: os limites máximos indenizáveis para aluguel, condomínio e IPTU, eventuais carências ou franquias, os procedimentos exigidos em caso de inadimplência e as regras de rescisão contratual.',
              },
              {
                q: 'A simulação de financiamento garante aprovação?',
                a: 'Não. A simulação apresenta apenas estimativas preliminares de parcelas, prazos e taxas referenciais. A aprovação final do crédito e as taxas definitivas dependem da entrega da documentação completa e da análise da instituição financeira responsável.',
              },
              {
                q: 'Como começo meu atendimento?',
                a: 'Basta escolher a opção que atende ao seu momento e clicar em um dos botões desta página para conversar diretamente com Márcio Rogério pelo WhatsApp. Prestarei as orientações iniciais e encaminharei sua solicitação ao parceiro adequado.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group py-5 text-left focus-within:outline-hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-sans text-[15.5px] font-semibold text-navy transition-colors hover:text-gold-dark list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-[12px] text-muted transition-transform duration-300 group-open:rotate-180"
                  >
                    ↓
                  </span>
                </summary>
                <div className="mt-3.5 pr-6 text-[13.5px] leading-relaxed text-muted">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO G — ENCERRAMENTO (QUAL SOLUÇÃO VOCÊ PROCURA?) */}
      <section className="border-t border-line bg-navy text-white py-16 md:py-24">
        <div className={container}>
          <div className="max-w-2xl mb-12">
            <Eyebrow light className="mb-3">
              ATENDIMENTO DIRETO
            </Eyebrow>
            <h2 className="font-display text-[32px] sm:text-[44px] font-semibold leading-tight text-white">
              Qual solução você procura?
            </h2>
            <p className="mt-3 text-[14.5px] text-white/80 leading-relaxed">
              Escolha como prefere iniciar seu atendimento. Cada botão abre uma conversa direta com
              Márcio Rogério no WhatsApp com o assunto correspondente:
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Opção 1: Financiamento */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-8 flex flex-col justify-between transition-all hover:border-champagne hover:bg-white/8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-light">
                  AQUISIÇÃO
                </span>
                <h3 className="mt-3 font-display text-[22px] font-semibold text-white">
                  Financiar um imóvel
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  Orientação para simular crédito imobiliário e conferir as condições dos parceiros
                  Loft e Sprint.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={WA_URLS.financiamento}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded border border-champagne bg-champagne px-5 py-3 text-[11.5px] font-semibold uppercase tracking-wider text-navy transition-all hover:bg-champagne-light"
                >
                  <Icon name="whatsapp" className="size-4" />
                  <span>Conversar sobre Financiamento</span>
                </a>
              </div>
            </div>

            {/* Opção 2: Inquilino Aluguel sem Fiador */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-8 flex flex-col justify-between transition-all hover:border-champagne hover:bg-white/8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-light">
                  INQUILINO
                </span>
                <h3 className="mt-3 font-display text-[22px] font-semibold text-white">
                  Alugar sem fiador
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  Consulta de alternativa à caução e ao fiador por meio da Loft/ Fiança Aluguel.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={WA_URLS.inquilino}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded border border-white/40 bg-transparent px-5 py-3 text-[11.5px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="size-4" />
                  <span>Consultar Aluguel sem Fiador</span>
                </a>
              </div>
            </div>

            {/* Opção 3: Proprietário Garantia Locatícia */}
            <div className="rounded-lg border border-white/15 bg-white/5 p-8 flex flex-col justify-between transition-all hover:border-champagne hover:bg-white/8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-light">
                  PROPRIETÁRIO
                </span>
                <h3 className="mt-3 font-display text-[22px] font-semibold text-white">
                  Garantia para meu imóvel
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  Esclareça como disponibilizar seu imóvel para locação com garantia contra
                  inadimplência.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={WA_URLS.proprietario}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded border border-white/40 bg-transparent px-5 py-3 text-[11.5px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="size-4" />
                  <span>Falar sobre Garantia para Locador</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
