/*
 * Testi e date condivisi tra pagine (build) e script del browser. Modulo puro: nessun import, solo sintassi TS
 * cancellabile, così Node lo esegue direttamente. Le date sono giorni di calendario "YYYY-MM-DD".
 */

export type Tag = 'caso-studio' | 'release';
export type TagFilter = 'all' | Tag;
/** Lingua dei testi: 'it' (radice del sito) o 'en' (/en/). */
type Lingua = 'it' | 'en';

/** I filtri, nell'ordine in cui compaiono. */
export const TAGS: { id: TagFilter; label: string }[] = [
  { id: 'all', label: 'Tutti' },
  { id: 'caso-studio', label: 'Casi studio' },
  { id: 'release', label: 'Release' },
];
const TAG_LABEL_EN: Record<TagFilter, string> = { all: 'All', 'caso-studio': 'Case studies', release: 'Releases' };

/** I filtri con le etichette nella lingua della pagina. */
export const tagsIn = (lang: Lingua = 'it') =>
  lang === 'en' ? TAGS.map((t) => ({ ...t, label: TAG_LABEL_EN[t.id] })) : TAGS;

export const isTag = (x: string): x is TagFilter => TAGS.some((t) => t.id === x);

/** Lingua di una pagina nel browser, dall'attributo lang di <html>. */
export const linguaPagina = (doc: Document = document): Lingua => (doc.documentElement.lang === 'en' ? 'en' : 'it');

/** Indirizzo dello showcase nella lingua della pagina. */
export const showcasePath = (lang: Lingua = 'it') => (lang === 'en' ? '/en/showcase/' : '/showcase/');

/** Testo del link verso la pagina con quel filtro: il numero in fondo. */
export function ctaLabel(tag: string, n: number, lang: Lingua = 'it'): string {
  if (lang === 'en') {
    if (tag === 'caso-studio') return `All case studies · ${n}`;
    if (tag === 'release') return `All releases · ${n}`;
    return `All articles · ${n}`;
  }
  if (tag === 'caso-studio') return `Tutti i casi studio · ${n}`;
  if (tag === 'release') return `Tutte le release · ${n}`;
  return `Tutti gli articoli · ${n}`;
}

/** Conteggio annunciato: nomina il tipo, e dice "ultimi N di M" quando ne mostra solo una parte. */
export function countAnnouncement(tag: string, shown: number, total: number, lang: Lingua = 'it'): string {
  const parziale = shown < total;
  if (lang === 'en') {
    const nome = tag === 'caso-studio' ? ['case study', 'case studies'] : tag === 'release' ? ['release', 'releases'] : ['article', 'articles'];
    return parziale ? `The latest ${shown} of ${total} ${nome[1]}` : `${total} ${total === 1 ? nome[0] : nome[1]}`;
  }
  if (tag === 'caso-studio') return parziale ? `Gli ultimi ${shown} di ${total} casi studio` : total === 1 ? '1 caso studio' : `${total} casi studio`;
  if (tag === 'release') return parziale ? `Le ultime ${shown} di ${total} release` : `${total} release`;
  return parziale ? `Gli ultimi ${shown} di ${total} articoli` : total === 1 ? '1 articolo' : `${total} articoli`;
}

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Mezzogiorno UTC + getter UTC: il risultato non dipende dal fuso della macchina.
const parse = (iso: string) => new Date(`${iso}T12:00:00Z`);

/** "13 nov", con l'anno ("21 mag 2025") quando è diverso da `annoRif`. In inglese "13 Nov". */
export function dayMonth(iso: string, annoRif: number, lang: 'it' | 'en' = 'it'): string {
  const d = parse(iso);
  const anno = d.getUTCFullYear();
  const mesi = lang === 'en' ? MONTHS_SHORT : MESI_BREVI;
  return `${d.getUTCDate()} ${mesi[d.getUTCMonth()]}${anno === annoRif ? '' : ` ${anno}`}`;
}

/** "13 novembre 2026"; in inglese "13 November 2026" */
export function longDate(iso: string, lang: Lingua = 'it'): string {
  const d = parse(iso);
  return `${d.getUTCDate()} ${(lang === 'en' ? MONTHS : MESI)[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "novembre 2026"; in inglese "November 2026" */
export function monthOf(iso: string, lang: Lingua = 'it'): string {
  const d = parse(iso);
  return `${(lang === 'en' ? MONTHS : MESI)[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "oggi", "ieri", "N giorni fa" (fino a 6); altrimenti null (più vecchio, o nel futuro). In inglese "today", "yesterday", "N days ago". */
export function relDay(iso: string, oggi: string, lang: Lingua = 'it'): string | null {
  const n = Math.round((parse(oggi).getTime() - parse(iso).getTime()) / 864e5);
  if (lang === 'en') {
    if (n === 0) return 'today';
    if (n === 1) return 'yesterday';
    if (n >= 2 && n <= 6) return `${n} days ago`;
    return null;
  }
  if (n === 0) return 'oggi';
  if (n === 1) return 'ieri';
  if (n >= 2 && n <= 6) return `${n} giorni fa`;
  return null;
}

/** Il giorno di calendario locale di una Date, come "YYYY-MM-DD": per gli script del browser. */
export function oggiLocale(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const g = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${g}`;
}

/** Escape di tutto, poi ripristina solo <strong> e <em> (apertura e chiusura). */
export function inlineHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/&lt;(\/?)(strong|em)&gt;/g, '<$1$2>');
}

/** Toglie solo <strong> e <em>: per attributi e testo semplice. */
export function testoPiano(text: string): string {
  return text.replace(/<\/?(strong|em)>/g, '');
}
