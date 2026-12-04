import { GUARANTEE, PRICES, SITE } from './config';
import { type Lang, LOCALE, path } from './i18n';
import { UI } from './i18n/ui';

/*
 * Dati strutturati (JSON-LD) per motori di ricerca e motori AI.
 * Base.astro mette in ogni pagina il grafo condiviso (studio, fondatore, sito);
 * le pagine aggiungono i propri nodi (es. Article, i piani di /pricing) e citano quelli condivisi per @id.
 */

export type LdNode = Record<string, unknown>;

/** @id stabile di un nodo condiviso, es. `https://spatalo.tech/#founder`. */
export const ldId = (site: URL, node: 'org' | 'founder' | 'website') => new URL(`/#${node}`, site).href;

/** Lo studio, il suo fondatore e il sito: uguali su ogni pagina. */
export function sharedGraph(site: URL, lang: Lang = 'it'): LdNode[] {
  // @id e url restano quelli della radice: è lo stesso studio e lo stesso sito in entrambe le lingue.
  const home = new URL('/', site).href;
  const description = UI[lang].description.replace('{days}', String(GUARANTEE.days));
  return [
    {
      '@type': 'Organization',
      '@id': ldId(site, 'org'),
      name: SITE.name,
      url: home,
      description,
      areaServed: 'Europe',
      founder: { '@id': ldId(site, 'founder') },
    },
    {
      '@type': 'Person',
      '@id': ldId(site, 'founder'),
      name: SITE.founder,
      jobTitle: 'Product Engineer',
      worksFor: { '@id': ldId(site, 'org') },
      // Il profilo LinkedIn è personale: identifica il fondatore, non lo studio.
      sameAs: [SITE.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': ldId(site, 'website'),
      name: SITE.name,
      url: home,
      inLanguage: [LOCALE.it, LOCALE.en],
      publisher: { '@id': ldId(site, 'org') },
    },
  ];
}

/** Un'offerta in euro, IVA esclusa. `unit` dice a cosa si riferisce il prezzo (mese, sprint, trimestre). */
function offerta(name: string, price: number, unit: LdNode): LdNode {
  return {
    '@type': 'Offer',
    name,
    price,
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: 'EUR',
      valueAddedTaxIncluded: false,
      ...unit,
    },
  };
}

const PIANI = {
  it: {
    month: 'mese',
    partner: ['Partner', 'Un product engineer senior dedicato, nel team del cliente, in abbonamento.', 'Partner mensile', 'Partner trimestrale'],
    team: [
      'Fractional Product Team',
      `${SITE.founder} come product lead, più un product engineer e un product designer senior. Si rinnova sprint per sprint.`,
      'Fractional Product Team a sprint',
      'Fractional Product Team a trimestre',
    ],
    sprint: 'sprint di 2 settimane',
    quarter: (n: number) => `trimestre (${n} sprint)`,
    mvp: ['MVP in 6 settimane', 'Dalla discovery al primo rilascio in produzione, con metriche dal giorno uno.'],
  },
  en: {
    month: 'month',
    partner: ['Partner', 'A dedicated senior product engineer inside your team, on a monthly subscription.', 'Partner monthly', 'Partner quarterly'],
    team: [
      'Fractional Product Team',
      `${SITE.founder} as product lead, plus a senior product engineer and a senior product designer. Renews sprint by sprint.`,
      'Fractional Product Team per sprint',
      'Fractional Product Team per quarter',
    ],
    sprint: '2-week sprint',
    quarter: (n: number) => `quarter (${n} sprints)`,
    mvp: ['MVP in 6 weeks', 'From discovery to the first production release, with metrics from day one.'],
  },
} as const;

/**
 * I piani della pagina /pricing come servizi dello studio, con le loro offerte.
 * I prezzi arrivano da PRICES (src/config.ts), come in home, /pricing e /llms.txt.
 */
export function pricingGraph(site: URL, lang: Lang = 'it'): LdNode[] {
  const pricing = new URL(path(lang, '/pricing/'), site).href;
  const p = PIANI[lang];
  const alMese: LdNode = { unitCode: 'MON', unitText: p.month };
  const servizio = (slug: string, name: string, description: string, offers: LdNode[]): LdNode => ({
    '@type': 'Service',
    '@id': `${pricing}#${slug}`,
    name,
    description,
    provider: { '@id': ldId(site, 'org') },
    url: pricing,
    offers: offers.map((o) => ({ ...o, url: pricing })),
  });

  return [
    servizio('partner', p.partner[0], p.partner[1], [
      offerta(p.partner[2], PRICES.partner.monthly, alMese),
      offerta(p.partner[3], PRICES.partner.quarterlyMonthly, {
        ...alMese,
        // Impegno di 3 mesi, pagato mese per mese.
        billingDuration: { '@type': 'QuantitativeValue', value: 3, unitCode: 'MON' },
      }),
    ]),
    servizio('team', p.team[0], p.team[1], [
      offerta(p.team[2], PRICES.team.sprint, { unitText: p.sprint }),
      offerta(p.team[3], PRICES.team.quarter, {
        unitCode: 'QAN',
        unitText: p.quarter(PRICES.team.sprintsPerQuarter),
      }),
    ]),
    servizio('mvp', p.mvp[0], p.mvp[1], [offerta(p.mvp[0], PRICES.mvp.monthly, alMese)]),
  ];
}

/** Caratteri che il serializzatore sostituisce con escape: `<` chiuderebbe lo script, U+2028/2029 rompono i parser. */
const ESCAPE: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

/** Serializza il grafo per un <script type="application/ld+json">, senza poterne chiudere il tag. */
export const ldJson = (nodes: LdNode[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(
    /[<>&\u2028\u2029]/g,
    (c) => ESCAPE[c],
  );

// Auto-verifica: il modulo viene importato da ogni pagina, quindi gira a ogni build.
if (ldJson([{ t: '</script><!--' }]).includes('<')) {
  throw new Error('ldJson: il serializzatore lascia passare `<`, che potrebbe chiudere il tag <script>.');
}

/** Un articolo (caso studio o release) come Article, citando per @id i nodi condivisi (autore, editore). */
export function articleNode({
  site,
  url,
  headline,
  description,
  published,
  updated,
  lang = 'it',
}: {
  site: URL;
  url: string;
  headline: string;
  description: string;
  published?: string;
  updated?: string;
  /** lingua del testo dell'articolo */
  lang?: 'it' | 'en';
}): LdNode {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    // Niente markup nella descrizione: il testo arriva così com'è anche nei risultati di ricerca.
    description: description.replace(/<[^>]*>/g, ''),
    url,
    mainEntityOfPage: url,
    inLanguage: LOCALE[lang],
    author: { '@id': ldId(site, 'founder') },
    publisher: { '@id': ldId(site, 'org') },
    ...(published && { datePublished: published }),
    ...(updated && { dateModified: updated }),
  };
}
