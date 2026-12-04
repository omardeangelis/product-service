# Personal site

Sito personale di Omar De Angelis — **Freelance Product Engineer**. Servizio prodottizzato in abbonamento: landing statica, prenotazione call via Cal, casi studio come contenuto strutturato.

Costruito con [Astro](https://astro.build) — output statico puro, nessun backend.

## Requisiti

Serve **Node 26**, dichiarato in `engines` di `package.json` e in `.nvmrc`. Per attivarlo:

```sh
nvm install 26    # una volta sola
nvm use           # nella cartella del repo (legge .nvmrc)
```

Oppure `nvm alias default 26` per averlo ovunque.

Con un'altra versione `npm install`, build e dev si fermano con un errore che nomina Node 26. Sotto Node 22.12 l'errore che vedi è quello di Astro stesso (`>=22.12.0`), che scatta prima del controllo.

## Comandi

```sh
npm install       # prima volta
npm run dev       # dev server su http://localhost:4321
npm run build     # build statica in dist/
npm run preview   # anteprima della build
```

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/views/Home.astro` | Homepage, in italiano su `/` e in inglese su `/en/`: hero, per chi, problema, modello, confronto, prova, prezzi, FAQ |
| `src/views/Pricing.astro` | Pagina prezzi, su `/pricing` e `/en/pricing`: piani Partner e Fractional Team, MVP e a progetto, garanzia, FAQ |
| `src/views/CaseStudy.astro` | Template caso studio, su `/case-study/<slug>/` e `/en/case-study/<slug>/`: problema → soluzione → risultati, con funnel chart animato, count-up e prima/dopo |
| `src/pages/` | Le rotte: ogni pagina tradotta è un file sottile che passa `lang` alla sua vista; quelle inglesi stanno in `src/pages/en/` |
| `src/i18n/` | Le lingue (`index.ts`: rotte, codici, hreflang) e i dizionari IT/EN dei testi: layout, home, prezzi, casi studio |
| `src/content/case-studies/*.md` | I casi studio: tutto il contenuto è nel frontmatter, validato dallo schema in `src/content.config.ts`. Le traduzioni inglesi sono in `en/` |
| `src/layouts/Base.astro` | Layout condiviso: head/SEO (Open Graph, JSON-LD), nav, footer, CTA flottante, scroll reveal |
| `src/seo.ts` | Dati strutturati JSON-LD: studio, fondatore e sito su ogni pagina; le pagine aggiungono i propri nodi (es. `Article` nei casi studio, i piani con i prezzi in `/pricing`) |
| `src/pages/llms.txt.ts` | Genera `/llms.txt` per i motori AI, in inglese: chi è Spatalo, offerta e link alle pagine e agli articoli in inglese, poi agli originali italiani |
| `public/og.png` | Anteprima social generica (1200×630) di tutte le pagine: logo, titolo della hero e claim, senza prezzi né date |
| `public/robots.txt` | Tutto aperto ai crawler, con il link alla sitemap (generata in build da `@astrojs/sitemap`, senza le pagine `noindex`: `/benvenuto` e i prototipi su `/p/*`) |
| `src/config.ts` | Link Cal, email, LinkedIn, prezzi, slot, garanzia e l'elenco dei prototipi per i clienti — un posto solo |
| `src/prototypes/<slug>/` | Un prototipo React per un cliente, servito su `/p/<slug>` |
| `src/prototypes/integration.mjs` | Genera una rotta per ogni prototipo ammesso: tutti in locale, solo i pubblicati in build |
| `src/prototypes/Elenco.astro` | Elenco di tutti i prototipi su `/p`, con stato e link da mandare: esiste solo in locale |
| `src/prototypes/Pagine.astro` | Le pagine interne di un prototipo nell'elenco su `/p`, una riga cliccabile per rotta |
| `src/prototypes/Shell.tsx` | Router con base `/p/<slug>` e ritorno in cima a ogni cambio pagina, condiviso dai prototipi |
| `src/layouts/Prototype.astro` | Layout dei prototipi: niente nav, footer e stili del sito, sempre `noindex` |
| `src/styles/global.css` | Design tokens e stili condivisi; gli stili di sezione vivono nei singoli `.astro` |
| `prototype/` | I prototipi HTML statici originali, tenuti come reference di design |

## Aggiungere un caso studio

1. Copia un file esistente in `src/content/case-studies/` e rinominalo (il nome file diventa lo slug dell'URL).
2. Compila il frontmatter — lo schema è validato in build, i campi mancanti fanno fallire `npm run build` con un errore chiaro.
3. La card in homepage (sezione "Real shipped code") si genera da sola dal blocco `home:`, ordinata per `order:`. Sitemap e `/llms.txt` lo prendono da soli.
4. `published:` tra virgolette (`published: "2026-03-05"`) è obbligatorio, a meno che il caso studio non sia `draft: true`: senza, la build fallisce. Va nell'`Article` JSON-LD della pagina. `updated:` è facoltativo e segue la stessa forma.
5. Facoltativo: `cover:` è la schermata o il video mostrato nella scheda del log. Ha un `kind`:
   - `img`: `src`, `alt` obbligatorio, `width` e `height` facoltativi;
   - `video`: `src`, `poster` obbligatorio (l'immagine di anteprima, es. `qlmanage -t -s 1600 -o <cartella> <video.mp4>`) e `alt`;
   - `curve`: `value` che inizia con `cubic-bezier(` e `alt`.

## Lingue

L'italiano è sulla radice, l'inglese su `/en/` (i18n di Astro in `astro.config.mjs`). Home, prezzi, showcase (`/en/showcase/`, con feed `/en/rss.xml`), casi studio e release tradotti esistono in entrambe le lingue; termini e `/benvenuto` solo in italiano. Le immagini dentro casi studio e release sono le stesse dell'italiano.

- **Cambiare un testo:** home, prezzi, layout e etichette dei casi studio stanno nei dizionari di `src/i18n/`, una voce `it` e una `en`. Le stringhe con `<br />`, `<em>` o `<strong>` sono rese come HTML.
- **Tradurre un caso studio:** copia il file in `src/content/case-studies/en/` con lo stesso nome, traduci i valori (le chiavi YAML restano uguali) e aggiungi in cima `lang: en` e `translationOf: <slug italiano>`. La pagina nasce su `/en/case-study/<slug>/`, con hreflang, cambio lingua e voce in sitemap e `/llms.txt`.
- **Tradurre una release:** stessa cosa in `src/content/releases/en/`: `lang: en`, `translationOf: <slug italiano>`, `caseStudy` resta lo slug italiano (il link va da solo alla traduzione del caso studio, se c'è). I link interni nel corpo puntano alle pagine `/en/`. La pagina nasce su `/en/showcase/<slug>/` con lo stesso banner dell'italiano.
- **Una pagina nuova in due lingue:** scrivi la vista in `src/views/` con una prop `lang`, i testi in un dizionario di `src/i18n/`, e due file sottili in `src/pages/` e `src/pages/en/`. Passa `alternates` a `Base.astro` per avere hreflang e cambio lingua.
- **Indirizzi:** ogni pagina ha lo slash finale (`/pricing/`, `/termini/`), anche nei link interni e negli `alternates`. In produzione `vercel.json` rimanda con un 308 gli indirizzi senza slash.
- **La board del confronto:** ogni testo nuovo in `src/data/confronto.ts` vuole la sua voce in `EN`, altrimenti la build fallisce.

## Aggiungere una release

Le release sono le voci del log su `/showcase`, una per file in `src/content/releases/`.

1. Copia un file esistente in `src/content/releases/`. Il nome del file è lo slug dell'URL (`/showcase/<slug>/`): non cambiarlo dopo la pubblicazione, il link si romperebbe.
2. Compila il frontmatter:
   - `title`: massimo 70 caratteri, la build fallisce oltre.
   - `excerpt`: testo breve della scheda; ammette `<strong>` e `<em>`.
   - `published`: data tra virgolette, `"YYYY-MM-DD"`.
   - `project`: uno dei valori di `PROJECTS` in `src/config.ts`. Per un cliente in white label si usa `Cliente in white label`, oppure la release non si pubblica. Un progetto nuovo si aggiunge a `PROJECTS`.
   - `cover` (facoltativo): stesso schema dei casi studio, con `kind`. Un video richiede il `poster`.
   - `metric` (facoltativo): `value` e `label`, il numero evidenziato nella scheda.
   - `caseStudy` (facoltativo): slug di un caso studio (es. `onboarding-saas`), collega la release al caso. Vietato in white label.
   - `draft` (facoltativo, default `false`): con `true` la release non compare.
   - `seo` (facoltativo): `title` (max 60 caratteri) e `description` (max 160) per i risultati di ricerca, quando titolo e testo breve sono più lunghi. Vale anche per i casi studio.
   - `lang` (facoltativo, default `it`): `en` per una release scritta solo in inglese. Ha una pagina sola, su `/en/showcase/<slug>/`, e compare in tutte e due le lingue: la scheda dello showcase italiano porta lì ed è marcata in inglese, così gli screen reader la leggono con la pronuncia giusta.
   - Per la versione inglese di una release italiana vedi «Tradurre una release» in [Lingue](#lingue).
3. Il corpo è Markdown di qualsiasi lunghezza. Un video va inserito come HTML grezzo, su righe separate: `<video controls playsinline preload="metadata" muted poster="…" src="…"></video>`. Il codice va tra backtick (o in un blocco recintato). Un `<` nel testo deve essere seguito da uno spazio, altrimenti Markdown lo legge come tag.
4. Segnaposto: una release con la riga `# SEGNAPOSTO` nel frontmatter marca contenuto finto. Con quella riga la build di produzione (`VERCEL_ENV=production`) fallisce e ne elenca i file. Prima di pubblicarla, rimuovi la riga e sostituisci il testo.

## Aggiungere un prototipo per un cliente

I prototipi sono app React (con Motion e wouter) montate solo lato client, su `/p/<slug>`.

1. Copia `src/prototypes/esempio-4k9x2/` in una cartella nuova. Il nome della cartella è lo slug dell'URL: aggiungi un suffisso casuale (`acme-7f3k2`) così il link non si indovina.
2. Aggiungi la voce in `PROTOTYPES` in `src/config.ts` con lo stesso slug e `visible: false`.
3. In `pages` elenca le pagine interne, una per ogni `<Route>` del prototipo: `''` è la prima pagina, `'dettaglio'` diventa `/p/<slug>/dettaglio`. Senza questa voce il refresh su quella pagina dà 404 in produzione.
4. Sviluppa con `npm run dev`: in locale tutti i prototipi sono raggiungibili, quelli non pubblicati hanno un'etichetta rossa in basso. Su `localhost:4321/p` c'è l'elenco di tutti.
5. Per mandarlo al cliente metti `visible: true` e pusha. Il link da mandare lo copi dall'elenco su `/p`. Per ritirarlo rimetti `false` e pusha.

Ogni prototipo ha una pagina sua che importa solo il proprio codice: chi riceve un link non vede né il codice né il CSS né gli slug degli altri. I prototipi non pubblicati non finiscono in `dist/`, e nemmeno l'elenco su `/p`.

Non è una protezione vera: chiunque abbia il link lo apre. Per qualcosa di riservato serve un login.

## Note

- Tutti i numeri, i casi studio, le metriche e le testimonianze sono **placeholder** da sostituire con dati reali.
- Le CTA "Prenota una call" puntano al link Cal definito in `src/config.ts`.
- I prezzi stanno in `src/config.ts` (`PRICES`): home, `/pricing` (anche nei dati strutturati JSON-LD) e `/llms.txt` li leggono da lì. Risparmi, prezzo a sprint e i "da …" si calcolano da soli.
- Pagamenti (Stripe) volutamente non integrati: la conversione avviene in call, il payment link si manda dopo.
