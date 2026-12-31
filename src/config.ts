// Garanzia del primo mese sul piano Partner. I giorni vivono qui: se cambiano,
// si aggiornano da soli home, pricing, benvenuto, termini e la meta description.
const guaranteeDays = 5;

export const GUARANTEE = {
  days: guaranteeDays,
  // Titolo della promessa, usato come etichetta nei box garanzia.
  label: 'Garanzia primo mese',
  // Formulazione estesa, per i box garanzia di home e pricing.
  claim: `primo deploy in produzione entro ${guaranteeDays} giorni lavorativi dal kickoff, o il primo mese è gratis`,
} as const;

// Dati di contatto e link esterni, in un posto solo.
export const SITE = {
  name: 'Spatalo',
  founder: 'Omar De Angelis',
  // Foto della Firma in fondo alle release: 192×192, ritagliata sul viso.
  founderPhoto: '/firma/omar.jpg',
  role: 'Studio di product engineering',
  // Titolo e descrizione di default delle pagine, per lingua, stanno in src/i18n/ui.ts.
  calUrl: 'https://cal.com/omar-de-angelis-n0ghex/just-talk',
  email: 'omardeangelis.business@gmail.com',
  linkedin: 'https://www.linkedin.com/in/omar-de-angelis/',
} as const;

// Capienza del piano Partner. Quando un abbonamento parte o si chiude,
// aggiorna `taken` e pusha: con almeno uno slot libero il sito vende il Partner,
// con gli slot finiti vende il Fractional Team (vedi LEAD_PLAN).
export const SLOTS = {
  total: 2,
  taken: 2,
};

export const PARTNER_SLOTS_FREE = Math.max(0, SLOTS.total - SLOTS.taken);

// Il piano che il sito mette davanti: badge e testi della home, tab e card aperte per prime,
// confronto, metadati, dati strutturati, /llms.txt e banner delle release.
export const LEAD_PLAN: 'partner' | 'team' = PARTNER_SLOTS_FREE > 0 ? 'partner' : 'team';

// L'ordine in cui home, /pricing, JSON-LD e /llms.txt presentano i due piani: quello in primo piano per primo.
export const PLAN_ORDER = LEAD_PLAN === 'team' ? (['team', 'partner'] as const) : (['partner', 'team'] as const);

// Sceglie la variante di un testo (o di un dato) per il piano in primo piano.
export function byLeadPlan<T>(variants: { partner: T; team: T }): T {
  return variants[LEAD_PLAN];
}

// Prezzi, in euro interi. Cambia qui: home, pricing (testo e JSON-LD) e /llms.txt si aggiornano
// da soli, compresi risparmi, prezzo a sprint e i "da …" (calcolati sotto).
const partnerMonthly = 2400;
const partnerQuarterlyMonthly = 2200;
const teamSprint = 5000;
const teamQuarter = 28000;
const teamSprintsPerQuarter = 6;

export const PRICES = {
  partner: {
    monthly: partnerMonthly,
    quarterlyMonthly: partnerQuarterlyMonthly,
    quarterSaving: (partnerMonthly - partnerQuarterlyMonthly) * 3,
    from: Math.min(partnerMonthly, partnerQuarterlyMonthly),
  },
  team: {
    sprint: teamSprint,
    quarter: teamQuarter,
    sprintsPerQuarter: teamSprintsPerQuarter,
    quarterPerSprint: Math.round(teamQuarter / teamSprintsPerQuarter),
    quarterSaving: teamSprint * teamSprintsPerQuarter - teamQuarter,
    // Il "da …" del Team resta lo sprint singolo.
    from: teamSprint,
  },
  mvp: {
    monthly: 4500,
  },
} as const;

// Solo il numero con il separatore delle migliaia ("2.400"): il simbolo € lo
// aggiunge chi lo usa. Il formattatore è creato qui dentro perché questo file
// finisce anche nel bundle del client.
export function formatEuro(n: number, lang: 'it' | 'en' = 'it'): string {
  return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'it-IT', { useGrouping: 'always', maximumFractionDigits: 0 }).format(n);
}

// Prototipi da mandare ai clienti, serviti su /p/<slug>. Il codice di ognuno
// vive in src/prototypes/<slug>/ (lo slug è anche il nome della cartella).
// `visible: false` lo toglie dalla build di produzione, ma in locale
// (npm run dev) resta raggiungibile. Per pubblicarlo: true e push.
// `pages` elenca le pagine interne, una per rotta del router del prototipo:
// '' è la prima pagina, 'dettaglio' diventa /p/<slug>/dettaglio.
type Prototype = {
  slug: string;
  client: string;
  title: string;
  pages: string[];
  visible: boolean;
};

export const PROTOTYPES: Prototype[] = [
  {
    // Modello da copiare per i prototipi veri, mai pubblicato.
    slug: 'esempio-4k9x2',
    client: 'Esempio',
    title: 'Prototipo di esempio',
    pages: ['', 'dettaglio'],
    visible: false,
  },
];

// Progetti ammessi nel log degli articoli. Un progetto nuovo si aggiunge qui; il nome di un cliente non va mai qui:
// per un cliente in white label si usa "Cliente in white label".
export const PROJECTS = ['Valueize', 'SeVedemo', 'brain-manager', 'Agenda Wave', 'Cliente in white label'] as const;
