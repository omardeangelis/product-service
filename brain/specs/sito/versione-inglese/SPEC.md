---
domain: sito
type: spec
status: implemented
links: ["[[personas]]", "[[chore/product]]", "[[specs/sito/sito-specs]]"]
created: 2026-12-04
updated: 2026-12-04
---

# Spec: versione inglese e riposizionamento come Fractional Team

---

## User input

> Ok seguendo la strategia vorrei mettere a posto tutto quello che serva a poter avviare il servizio: descrizione linkedin, sito e tutti gli asset di appoggio intorno ai quali girano i contenuti.

> (decisione) Inglese su /en, l'italiano resta sulla radice.

> DPA direi quello di Anthropic usando io Claude Code unicamente, e per AI Act la cosa più sicura è promettere il non addestramento sui dati del cliente; per i modelli con hosting in UE al momento non penso.

---

## Context

La strategia di pubblicazione LinkedIn (dicembre 2026) sposta il pubblico su founder e CTO di startup europee, con post in inglese che portano a casi studio e prezzi. Oggi il sito è solo in italiano: un CTO di Berlino che arriva da un post legge una pagina che non capisce. La strategia sposta anche l'offerta da vendere: il piano Team diventa il **Fractional Product Team**, il prodotto da far crescere verso la software house.

Persone (da [[personas]]): **Founder o CTO di startup europea** (nuova, primaria), CTO di scale-up, software house e agenzie (white label).

---

## Non-Goals

- Tradurre /showcase/, le release, /termini e /benvenuto: restano in italiano. La home inglese mostra solo gli articoli scritti in inglese e linka il log italiano dicendolo.
- Tradurre i casi studio dati-da-excel e motion-design (MotionDemos ha testi italiani): si aggiungono quando servono a un post.
- Promettere un DPA dello studio o modelli AI ospitati in UE.
- Un servizio MCP-first sul sito: resta un tema dei post finché l'MCP di SeVedemo non è in produzione.
- Rifare og.png: l'immagine resta quella attuale.

---

## Acceptance Criteria

**Lingue e rotte**

- **AC1.** L'italiano resta sulle URL attuali. L'inglese vive su `/en/` (home), `/en/pricing/` e `/en/case-study/<slug>/` per i casi studio tradotti, con lo stesso slug dell'originale.
- **AC2.** Ogni pagina che esiste in entrambe le lingue ha `hreflang` it-IT, en-GB e x-default (l'inglese), `og:locale` e `og:locale:alternate`, `<html lang>` corretto. Le pagine solo italiane non dichiarano alternative.
- **AC3.** Nav e footer offrono il cambio lingua solo dove la traduzione esiste. Il link ai Termini dalle pagine inglesi dice che sono in italiano.
- **AC4.** La sitemap lega le coppie di pagine con `xhtml:link` alternate. `/llms.txt` elenca le pagine e i casi studio inglesi.
- **AC5.** Un caso studio inglese è un file in `src/content/case-studies/en/` con `lang: en` e `translationOf: <slug italiano>`: senza `translationOf`, o con uno slug inesistente, la build fallisce.
- **AC6.** Layout, componenti e stili restano uno solo per le due lingue: i testi vivono nei dizionari di `src/i18n/`. Ogni testo della board del confronto ha la traduzione inglese, o la build fallisce.

**Offerta e messaggi (entrambe le lingue)**

- **AC7.** Il piano Team si chiama "Fractional Team" in home, prezzi, FAQ, JSON-LD e `/llms.txt`. Il Partner resta product engineering in abbonamento.
- **AC8.** La hero parla a founder e CTO di startup e nomina fractional team, metodo, stesso fuso, fatturazione in euro. Il primo pubblico del selettore "Per chi" è la startup; il terzo nomina le software house.
- **AC9.** Una sezione "Metodo" mostra il flusso spec → plan → implement → review e linka le specifiche pubbliche del repository come prova.
- **AC10.** Una sezione "Perché noi" mostra stesso fuso orario, fatturazione in euro, dati del cliente nei suoi sistemi e nessun addestramento AI sui dati del cliente. Nessun testo promette un DPA o hosting UE dei modelli.
- **AC11.** Le FAQ rispondono a: cos'è un fractional product team, se lo studio lavora fuori dall'Italia, come usa l'AI con i dati del cliente.
- **AC12.** I testi nuovi sono in prosa asciutta, alla prima persona plurale, senza formule "non è X, è Y".

**Gate**

- **AC13.** `npm run build` passa.
