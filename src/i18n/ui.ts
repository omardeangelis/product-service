/*
 * Testi del layout condiviso (Base.astro): nav, footer, CTA flottante, metadati di default.
 * Le stringhe con HTML inline sono rese con set:html.
 */
import type { Lang } from './index';

export const UI = {
  it: {
    title: 'Spatalo — Fractional product team e product engineering in abbonamento',
    description:
      'Un product team senior nella tua startup, a prezzo fisso. Primo deploy in produzione entro {days} giorni o il primo mese è gratis. Stesso fuso orario, fatturazione in euro, pause libere.',
    ogImageAlt: 'spatalo.tech — Building products that solve real problems. Product engineering in abbonamento.',
    nav: { how: 'Come funziona', method: 'Metodo', compare: 'Confronto', showcase: 'Showcase', pricing: 'Prezzi', cta: 'Prenota una call' },
    backCases: '← Tutti i casi studio',
    backArticles: '← Tutti gli articoli',
    footer: (name: string, founder: string) => `© 2026 ${name}, lo studio di product engineering fondato da ${founder}`,
    terms: 'Termini',
    float: { long: 'Review gratuita del tuo prodotto.', short: 'Prenota 30 minuti' },
    langSwitch: { label: 'English', title: 'Read this page in English' },
  },
  en: {
    title: 'Spatalo — Fractional product team for European startups',
    description:
      'A senior product team inside your startup, at a fixed monthly price. First production deploy within {days} working days or the first month is free. Your time zone, invoiced in euro, pause anytime.',
    ogImageAlt: 'spatalo.tech — Building products that solve real problems. Fractional product team for startups.',
    nav: { how: 'How it works', method: 'Method', compare: 'Compare', showcase: 'Work', pricing: 'Pricing', cta: 'Book a call' },
    backCases: '← All case studies',
    backArticles: '← All articles',
    footer: (name: string, founder: string) => `© 2026 ${name}, the product engineering studio founded by ${founder}`,
    terms: 'Terms (Italian)',
    float: { long: 'Free review of your product.', short: 'Book 30 minutes' },
    langSwitch: { label: 'Italiano', title: 'Leggi questa pagina in italiano' },
  },
} satisfies Record<Lang, unknown>;
