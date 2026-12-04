import type { APIRoute } from 'astro';
import { feedRss } from '../../data/rss';

/* /en/rss.xml: il feed inglese. La logica e l'escape stanno in src/data/rss.ts. */
export const GET: APIRoute = ({ site }) => feedRss(site!, 'en');
