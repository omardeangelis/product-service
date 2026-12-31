/*
 * Testi del layout condiviso (Base.astro): nav, footer, CTA flottante, metadati di default.
 * Titolo e descrizione seguono il piano in primo piano (LEAD_PLAN in src/config.ts).
 * Le stringhe con HTML inline sono rese con set:html.
 */
import { byLeadPlan } from '../config';
import type { Lang } from './index';

export const UI = {
  it: {
    title: byLeadPlan({ partner: 'Spatalo — Product engineering in abbonamento', team: 'Spatalo — Product engineering con un Fractional Team' }),
    description:
      byLeadPlan({ partner: 'Un product engineer senior nel tuo team, a prezzo fisso mensile. Primo deploy in produzione entro {days} giorni o il primo mese è gratis. Pause libere.', team: 'Un product team senior per la tua startup, a prezzo fisso per sprint: product lead, engineer e designer. Requisiti chiari prima del codice, nessun rinnovo automatico.' }),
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
    title: byLeadPlan({ partner: 'Spatalo — Product engineering on subscription', team: 'Spatalo — Product engineering with a Fractional Team' }),
    description:
      byLeadPlan({ partner: 'A senior product engineer inside your team, at a fixed monthly price. First production deploy within {days} days or the first month is free. Pause anytime.', team: 'A senior product team for your startup, at a fixed price per sprint: product lead, engineer and designer. Clear requirements before code, no automatic renewal.' }),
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
