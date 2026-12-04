import type { APIRoute } from 'astro';
import { feedRss } from '../data/rss';

/* /rss.xml: il feed italiano. La logica e l'escape stanno in src/data/rss.ts. */
export const GET: APIRoute = ({ site }) => feedRss(site!, 'it');
