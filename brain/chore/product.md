---
domain: _root
type: concept
links: ["[[index]]", "[[personas]]", "[[chore/motion]]"]
created: 2026-11-12
updated: 2026-12-04
---

# Prodotto — cosa promuove il sito

**spatalo.tech** è la marketing page di Spatalo, studio di product engineering fondato da Omar De Angelis (Freelance Product Engineer, 10 anni di esperienza). Vende un servizio di **product engineering in abbonamento**, anche in **white label**; il piano Team si chiama **Fractional Team** (dal 2026-12-04). Il sito è in italiano sulla radice e in inglese su `/en/` (mercato europeo).

## Obiettivo del sito

Una sola conversione: **prenotare una call** (review gratuita di 30 minuti) dal link Cal in `src/config.ts`. Ogni sezione deve portare lì.

## Chi deve convincere

Founder e CTO di startup europee (primari), CTO di scale-up, agenzie di design e software house che cercano sviluppatori in white label. Dettagli in [[personas]].

## Tono

Curato, creativo e scenico: il sito stesso è la prova della qualità che vende. Può prendersi la libertà di stupire, ma ogni effetto deve restare credibile per un pubblico tecnico (vedi [[chore/motion]]).

## Offerta (fonte di verità: `src/i18n/pricing.ts`, `src/views/Pricing.astro` e `src/config.ts`)

- **Piano in primo piano:** con slot Partner liberi il sito vende il Partner, con gli slot finiti vende il Fractional Team. Lo decide `SLOTS` in `src/config.ts` ([[specs/sito/piano-in-primo-piano/SPEC]]).
- **Partner:** accesso diretto al founder, posti limitati.
- **Fractional Team** (ex Team): Omar come Product Lead + un Product Engineer + un Product Designer, a sprint o a trimestre; opzione "a progetto".
- **Garanzia:** primo deploy in produzione entro 5 giorni lavorativi o il primo mese è gratis (nuovi clienti, piano Partner); pausa e disdetta libere; codice del cliente dal primo giorno.

## Argomenti europei (per i post, non sul sito)

Stesso fuso orario (CET), fatturazione in euro, codice e dati nei sistemi del cliente, strumenti AI usati con termini commerciali che escludono l'addestramento sui dati del cliente. Non si promette un DPA dello studio né hosting UE dei modelli (decisione di Omar, 2026-12-04).

## Prove

I casi studio "Real shipped code" in `src/content/case-studies/` (problema → soluzione → metriche → risultati).
