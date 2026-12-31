/*
 * Dati e logica della board "Confronto": 4 corsie x 4 colonne, 3 sprint da 10 giorni lavorativi.
 * Modulo puro: lo importano sia il componente Astro (build) sia lo script nel browser.
 */
import { GUARANTEE, byLeadPlan } from '../config.ts';

export const SPRINTS = 3;
export const SPRINT_DAYS = 10;
/** millisecondi di animazione per giorno lavorativo */
export const MS_PER_DAY = 150;

export const COLUMNS = ['Da fare', 'In corso', 'In review', 'In produzione'] as const;

export const LANES = [
  // la corsia di Spatalo porta il nome del piano in primo piano (LEAD_PLAN)
  { key: 'pe', ...byLeadPlan({ partner: { name: 'Product Engineer', sub: 'in abbonamento' }, team: { name: 'Fractional Team', sub: 'a sprint' } }), seedStatus: 'Kickoff fatto, si parte' },
  { key: 'freelancer', name: 'Freelancer', sub: 'classico', seedStatus: 'Cerco un freelancer' },
  { key: 'agenzia', name: 'Agenzia', sub: '', seedStatus: 'Richiesta di preventivo' },
  { key: 'assunzione', name: 'Assunzione', sub: 'interna', seedStatus: 'Annuncio pubblicato' },
] as const;

export const SEED_CODE = 'ONB-142';
export const SEED_TITLE = 'Nuovo onboarding';

/**
 * Testi in inglese della board, per /en/. Le chiavi sono i testi italiani scritti sopra e negli eventi:
 * `tr` li traduce in build (componente) e nel browser (script). Un testo senza voce resta in italiano,
 * e il controllo in fondo al modulo fa fallire la build se ne manca uno.
 */
export const EN: Record<string, string> = {
  'Da fare': 'To do',
  'In corso': 'In progress',
  'In review': 'In review',
  'In produzione': 'In production',
  'Product Engineer': 'Product Engineer',
  'in abbonamento': 'on subscription',
  'Fractional Team': 'Fractional Team',
  'a sprint': 'by the sprint',
  Freelancer: 'Freelancer',
  classico: 'classic',
  Agenzia: 'Agency',
  Assunzione: 'Hiring',
  interna: 'in-house',
  'Kickoff fatto, si parte': 'Kickoff done, starting',
  'Cerco un freelancer': 'Looking for a freelancer',
  'Richiesta di preventivo': 'Quote requested',
  'Annuncio pubblicato': 'Job post published',
  'Nuovo onboarding': 'New onboarding',
  'Scope deciso con te': 'Scope agreed with you',
  'PR aperta': 'PR open',
  'Trovato: inizia tra 2 settimane': 'Found: starts in 2 weeks',
  'Preventivo: 3 settimane di stima': 'Quote: 3 weeks to estimate',
  'Export PDF': 'PDF export',
  'Prossimo sprint': 'Next sprint',
  '48 candidature da leggere': '48 applications to read',
  'In sviluppo': 'In development',
  'In sviluppo, 3 giorni a settimana': 'In development, 3 days a week',
  'Preventivo approvato, rev. 2': 'Quote approved, rev. 2',
  'Colloqui: 2 di 8': 'Interviews: 2 of 8',
  'Refactor billing': 'Billing refactor',
  'Offline da 2 giorni': 'Offline for 2 days',
  'In attesa del team': 'Waiting for the team',
  'Di nuovo online': 'Back online',
  'Kickoff con il team assegnato': 'Kickoff with the assigned team',
  'Colloqui: 6 di 8': 'Interviews: 6 of 8',
  'PR aperta: brief da chiarire': 'PR open: brief unclear',
  'Dashboard attivazione': 'Activation dashboard',
  'Ancora in recruiting: 4-6 mesi': 'Still recruiting: 4-6 months',
};

export type BoardLang = 'it' | 'en';
/** Il testo nella lingua della board. */
export const tr = (s: string, lang: BoardLang) => (lang === 'en' ? (EN[s] ?? s) : s);

/** Etichette fisse della board e della vista statica, per lingua. */
export const UI_BOARD = {
  it: {
    eyebrow: 'Confronto',
    title: 'Diverso nel modello.<br />Migliore nel metodo.',
    lead: byLeadPlan({ partner: 'Abbonamento, priorità decise a ogni sprint, demo settimanali e rilasci continui.', team: 'Prezzo fisso a sprint, priorità decise insieme, demo settimanali e rilasci continui.' }),
    of: 'di',
    replay: 'Rivedi gli sprint',
    board: 'Board dei primi tre sprint',
    mode: 'Modo di lavorare',
    inProd: (n: number) => `${n} in produzione`,
    sameTicket: (n: number) => `Lo stesso ticket, dato a tutti. Dopo ${n} sprint:`,
    after: (title: string, n: number) => `${title} dopo ${n} sprint`,
    reached: (col: string) => `Arrivato a: ${col}`,
    shippedIn: (n: number) => `In produzione nello sprint ${n}`,
    more: (n: number, list: string) => `poi altri ${n}: ${list}`,
    note: 'Scenario tipico: tempi medi di partenza, non un cliente reale.',
  },
  en: {
    eyebrow: 'Compare',
    title: 'A different model.<br />A better method.',
    lead: byLeadPlan({ partner: 'Subscription, priorities set every sprint, weekly demos and continuous releases.', team: 'Fixed price per sprint, priorities set together, weekly demos and continuous releases.' }),
    of: 'of',
    replay: 'Replay the sprints',
    board: 'Board of the first three sprints',
    mode: 'Way of working',
    inProd: (n: number) => `${n} in production`,
    sameTicket: (n: number) => `The same ticket, given to everyone. After ${n} sprints:`,
    after: (title: string, n: number) => `${title} after ${n} sprints`,
    reached: (col: string) => `Reached: ${col}`,
    shippedIn: (n: number) => `In production in sprint ${n}`,
    more: (n: number, list: string) => `then ${n} more: ${list}`,
    note: 'Typical scenario: average start-up times, not a real client.',
  },
} as const;

export type Ev = {
  d: number;
  id: string;
  col?: number;
  st?: string;
  warn?: boolean;
  ship?: boolean;
  add?: { code: string; title: string };
};

export type Ticket = {
  id: string;
  code: string;
  title: string;
  status: string;
  warn: boolean;
  shipped: boolean;
};

export type LaneState = { key: string; cells: Ticket[][]; shipped: number };
export type BoardState = { lanes: LaneState[] };

/** corsia di un ticket: `pe-2` -> `pe` */
export function laneOf(id: string): string {
  return id.split('-')[0];
}

/**
 * Scenario tipico, in giorni lavorativi. Il primo ticket del Product Engineer segue la garanzia
 * (`days`): in review 2 giorni prima, in produzione il giorno `days`.
 */
export function buildEvents(days: number): Ev[] {
  if (!Number.isInteger(days) || days < 5 || days > 8) {
    throw new Error(
      `GUARANTEE.days deve essere tra 5 e 8 (ora ${days}): sotto 5 due spostamenti dello stesso ticket distano meno di 2 giorni e si sovrappongono; sopra 8 il nuovo ticket compare meno di 2 giorni prima di spostarsi al giorno 11`,
    );
  }
  const G = days;
  const events: Ev[] = [
    // sprint 1
    { d: 1, id: 'pe-1', col: 1, st: 'Scope deciso con te' },
    { d: G - 2, id: 'pe-1', col: 2, st: 'PR aperta' },
    { d: 4, id: 'freelancer-1', st: 'Trovato: inizia tra 2 settimane' },
    { d: G, id: 'pe-1', col: 3, ship: true },
    { d: 5, id: 'agenzia-1', st: 'Preventivo: 3 settimane di stima' },
    { d: G + 1, id: 'pe-2', add: { code: 'PDF-77', title: 'Export PDF' }, st: 'Prossimo sprint' },
    { d: 8, id: 'assunzione-1', st: '48 candidature da leggere' },
    // sprint 2
    { d: 11, id: 'pe-2', col: 1, st: 'In sviluppo' },
    { d: 11, id: 'freelancer-1', col: 1, st: 'In sviluppo, 3 giorni a settimana' },
    { d: 12, id: 'agenzia-1', st: 'Preventivo approvato, rev. 2' },
    { d: 14, id: 'pe-2', col: 2, st: 'PR aperta' },
    { d: 15, id: 'assunzione-1', st: 'Colloqui: 2 di 8' },
    { d: 16, id: 'pe-2', col: 3, ship: true },
    { d: 17, id: 'pe-3', add: { code: 'BIL-31', title: 'Refactor billing' }, st: 'Prossimo sprint' },
    { d: 17, id: 'freelancer-1', st: 'Offline da 2 giorni', warn: true },
    { d: 18, id: 'agenzia-1', st: 'In attesa del team' },
    { d: 19, id: 'freelancer-1', st: 'Di nuovo online', warn: false },
    // sprint 3
    { d: 21, id: 'pe-3', col: 1, st: 'In sviluppo' },
    { d: 21, id: 'agenzia-1', col: 1, st: 'Kickoff con il team assegnato' },
    { d: 23, id: 'assunzione-1', st: 'Colloqui: 6 di 8' },
    { d: 22, id: 'freelancer-1', col: 2, st: 'PR aperta: brief da chiarire' },
    { d: 24, id: 'pe-3', col: 2, st: 'PR aperta' },
    { d: 26, id: 'pe-3', col: 3, ship: true },
    { d: 27, id: 'pe-4', add: { code: 'KPI-12', title: 'Dashboard attivazione' }, st: 'Prossimo sprint' },
    // il freelancer chiude il suo primo ticket a fine sprint 3: tre volte il tempo del Product Engineer
    { d: 27, id: 'freelancer-1', col: 3, ship: true },
    { d: 30, id: 'assunzione-1', st: 'Ancora in recruiting: 4-6 mesi', warn: true },
  ];
  // sort stabile: a parità di giorno resta l'ordine scritto sopra
  return events.sort((a, b) => a.d - b.d);
}

export const EVENTS: Ev[] = buildEvents(GUARANTEE.days);

// Ogni testo visibile della board deve avere la sua traduzione: un evento nuovo senza voce in EN fa fallire la build.
{
  const testi = [
    ...COLUMNS,
    SEED_TITLE,
    ...LANES.flatMap((l) => [l.name, l.sub, l.seedStatus].filter(Boolean)),
    ...EVENTS.flatMap((e) => [e.st, e.add?.title].filter((x): x is string => !!x)),
  ];
  const mancanti = [...new Set(testi)].filter((t) => !(t in EN));
  if (mancanti.length) throw new Error(`src/data/confronto.ts: manca la traduzione inglese di ${mancanti.map((t) => `"${t}"`).join(', ')}`);
}

/** Stato della board dopo aver applicato tutti gli eventi con `d <= day`. Pura: oggetti nuovi a ogni chiamata. */
export function stateAt(day: number, events: Ev[] = EVENTS): BoardState {
  const lanes: LaneState[] = LANES.map((l) => ({
    key: l.key,
    cells: COLUMNS.map((_, c) =>
      c === 0
        ? [{ id: `${l.key}-1`, code: SEED_CODE, title: SEED_TITLE, status: l.seedStatus, warn: false, shipped: false }]
        : [],
    ),
    shipped: 0,
  }));

  for (const ev of events) {
    if (ev.d > day) continue;
    const lane = lanes.find((l) => l.key === laneOf(ev.id));
    if (!lane) continue;
    if (ev.add) {
      lane.cells[0].push({
        id: ev.id,
        code: ev.add.code,
        title: ev.add.title,
        status: ev.st ?? '',
        warn: false,
        shipped: false,
      });
    }
    let from = -1;
    let ticket: Ticket | undefined;
    lane.cells.forEach((cell, c) => {
      const t = cell.find((x) => x.id === ev.id);
      if (t) {
        from = c;
        ticket = t;
      }
    });
    if (!ticket) continue;
    if (ev.st !== undefined && !ev.add) ticket.status = ev.st;
    if (ev.warn !== undefined) ticket.warn = ev.warn;
    if (ev.ship) ticket.shipped = true;
    if (ev.col !== undefined && ev.col !== from) {
      lane.cells[from] = lane.cells[from].filter((x) => x !== ticket);
      lane.cells[ev.col].push(ticket);
    }
  }

  for (const lane of lanes) lane.shipped = lane.cells.flat().filter((t) => t.shipped).length;
  return { lanes };
}
