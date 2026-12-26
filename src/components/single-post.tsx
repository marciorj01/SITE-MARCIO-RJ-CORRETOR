'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import type { Article, Category } from '@/types/content'
import { Icon } from './icons'
import { MediaImage } from './ui'

interface SinglePostProps {
  article: Article
  category?: Category | null
  relatedArticles?: Article[]
}

export function SinglePostBreadcrumb({
  article,
  category,
}: {
  article: Article
  category?: Category | null
}) {
  const [copied, setCopied] = useState(false)

  const shareWhatsApp = () => {
    if (typeof window === 'undefined') return
    const text = encodeURIComponent(`Análise Imobiliária: ${article.title}\n${window.location.href}`)
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const shareLinkedIn = () => {
    if (typeof window === 'undefined') return
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const copyUrl = async () => {
    if (typeof window === 'undefined') return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch {
      // fallback
    }
  }

  return (
    <section className="w-full bg-[#FFFFFF] pt-8 pb-5 border-b border-[#E5E2DD]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        {/* Breadcrumb Links */}
        <nav
          aria-label="Navegação Estrutural"
          className="flex flex-wrap items-center gap-2 mb-4 text-[#687581] text-[12px] font-medium"
        >
          <Link href="/" className="hover:text-[#102B42] transition-colors">
            Início
          </Link>
          <span className="opacity-40 text-[10px]">/</span>
          <Link href="/conteudo" className="hover:text-[#102B42] transition-colors">
            Conteúdo
          </Link>
          <span className="opacity-40 text-[10px]">/</span>
          <span className="text-[#102B42] font-semibold">
            {category?.name || article.badgeCategory || 'Análises de Mercado & Viabilidade'}
          </span>
        </nav>

        {/* Badges & Share Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#FFDB9E]/50 text-[#795E2D] text-[11px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#745A29]" />
              {article.format === 'report' ? 'Estudo Especial' : 'Lançamento Exclusivo'}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#F6F3EE] text-[#102B42] text-[11px] font-semibold uppercase tracking-wider">
              <Icon name="trending" className="size-3.5 text-[#745A29]" />
              {category?.name || 'Estudo de Viabilidade Financeira & ROI'}
            </span>
          </div>

          {/* Social Share Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-[#687581] hidden md:inline font-medium">Compartilhar:</span>
            <button
              onClick={shareWhatsApp}
              type="button"
              className="w-8 h-8 rounded bg-[#F6F3EE] hover:bg-[#E5E2DD] flex items-center justify-center text-[#102B42] hover:text-[#745A29] transition-colors"
              title="Compartilhar no WhatsApp"
            >
              <Icon name="whatsapp" className="size-4" />
            </button>
            <button
              onClick={shareLinkedIn}
              type="button"
              className="w-8 h-8 rounded bg-[#F6F3EE] hover:bg-[#E5E2DD] flex items-center justify-center text-[#102B42] hover:text-[#745A29] transition-colors"
              title="Compartilhar no LinkedIn"
            >
              <Icon name="share" className="size-4" />
            </button>
            <button
              onClick={copyUrl}
              type="button"
              className="w-8 h-8 rounded bg-[#F6F3EE] hover:bg-[#E5E2DD] flex items-center justify-center text-[#102B42] hover:text-[#745A29] transition-colors relative"
              title="Copiar Link"
            >
              <Icon name="copy" className="size-4" />
              {copied && (
                <span className="absolute -top-7 right-0 bg-[#102B42] text-white text-[10px] py-0.5 px-2 rounded shadow-md whitespace-nowrap">
                  Copiado!
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Publication Meta Info */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-6 mt-4 pt-2 text-[#687581] text-[12px]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#102B42] text-[#FFDB9E] flex items-center justify-center font-bold text-[10px]">
              MR
            </span>
            <span className="font-semibold text-[#102B42]">Márcio Rogério</span>
            <span className="text-[#745A29] tracking-widest text-[11px] font-medium">
              (CRECI F-59.138-F)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="calendar" className="size-4 opacity-75" />
            <span>{article.readingTime || 8} min de leitura técnica</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="verified" className="size-4 text-[#745A29]" />
            <span>Dados Auditados & Atualizados</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SinglePostHero({ article }: { article: Article }) {
  return (
    <section className="w-full bg-[#FFFFFF] pt-10 pb-12">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="font-display text-[32px] sm:text-[44px] lg:text-[52px] text-[#102B42] font-bold tracking-tight leading-[1.1] mb-6">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="text-[17px] sm:text-[19px] text-[#43474D] leading-relaxed font-normal">
              {article.subtitle}
            </p>
          )}
        </div>

        {/* 16:9 Hero Image Banner */}
        <div className="mt-8 group">
          <div className="relative w-full aspect-[16/9] max-h-[640px] rounded-lg overflow-hidden bg-[#F0EDE8] shadow-md border border-[#E5E2DD]">
            <MediaImage
              media={article.cover}
              priority
              sizes="(max-width: 1400px) 100vw, 1320px"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102B42]/75 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
              <span className="text-[12px] tracking-wide bg-[#102B42]/80 backdrop-blur-md px-3.5 py-1.5 rounded text-[#FCF9F4] font-medium border border-white/10">
                {typeof article.cover === 'object' && article.cover?.alt
                  ? article.cover.alt
                  : 'Perspectiva arquitetônica de referência — Curadoria Márcio Rogério.'}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#FFDEA8] bg-[#102B42]/90 backdrop-blur-md px-3 py-1.5 rounded shrink-0 font-bold border border-[#FFDEA8]/30">
                {article.locationBadge || 'Sul & Serras Gaúchas'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SinglePostKpis({ article }: { article: Article }) {
  // If article has custom KPIs, use them; otherwise use standard executive metrics
  const kpis = article.kpis && article.kpis.length > 0 ? article.kpis : [
    {
      label: 'VGV Consolidado',
      value: 'R$ 84M',
      subvalue: 'Unidades e cotas selecionadas',
      icon: 'layers',
    },
    {
      label: 'Ticket Médio m²',
      value: 'R$ 19.800',
      subvalue: 'Curva ascendente na entrega',
      icon: 'area',
    },
    {
      label: 'TIR Projetada',
      value: '19,4% a.a.',
      subvalue: 'Cenário base ponderado',
      icon: 'chart',
    },
    {
      label: 'Yield de Locação',
      value: '9,8% – 13,2%',
      subvalue: 'Operação short-stay boutique',
      icon: 'hotel',
    },
  ]

  return (
    <section className="w-full bg-[#FCF9F4] py-8 border-y border-[#E5E2DD]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {kpis.map((kpi, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] p-6 rounded-lg shadow-sm border border-[#E5E2DD] flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3 text-[#687581]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#745A29]">
                  {kpi.label}
                </span>
                <Icon name={(kpi.icon as any) || 'trending'} className="size-5 text-[#745A29]" />
              </div>
              <div className="space-y-1">
                <div className="font-display text-[28px] sm:text-[32px] text-[#102B42] font-bold tracking-tight">
                  {kpi.value}
                </div>
                {kpi.subvalue && (
                  <p className="text-[12px] text-[#687581] font-medium leading-tight">
                    {kpi.subvalue}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SinglePostDownloadCta({ article }: { article: Article }) {
  const whatsappUrl = `https://wa.me/5541991080293?text=${encodeURIComponent(
    `Olá Márcio, li o artigo "${article.title}" e gostaria de receber a lâmina técnica e conversar sobre oportunidades.`,
  )}`

  return (
    <section className="w-full bg-[#FFFFFF] py-14">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="rounded-2xl bg-[#F0EDE8] p-8 md:p-12 relative overflow-hidden shadow-sm border border-[#E5E2DD]">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FFDB9E] text-[#795E2D] text-[11px] font-bold uppercase tracking-wider">
              <Icon name="download" className="size-3.5" />
              Material Restrito para Investidores
            </div>
            <h2 className="font-display text-[26px] sm:text-[34px] text-[#102B42] font-bold leading-tight">
              Deseja receber a planilha de viabilidade completa em Excel e a tabela de preços de lançamento?
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#43474D] leading-relaxed">
              Tenha acesso à lâmina confidencial com fluxo descontado mês a mês, memorial de acabamentos em alta definição e opções de plantas em formato digital.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={article.downloadPdfUrl || '#'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#102B42] hover:bg-[#1A3D5D] text-white text-[13px] font-semibold tracking-wider uppercase transition-all shadow-sm"
              >
                <Icon name="document" className="size-4" />
                {article.downloadPdfLabel || 'Baixar Estudo Completo em PDF ↗'}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFDB9E] hover:bg-[#E4C287] text-[#102B42] text-[13px] font-bold tracking-wider uppercase transition-all shadow-sm"
              >
                <Icon name="whatsapp" className="size-4" />
                Falar com Márcio Rogério ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SinglePostConsultationBanner() {
  return (
    <section className="w-full bg-[#102B42] text-white py-14 px-6 lg:px-8 border-t border-[#FFDB9E]/20">
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFDEA8]">
            Atendimento Privado & Imediato
          </span>
          <h2 className="font-display text-[28px] sm:text-[34px] text-[#FCF9F4] font-bold">
            Deseja falar diretamente com Márcio Rogério?
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#A7B9C9] max-w-xl">
            Conecte-se pelo WhatsApp para assessoria confidencial, envio de lâminas restritas ou agendamento de visita guiada.
          </p>
        </div>
        <div className="shrink-0">
          <a
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#FFDB9E] hover:bg-[#E4C287] text-[#102B42] text-[13px] font-bold tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(0,0,0,0.25)]"
            href="https://wa.me/5541991080293?text=Ol%C3%A1%20M%C3%A1rcio,%20gostaria%20de%20conversar%20sobre%20investimentos%20imobili%C3%A1rios."
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="whatsapp" className="size-5" />
            Iniciar Conversa no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export function SinglePostRelatedArticles({
  articles,
}: {
  articles: Article[]
}) {
  if (!articles || articles.length === 0) return null

  return (
    <section className="w-full bg-[#FCF9F4] py-16 border-t border-[#E5E2DD]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#745A29] font-bold block mb-1">
              Curadoria Editorial
            </span>
            <h2 className="font-display text-[26px] sm:text-[32px] text-[#102B42] font-bold">
              Análises & Artigos Relacionados
            </h2>
          </div>
          <Link
            href="/conteudo"
            className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#102B42] hover:text-[#745A29] transition-colors"
          >
            Ver todas as publicações ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] rounded-lg overflow-hidden shadow-sm border border-[#E5E2DD] hover:shadow-md transition-shadow group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#F0EDE8] relative">
                  <MediaImage
                    media={item.cover}
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#FFFFFF]/90 backdrop-blur-sm px-2.5 py-1 rounded text-[#102B42] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {typeof item.category === 'object' && item.category?.name
                        ? item.category.name
                        : 'Inteligência'}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-2.5">
                  <span className="text-[12px] text-[#687581] font-medium block">
                    {item.readingTime || 6} min de leitura
                  </span>
                  <h3 className="font-display text-[19px] text-[#102B42] font-bold group-hover:text-[#745A29] transition-colors leading-snug">
                    <Link href={`/conteudo/${item.slug}`}>{item.title}</Link>
                  </h3>
                  {item.subtitle && (
                    <p className="text-[13px] text-[#43474D] line-clamp-2 leading-relaxed">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/conteudo/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#102B42] group-hover:text-[#745A29] transition-colors uppercase tracking-wider"
                >
                  Ler análise completa ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
