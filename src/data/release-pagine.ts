/*
 * Percorsi delle pagine delle release (/showcase/<slug>/ e /en/showcase/<slug>/), condivisi dalle due rotte.
 * Il banner a metà articolo prende il piano dal turno calcolato sulle release italiane: la traduzione mostra lo
 * stesso piano dell'originale. La posizione si calcola sull'HTML della lingua della pagina.
 */
import { SLOTS } from '../config';
import type { Lang } from '../i18n';
import { getArticles, getReleases, releaseSlugs } from './articoli';
import { assegnaPiani, contaTitoli, dividiAlCentro, titoliAnnidati } from './cta-articoli';

type Release = Awaited<ReturnType<typeof getReleases>>[number]['entry'];

const html = (entry: Release) => {
  const h = entry.rendered?.html;
  if (!h || /__ASTRO_IMAGE_="/.test(h)) {
    throw new Error(
      `Release "${entry.id}": il banner divide l'HTML renderizzato, quindi le immagini del corpo devono stare in public/ (percorsi assoluti come /releases/...), non con percorsi relativi.`,
    );
  }
  if (titoliAnnidati(h) > 0) {
    throw new Error(
      `Release "${entry.id}": c'è un "<h2" che non è un titolo di sezione (dentro una citazione, un contenitore HTML o un attributo come il testo alternativo). Il banner si posiziona sui titoli: spostalo fuori o riscrivilo.`,
    );
  }
  return h;
};

/** Il piano del banner per ogni slug, dal turno delle release italiane (la più vecchia per prima). */
async function pianiPerSlug() {
  const articoli = await getArticles('it');
  const releases = await getReleases('it');
  const cronologia = articoli.filter((a) => a.tag === 'release').reverse();
  const lista = cronologia.map((a) => {
    const r = releases.find((x) => x.slug === a.id);
    return { id: a.id, titoli: r ? contaTitoli(html(r.entry)) : 0 };
  });
  return assegnaPiani(lista, SLOTS.total - SLOTS.taken > 0);
}

export async function releasePaths(lang: Lang) {
  const articoli = await getArticles(lang);
  const releases = await getReleases(lang);
  const piani = await pianiPerSlug();
  // hreflang: l'altra lingua solo se la release esiste anche lì
  const altra: Lang = lang === 'it' ? 'en' : 'it';
  const nellAltra = await releaseSlugs(altra);
  // Una release scritta solo in inglese ha la pagina solo su /en/ (vedi getReleases).
  return releases.filter((r) => r.pagina).map(({ entry, slug, href }) => {
    const piano = piani[slug] ?? null;
    const alternates: Partial<Record<Lang, string>> = nellAltra.has(slug)
      ? { [lang]: href, [altra]: altra === 'it' ? `/showcase/${slug}/` : `/en/showcase/${slug}/` }
      : {};
    return {
      params: { slug },
      props: {
        entry,
        lang,
        alternates,
        articolo: articoli.find((a) => a.id === slug && a.tag === 'release')!,
        piano,
        parti: piano ? dividiAlCentro(html(entry)) : null,
      },
    };
  });
}
