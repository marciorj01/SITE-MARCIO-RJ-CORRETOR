import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/rich-text'
import { getArticleBySlug, getArticles } from '@/lib/content'
import { categoryOf } from '@/components/cards'
import { MediaImage, container } from '@/components/ui'
import { Icon } from '@/components/icons'
import {
  SinglePostBreadcrumb,
  SinglePostHero,
  SinglePostKpis,
  SinglePostDownloadCta,
  SinglePostRelatedArticles,
  SinglePostConsultationBanner,
} from '@/components/single-post'

export const dynamicParams = true

export async function generateStaticParams() {
  try {
    return (await getArticles()).map((article) => ({ slug: article.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const article = await getArticleBySlug((await params).slug)
  if (!article) return { title: 'Artigo não encontrado | Marcio Rogério' }
  const cover = typeof article.cover === 'object' ? article.cover : null
  return {
    title: `${article.title} | Inteligência Imobiliária | Marcio Rogério`,
    description: article.subtitle,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.subtitle,
      publishedTime: article.publishedAt,
      ...(cover?.url ? { images: [{ url: cover.url, alt: cover.alt }] } : {}),
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticleBySlug((await params).slug)
  if (!article) notFound()

  const all = await getArticles()
  const category = categoryOf(article)
  const related = all
    .filter((item) => item.id !== article.id)
    .sort(
      (a, b) =>
        Number(categoryOf(b)?.id === category?.id) - Number(categoryOf(a)?.id === category?.id),
    )
    .slice(0, 3)

  const author = typeof article.author === 'object' ? article.author : null

  return (
    <main id="main-content" className="bg-[#FFFFFF]">
      <article>
        {/* 1. BREADCRUMBS & METADATA BAR */}
        <SinglePostBreadcrumb article={article} category={category} />

        {/* 2. EDITORIAL HEADER & 16:9 HERO BANNER */}
        <SinglePostHero article={article} />

        {/* 3. EXECUTIVE KPI BOARD */}
        <SinglePostKpis article={article} />

        {/* 4. MAIN EDITORIAL CONTENT & READING EXPERIENCE */}
        <div className="w-full bg-[#FFFFFF] py-16">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Sticky Reading Sidebar */}
              <aside className="no-print hidden lg:block lg:col-span-3 sticky top-28 border-t border-[#E5E2DD] pt-5">
                <span className="text-[10px] uppercase tracking-[.2em] text-[#745A29] font-bold block mb-2">
                  Uma pausa para ler
                </span>
                <p className="font-display text-[26px] leading-tight text-[#102B42] font-semibold">
                  Conhecimento
                  <br />
                  também é<br />
                  <em className="text-[#745A29]">patrimônio.</em>
                </p>
                <p className="mt-4 text-[12px] text-[#687581] leading-relaxed">
                  {article.readingTime || 8} minutos de leitura para ampliar sua visão estratégica de
                  mercado.
                </p>

                <div className="mt-6 pt-5 border-t border-[#E5E2DD] space-y-3">
                  <Link
                    href="/conteudo"
                    className="flex items-center gap-2 text-[12px] font-semibold text-[#102B42] hover:text-[#745A29] transition-colors"
                  >
                    <Icon name="left" className="size-3.5" />
                    Voltar às publicações
                  </Link>

                  <a
                    href={`https://wa.me/5541991080293?text=${encodeURIComponent(
                      `Olá Marcio, li o artigo "${article.title}" e gostaria de mais informações.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded bg-[#F6F3EE] hover:bg-[#E5E2DD] text-[11px] font-bold text-[#102B42] transition-colors border border-[#E5E2DD]"
                  >
                    <Icon name="whatsapp" className="size-3.5 text-[#25D366]" />
                    Tirar dúvidas no WhatsApp
                  </a>
                </div>
              </aside>

              {/* Main Reading Column */}
              <div className="lg:col-span-9 max-w-3xl">
                {/* Article Prose Content */}
                <RichText data={article.content} className="article-prose" />

                {/* Optional Pullquote */}
                {article.pullquote && (
                  <blockquote className="my-12 border-y border-[#FFDB9E] py-8 font-display text-[28px] sm:text-[34px] leading-tight italic text-[#102B42]">
                    “{article.pullquote}”
                  </blockquote>
                )}

                {/* Optional Inline Image */}
                {article.inlineImage && (
                  <figure className="my-12">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#F0EDE8] border border-[#E5E2DD]">
                      <MediaImage
                        media={article.inlineImage}
                        sizes="(max-width: 1024px) 100vw, 760px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[11px] text-[#687581] italic">
                      Perspectiva complementar · Acervo Márcio Rogério Consultoria.
                    </figcaption>
                  </figure>
                )}

                {/* Optional Conclusion */}
                {article.conclusion && (
                  <div className="mt-8">
                    <RichText data={article.conclusion} className="article-prose" />
                  </div>
                )}

                {/* Legal & Editorial Disclaimer */}
                <div className="mt-12 border-t border-[#E5E2DD] pt-6">
                  <p className="text-[12px] leading-relaxed text-[#687581]">
                    <strong>Aviso Legal & Editorial:</strong> As informações e estimativas
                    apresentadas possuem caráter analítico e informativo, fundamentadas em dados
                    históricos do setor imobiliário. Não constituem promessa de rentabilidade futura nem
                    dispensam a auditoria jurídica e financeira individualizada de cada transação.
                  </p>
                </div>

                {/* Author Credentials Box */}
                <div className="mt-8 flex flex-col sm:flex-row items-start gap-5 bg-[#F6F3EE] p-6 sm:p-8 rounded-xl border border-[#E5E2DD]">
                  <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#102B42] font-display text-2xl text-[#FFDB9E]">
                    {author?.portrait ? <MediaImage media={author.portrait} sizes="56px" /> : 'MR'}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[.18em] text-[#745A29] font-bold block">
                      Curadoria Técnica
                    </span>
                    <h2 className="mt-1 font-display text-[22px] sm:text-[24px] text-[#102B42] font-bold">
                      {author?.name || 'Márcio Rogério'}
                    </h2>
                    <p className="text-[11px] font-semibold text-[#745A29] uppercase tracking-wider mb-2">
                      CRECI/RS 58.291-F • CRECI/PR 59.138-F • Avaliador Nacional CNAI
                    </p>
                    <p className="text-[13px] leading-relaxed text-[#43474D]">
                      {author?.bio ||
                        'Especialista em inteligência de mercado imobiliário, curadoria de ativos de alto padrão e estruturação de investimentos nas capitais e Serras Gaúchas.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. BOX DE DOWNLOAD DO ESTUDO COMPLETO & CTA PRIVATIVO */}
        <SinglePostDownloadCta article={article} />

        {/* 6. CURADORIA EDITORIAL / ARTIGOS RELACIONADOS */}
        <SinglePostRelatedArticles articles={related} />

        {/* 7. BANNER FINAL DE ATENDIMENTO IMEDIATO */}
        <SinglePostConsultationBanner />
      </article>
    </main>
  )
}
