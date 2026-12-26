import type { Metadata } from 'next'
import { Breadcrumbs, Eyebrow, container } from '@/components/ui'
import { ContactCTA } from '@/components/contact-cta'
import { Icon } from '@/components/icons'

export const metadata: Metadata = {
  title: 'Serras Gaúchas | Gramado e Canela | Marcio Rogério',
  description:
    'Curadoria imobiliária exclusiva e oportunidades de investimento de alto padrão em Gramado e Canela.',
}

export default function SerrasGauchasPage() {
  return (
    <main id="main-content">
      <section className={`${container} pt-8 pb-14 md:pt-10 md:pb-16`}>
        <Breadcrumbs items={[{ label: 'Serras Gaúchas' }]} />
        <div className="mt-14 grid items-end gap-8 md:mt-16 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow className="mb-6">Serras Gaúchas / Gramado e Canela</Eyebrow>
            <h1 className="font-display text-[55px] leading-[1.02] tracking-[-.03em] md:text-[73px]">
              O charme e a rentabilidade
              <br />
              <em className="text-gold-dark">da Serra Gaúcha.</em>
            </h1>
          </div>
          <p className="max-w-sm text-[12px] leading-7 text-muted lg:mb-2 lg:justify-self-end">
            Segunda residência, imóveis de temporada e refúgios exclusivos com alta liquidez e
            valorização comprovada em Gramado e Canela.
          </p>
        </div>
      </section>

      <section className={`${container} pb-20 md:pb-24`}>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: 'Turismo Internacional em Alta',
              desc: 'Crescimento de mais de 300% na busca internacional e fluxo turístico consolidado durante todo o ano.',
              icon: 'compass',
            },
            {
              title: 'Escassez e Exclusividade',
              desc: 'Topografia e zoneamento restrito garantem valorização consistente e preservação patrimonial contínua.',
              icon: 'shield',
            },
            {
              title: 'Renda com Short-Stay',
              desc: 'Operações profissionais de aluguel por temporada gerando rendimentos com governança e tranquilidade.',
              icon: 'layers',
            },
          ].map((item) => (
            <div key={item.title} className="border border-line bg-white/70 p-8">
              <Icon
                name={item.icon as 'compass' | 'shield' | 'layers'}
                className="mb-6 size-6 text-gold-dark"
              />
              <h2 className="font-display text-2xl text-navy">{item.title}</h2>
              <p className="mt-3 text-[11px] leading-6 text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactCTA
        eyebrow="Consultoria Serra Gaúcha"
        title={
          <>
            Planeje seu investimento
            <br />
            <em>em Gramado e Canela.</em>
          </>
        }
        text="Apresentamos projeções financeiras, modelos de locação por temporada e os melhores lançamentos da região."
      />
    </main>
  )
}
