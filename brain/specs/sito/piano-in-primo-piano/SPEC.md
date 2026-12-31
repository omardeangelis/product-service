---
domain: sito
type: spec
status: implemented
links: ["[[personas]]", "[[chore/product]]", "[[specs/sito/sito-specs]]", "[[specs/showcase/cta-articoli/SPEC]]"]
created: 2026-12-31
updated: 2026-12-31
---

# Spec: il sito vende il Fractional Team quando gli slot Partner sono finiti

## User input

> Vorrei che quando gli slot partner sono conclusi, così come fa con gli articoli in cui cerca di vendere solo il Team anche il resto del sito lo facesse. Quindi slot in alto disponibili, default tabs sotto e tutto ciò che è differente tra team e partner lo facci in automatico.

## Context

I banner delle release passano già al Team quando gli slot Partner finiscono. Home, prezzi e metadati continuavano a vendere il Partner, con un badge «al completo» come prima cosa visibile.

## Non-Goals

- Togliere il Partner dal sito: resta visibile, con la lista d'attesa.
- Cambiare `/termini` (condizioni contrattuali) e `/benvenuto` (pagina dopo l'acquisto).
- Rifare `og.png`, che dice «Product engineering in abbonamento».

## Acceptance Criteria

- **AC1.** L'unico comando è `SLOTS` in `src/config.ts`: con almeno uno slot libero il piano in primo piano è il Partner, con zero slot è il Fractional Team. Vale in italiano e in inglese, alla build successiva.
- **AC2.** Con almeno uno slot libero i contenuti del sito sono quelli di prima.
- **AC3.** Con zero slot, in home: il badge annuncia il team disponibile; hero, «Per chi», «Il modello», confronto, garanzia sotto i piani e FAQ parlano del Fractional Team; il suo tab è il primo ed è già aperto.
- **AC4.** Con zero slot, nella pagina prezzi la card del Fractional Team è la prima, anche nell'ordine del DOM, e ha il bottone pieno.
- **AC5.** Con zero slot, i bottoni del Partner portano alla lista d'attesa e nessun testo invita a bloccare uno slot.
- **AC6.** Con zero slot, title, description, JSON-LD (offerte Partner `SoldOut`) e `/llms.txt` presentano il Fractional Team per primo.
- **AC7.** La garanzia sul primo mese resta legata al solo Partner: nessun testo la promette per il Fractional Team.
