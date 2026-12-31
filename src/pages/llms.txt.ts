import type { APIRoute } from 'astro';
import { GUARANTEE, PLAN_ORDER, PRICES, SITE, SLOTS, byLeadPlan, formatEuro } from '../config';
import { getArticles } from '../data/articoli';
import { testoPiano } from '../data/articoli-testi';
import { getCaseStudies } from '../data/casi-studio';
import { UI } from '../i18n/ui';

/*
 * /llms.txt (https://llmstxt.org): chi è Spatalo e cosa vende, per i motori AI.
 * Scritto in inglese, la lingua in cui arriva la maggior parte delle domande ai modelli e quella dell'x-default del
 * sito; elenca prima le pagine inglesi e poi gli originali italiani.
 * Generato in build: i casi studio pubblicati, le release dello showcase e i dati di src/config.ts entrano da soli.
 * Anche i prezzi arrivano da src/config.ts (PRICES).
 */
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const eur = (n: number) => `€${formatEuro(n, 'en')}`;
  const caseStudiesEn = await getCaseStudies('en');
  const caseStudiesIt = await getCaseStudies('it');
  const descrizione = UI.en.description.replace('{days}', String(GUARANTEE.days));
  const releasesEn = (await getArticles('en')).filter((a) => a.tag === 'release');
  // Gli originali italiani: le release scritte solo in inglese hanno la pagina su /en/ e stanno già nell'elenco sopra.
  const releasesIt = (await getArticles('it')).filter((a) => a.tag === 'release' && !a.href.startsWith('/en/'));

  // Con gli slot Partner finiti il testo presenta prima il Fractional Team e dice che il Partner ha la lista d'attesa.
  const pitch = byLeadPlan({
    partner: `It sells product engineering on subscription: a senior engineer who thinks about the product as well as the code, and ships to production every week, inside the client's team or under the client's brand as white label. For startups it also offers the Fractional Team: a senior product team (product lead, product engineer and product designer) without having to hire one.`,
    team: `It sells product engineering through the Fractional Team: a senior product team (product lead, product engineer and product designer) at a fixed price per sprint, without having to hire one, alongside the client's team or under the client's brand as white label. It also offers the Partner plan, a dedicated senior engineer on subscription, currently fully booked with a waiting list.`,
  });
  const partner = `- Partner: a dedicated senior product engineer on subscription, with direct access to the founder. ${eur(PRICES.partner.monthly)} a month (monthly) or ${eur(PRICES.partner.quarterlyMonthly)} a month (quarterly, paid month by month). At most ${SLOTS.total} active clients.${byLeadPlan({ partner: '', team: ' Fully booked right now: waiting list open.' })}`;
  const team = `- Fractional Team: ${SITE.founder} as product lead, plus a senior product engineer and a senior product designer. ${eur(PRICES.team.sprint)} per 2-week sprint or ${eur(PRICES.team.quarter)} per quarter (${PRICES.team.sprintsPerQuarter} sprints). Renews sprint by sprint.${byLeadPlan({ partner: '', team: ' Available now: the next sprint can start right away.' })}`;
  const plans = { partner, team };

  const text = `# ${SITE.name}

> ${SITE.name} is the product engineering studio ${byLeadPlan({ partner: 'on subscription ', team: '' })}founded by ${SITE.founder}. ${descrizione}

${pitch} It is built for CTOs of startups and scale-ups, design agencies and software houses. ${SITE.founder} has 10 years of products in production. The site is in English on ${url('/en/')} and in Italian on ${url('/')}.

How it works:

- It starts with a free 30-minute intro call, with no commitment.
- No hourly billing and no timesheets: progress is measured in code shipped to production, with a weekly review and a shared Slack channel.
- ${byLeadPlan({ partner: 'Pause or cancel anytime', team: 'Renews sprint by sprint, no automatic renewal' })}, with no long-term commitment.
- Code and design belong to the client from day one, in the client's own repository and workspace.
- First-month guarantee: first production deploy within ${GUARANTEE.days} working days of the kickoff, or the first month is free (new clients, Partner plan).

## Offer

Prices exclude VAT, are invoiced at the start of each period and have no setup fee.

${PLAN_ORDER.map((p) => plans[p]).join('\n')}
- MVP in 6 weeks: from discovery to the first production release, ${eur(PRICES.mvp.monthly)} a month.
- Project-based: closed scope, fixed price agreed before starting, quote within 48 hours.

## Pages

- [Home](${url('/en/')}): the ${byLeadPlan({ partner: 'subscription', team: 'sprint' })} model, the comparison with the alternatives, and the articles: case studies and releases
- [Pricing](${url('/en/pricing/')}): Partner and Fractional Team plans, MVP, project-based work and FAQs on prices, pauses and the guarantee
- Italian versions: [Home](${url('/')}) and [Prezzi](${url('/pricing/')})

## Case studies

${caseStudiesEn.map((cs) => `- [${cs.data.title}](${url(cs.href)}): ${cs.data.excerpt}`).join('\n')}

### Italian originals

${caseStudiesIt.map((cs) => `- [${cs.data.title}](${url(cs.href)}): ${cs.data.excerpt}`).join('\n')}

## Showcase

- [Showcase](${url('/en/showcase/')}): every article by ${SITE.founder}, most recent first: short releases and full case studies
- [RSS feed](${url('/en/rss.xml')}): the same articles in RSS 2.0
${releasesEn.map((r) => `- [${r.title}](${url(r.href)}): ${testoPiano(r.excerpt)}`).join('\n')}

### Italian originals

- [Showcase in Italian](${url('/showcase/')}) and [RSS feed in Italian](${url('/rss.xml')})
${releasesIt.map((r) => `- [${r.title}](${url(r.href)}): ${testoPiano(r.excerpt)}`).join('\n')}

## Contact

- [Book a 30-minute call](${SITE.calUrl})
- [${SITE.founder} on LinkedIn](${SITE.linkedin})

## Optional

- [Terms of service, in Italian](${url('/termini/')}): activation, payments, pauses, guarantee and code ownership
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
