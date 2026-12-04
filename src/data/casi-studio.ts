/*
 * Casi studio per lingua. Gli italiani sono i file in src/content/case-studies/ (lo slug è il nome del file);
 * le traduzioni inglesi sono in src/content/case-studies/en/ e prendono lo slug dell'originale da `translationOf`,
 * così la stessa storia ha lo stesso slug in /case-study/<slug>/ e /en/case-study/<slug>/.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { type Lang, path } from '../i18n';

export type CasoStudio = CollectionEntry<'case-studies'> & { slug: string; href: string };

export async function getCaseStudies(lang: Lang, { drafts = false } = {}): Promise<CasoStudio[]> {
  const tutti = await getCollection('case-studies');
  const italiani = new Set(tutti.filter((c) => c.data.lang === 'it').map((c) => c.id));
  return tutti
    .filter((c) => c.data.lang === lang && (drafts || !c.data.draft))
    .map((c) => {
      const slug = c.data.lang === 'it' ? c.id : c.data.translationOf!;
      // Astro non conosce il legame tra traduzione e originale: il controllo vero è qui, e fa fallire la build.
      if (c.data.lang !== 'it' && !italiani.has(slug)) {
        throw new Error(`src/content/case-studies/${c.id}.md: translationOf "${slug}" non esiste tra i casi studio italiani`);
      }
      return { ...c, slug, href: path(lang, `/case-study/${slug}/`) };
    })
    .sort((a, b) => a.data.order - b.data.order);
}

/** Gli slug che hanno una traduzione pubblicata nella lingua data. */
export async function translatedSlugs(lang: Lang): Promise<Set<string>> {
  return new Set((await getCaseStudies(lang)).map((c) => c.slug));
}
