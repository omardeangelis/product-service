/*
 * Testi del layout condiviso (Base.astro): nav, footer, CTA flottante, metadati di default.
 * Le stringhe con HTML inline sono rese con set:html.
 */
import type { Lang } from './index';

export const UI = {
  it: {
    title: 'Spatalo — Product engineering in abbonamento',
    description:
      'Un product engineer senior nel tuo team, a prezzo fisso mensile. Primo deploy in produzione entro {days} giorni o il primo mese è gratis. Pause libere.',
    ogImageAlt: 'spatalo.tech — Building products that solve real problems. Product engineering in abbonamento.',
    nav: { how: 'Come funziona', compare: 'Confronto', showcase: 'Showcase', pricing: 'Prezzi', cta: 'Prenota una call' },
    backCases: '← Tutti i casi studio',
    backArticles: '← Tutti gli articoli',
    footer: (name: string, founder: string) => `© 2026 ${name}, lo studio di product engineering fondato da ${founder}`,
    terms: 'Termini',
    float: { long: 'Review gratuita del tuo prodotto.', short: 'Prenota 30 minuti' },
    langSwitch: { label: 'English', short: 'EN', title: 'Read this page in English' },
  },
  en: {
    title: 'Spatalo — Product engineering on subscription',
    description:
      'A senior product engineer inside your team, at a fixed monthly price. First production deploy within {days} days or the first month is free. Pause anytime.',
    ogImageAlt: 'spatalo.tech — Building products that solve real problems. Product engineering on subscription.',
    nav: { how: 'How it works', compare: 'Compare', showcase: 'Showcase', pricing: 'Pricing', cta: 'Book a call' },
    backCases: '← All case studies',
    backArticles: '← All articles',
    footer: (name: string, founder: string) => `© 2026 ${name}, the product engineering studio founded by ${founder}`,
    terms: 'Terms (Italian)',
    float: { long: 'Free review of your product.', short: 'Book 30 minutes' },
    langSwitch: { label: 'Italiano', short: 'IT', title: 'Leggi questa pagina in italiano' },
  },
} satisfies Record<Lang, unknown>;
