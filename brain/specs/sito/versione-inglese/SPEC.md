---
domain: sito
type: spec
status: implemented
links: ["[[personas]]", "[[chore/product]]", "[[specs/sito/sito-specs]]"]
created: 2026-12-04
updated: 2026-12-04
---

# Spec: versione inglese e piano Team rinominato Fractional Team

---

## User input

> Ok seguendo la strategia vorrei mettere a posto tutto quello che serva a poter avviare il servizio: descrizione linkedin, sito e tutti gli asset di appoggio intorno ai quali girano i contenuti.

> (decisione) Inglese su /en, l'italiano resta sulla radice.

> Vorrei che tu mantenessi ancora il concetto di product engineering che era già presente prima e la variazione sul "Team" la facessi solo sul piano Team che c'è in home e nel pricing. Il resto dei testi andava bene come prima, non modificarlo.

> (decisione) Togli le sezioni Metodo e Perché noi: home come prima.

> Perché abbiamo tradotto solo 2 casi studio e non le release e gli altri casi studio?

---

## Context

La strategia di pubblicazione LinkedIn (dicembre 2026) sposta il pubblico su founder e CTO di startup europee, con post in inglese che portano a casi studio e prezzi. Oggi il sito è solo in italiano: un CTO di Berlino che arriva da un post legge una pagina che non capisce. La strategia sposta anche l'offerta da vendere: il piano Team diventa il **Fractional Team**. Il resto del posizionamento (product engineering in abbonamento) resta com'è.

Persone (da [[personas]]): **Founder o CTO di startup europea** (nuova, primaria), CTO di scale-up, software house e agenzie (white label).

---

## Non-Goals

- Tradurre /termini e /benvenuto: restano in italiano.
- Rifare in inglese le immagini e i video con testo dentro (copertine e figure di casi studio e release): restano gli stessi dell'italiano.
- Riscrivere i testi italiani esistenti, oltre al piano Team.
- Sezioni nuove in home (metodo, vantaggi europei) e un servizio MCP-first: restano temi dei post.
- Rifare og.png: l'immagine resta quella attuale.

---

## Acceptance Criteria

**Lingue e rotte**

- **AC1.** L'italiano resta sulle URL attuali. L'inglese vive su `/en/` (home), `/en/pricing/`, `/en/showcase/` (con feed `/en/rss.xml`), `/en/case-study/<slug>/` e `/en/showcase/<slug>/`, con lo stesso slug dell'originale. Tutti i casi studio e tutte le release hanno la traduzione.
- **AC1b.** Lo showcase inglese (pagina e sezione 04 della home) ha filtri, feed, conteggi, mesi e date relative in inglese; banner a metà articolo e firma delle release sono in inglese, con lo stesso piano dell'originale. Le demo del caso studio motion hanno le etichette nella lingua della pagina.
- **AC2.** Ogni pagina che esiste in entrambe le lingue ha `hreflang` it-IT, en-GB e x-default (l'inglese), `og:locale` e `og:locale:alternate`, `<html lang>` corretto. Le pagine solo italiane non dichiarano alternative.
- **AC3.** Nav e footer offrono il cambio lingua solo dove la traduzione esiste. Il link ai Termini dalle pagine inglesi dice che sono in italiano.
- **AC4.** La sitemap lega le coppie di pagine con `xhtml:link` alternate. `/llms.txt` elenca le pagine e i casi studio inglesi.
- **AC5.** Un caso studio inglese è un file in `src/content/case-studies/en/` con `lang: en` e `translationOf: <slug italiano>`: senza `translationOf`, o con uno slug inesistente, la build fallisce. Le release tradotte seguono la stessa regola in `src/content/releases/en/`; una release con `lang: en` senza `translationOf` resta una release scritta solo in inglese, visibile in tutte e due le lingue.
- **AC6.** Layout, componenti e stili restano uno solo per le due lingue: i testi vivono nei dizionari di `src/i18n/`. Ogni testo della board del confronto ha la traduzione inglese, o la build fallisce.

**Offerta e messaggi (entrambe le lingue)**

- **AC7.** Il piano Team si chiama "Fractional Team" nella sezione prezzi della home, nella pagina prezzi (con le FAQ che lo nominano), nel JSON-LD e in `/llms.txt`, e la sua descrizione lo presenta come il product team senior della startup, senza doverlo assumere. Il Partner resta product engineering in abbonamento.
- **AC8.** Tutti gli altri testi italiani restano quelli di prima (decisione di Omar, 2026-12-04): hero, per chi, problema, modello, confronto, prova, FAQ, CTA e meta description. I testi inglesi ne sono la traduzione fedele, alla stessa persona (prima singolare dove l'italiano la usa).
- **AC9.** La home non ha sezioni nuove: metodo e vantaggi europei restano temi dei post.

**Gate**

- **AC10.** `npm run build` passa.

---

## Modifiche dopo l'audit SEO/GEO (2026-12-04)

Decise da Omar dopo l'audit della versione inglese. Valgono al posto delle parti indicate.

- **AC2.** Gli hreflang usano solo la lingua: `it`, `en` e `x-default` (l'inglese), in HTML e in sitemap. `en-GB` resta in `og:locale`, nell'`inLanguage` del JSON-LD e nel `<language>` dei feed.
- **AC4.** Anche la sitemap ha l'`x-default`, e gli articoli hanno il `lastmod`. `/llms.txt` è scritto in inglese ed elenca prima le pagine inglesi, poi gli originali italiani.
- **AC5.** Una release scritta solo in inglese ha una pagina sola, su `/en/showcase/<slug>/`; nello showcase italiano compare con un link a quella pagina.
- **Indirizzi.** Ogni pagina ha un indirizzo solo, con lo slash finale: canonical, hreflang, sitemap e link interni lo usano, e in produzione l'indirizzo senza slash rimanda con un 308.
- **Metadati.** `/pricing/` ha title e meta description propri in ogni lingua. Casi studio e release possono avere `seo.title` (max 60) e `seo.description` (max 160) per i risultati di ricerca; il «— Spatalo» nel title compare quando ci sta nei 60 caratteri.
- **Dati strutturati.** Ogni pagina ha un `WebPage` con la sua lingua; gli Article hanno immagine e `dateModified`, e l'originale e la traduzione si citano con `workTranslation` e `translationOfWork`. Studio e fondatore dichiarano `knowsLanguage`.
