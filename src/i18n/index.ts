/*
 * Lingue del sito. L'italiano resta sulla radice (/), l'inglese vive sotto /en/ (i18n di Astro in astro.config.mjs,
 * prefixDefaultLocale: false). Le pagine passano `lang` alle viste in src/views/, che leggono i testi dai dizionari
 * in questa cartella: layout e stili restano uno solo per entrambe le lingue.
 */
export const LANGS = ['it', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'it';

/** Codici BCP 47 della variante scritta: `inLanguage` del JSON-LD e `<language>` dei feed RSS. */
export const LOCALE: Record<Lang, string> = { it: 'it-IT', en: 'en-GB' };
/**
 * Codici hreflang (HTML e sitemap): solo la lingua, senza paese. `en-GB` direbbe ai motori «inglese per il Regno
 * Unito», mentre la versione inglese è per chiunque legga in inglese.
 */
export const HREFLANG: Record<Lang, string> = { it: 'it', en: 'en' };
/** og:locale vuole il trattino basso. */
export const OG_LOCALE: Record<Lang, string> = { it: 'it_IT', en: 'en_GB' };

/** Percorso di una pagina nella lingua data: `path('en', '/pricing/')` → `/en/pricing/`. */
export function path(lang: Lang, p: string): string {
  const clean = p.startsWith('/') ? p : `/${p}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** La lingua dalla prop o da Astro.currentLocale, con l'italiano come ripiego. */
export const asLang = (x: string | undefined): Lang => (LANGS as readonly string[]).includes(x ?? '') ? (x as Lang) : DEFAULT_LANG;

/** Sceglie il testo della lingua da un dizionario `{ it, en }`. */
export const pick = <T>(dict: Record<Lang, T>, lang: Lang): T => dict[lang];
