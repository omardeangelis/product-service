/* Etichette fisse del template dei casi studio (src/views/CaseStudy.astro). */
import type { Lang } from './index';

export const CASE_STUDY = {
  it: {
    meta: { client: 'Cliente', role: 'Ruolo', duration: 'Durata' },
    section: {
      context: 'Contesto',
      problem: 'Problema',
      results: 'Risultati',
      solution: 'Soluzione',
      tryIt: 'Prova tu stesso',
      underTheHood: 'Sotto il cofano',
      extra: 'La chicca',
      challenges: 'Sfide',
      beforeAfter: 'Prima / Dopo',
      client: 'Il cliente',
    },
    changed: 'Cosa è cambiato davvero.',
    before: 'Prima',
    after: 'Dopo',
    cta: 'Prenota una call di 30 min',
    more: 'Altri casi studio',
  },
  en: {
    meta: { client: 'Client', role: 'Role', duration: 'Duration' },
    section: {
      context: 'Context',
      problem: 'Problem',
      results: 'Results',
      solution: 'Solution',
      tryIt: 'Try it yourself',
      underTheHood: 'Under the hood',
      extra: 'The extra mile',
      challenges: 'Challenges',
      beforeAfter: 'Before / After',
      client: 'The client',
    },
    changed: 'What actually changed.',
    before: 'Before',
    after: 'After',
    cta: 'Book a 30-minute call',
    more: 'More case studies',
  },
} satisfies Record<Lang, unknown>;
