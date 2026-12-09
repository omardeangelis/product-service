---
title: "Una chat AI che crea l'offerta di lavoro insieme a te"
excerpt: "Un prodotto MCP-first che ti aiuta a velocizzare il lavoro e che, quando apri l'app, ti offre la stessa esperienza: <strong>l'offerta si completa a ogni risposta</strong> e un agent ti accompagna anche in revisione."
seo:
  title: "Chat AI per le offerte di lavoro in un prodotto MCP-first"
  description: "In un prodotto MCP-first anche l'app merita la stessa cura: una chat AI in cui l'offerta di lavoro si completa a ogni risposta e un agent ti segue in revisione."
published: "2026-12-04"
project: "SeVedemo"
caseStudy: offerte-ai
cover:
  kind: video
  src: /releases/nuova-chat/nuova-chat.mp4
  poster: /releases/nuova-chat/copertina.jpg
  alt: "La nuova chat di SeVedemo: l'assistente chiede la durata del lavoro mentre a destra l'offerta per un MCP Server Developer si compila"
metric:
  value: "5 domande"
  label: "una alla volta, con le risposte già pronte"
---

Ad un certo punto devi alzare la qualità. Non puoi produrre all'infinito soluzioni abbastanza buone: devi curare il prodotto, le interazioni e tutti quei dettagli di cui un utente non si accorge finché non usa un prodotto che non è il tuo.

E no: il fatto che gli utenti interagiscano sempre di più tramite agent con il tuo prodotto non è un buon motivo per non creare un'ottima esperienza.

Su [SeVedemo](https://www.linkedin.com/company/sevedemo/) abbiamo rifatto la chat con cui un'azienda crea l'offerta e trova i freelance. La [prima versione](/case-study/offerte-ai/) aveva già sostituito il vecchio wizard: questa rifà da capo UI e motion, fa porre le domande direttamente al modello e lascia l'assistente al tuo fianco anche durante la revisione.

## Il modello fa le domande

Si parte da una frase: chi cerchi e per fare cosa. Puoi allegare una job description o un CV di riferimento, in PDF, DOCX o come immagine.

L'assistente ricava ruolo, competenze, categoria, ambiti e livello, li scrive nell'offerta e ti dice quante risposte mancano. Poi fa le domande una alla volta: durata, impegno a settimana, modalità, tariffa e descrizione. Ogni domanda ha le risposte più comuni pronte da cliccare e una riga che spiega a cosa serve, per esempio «compare nell'offerta: chi la legge sa subito quanto dura il lavoro». Se nessuna va bene, scrivi la tua.

![La prima delle cinque domande, sulla durata del lavoro, con le risposte da cliccare e l'offerta a destra già compilata con titolo, categoria e competenze](/releases/nuova-chat/1-domande.jpg)

## L'offerta si compila mentre rispondi

A destra c'è l'offerta così come la leggeranno i freelance, con una barra che segna a che punto sei e cosa manca. Ogni risposta entra nel campo giusto e resta in chat come una riga con il suo «Cambia», così torni indietro senza ricominciare.

Se non hai un budget preciso basta dirlo. Quando in piattaforma ci sono abbastanza freelance con competenze simili, l'assistente propone la fascia che chiede la maggior parte di loro. Quando sono pochi, la stima restando vicino a quello che chiedono. In entrambi i casi la segna nell'offerta come sua proposta, e la tariffa entra solo quando la confermi.

![L'utente risponde di non avere un budget preciso e l'assistente propone 300–350 € al giorno, la fascia dei freelance con competenze simili](/releases/nuova-chat/2-tariffa.jpg)

Quando ha tutto, l'assistente scrive la descrizione a partire da quello che gli hai raccontato del lavoro: ruolo, responsabilità e requisiti.

![L'offerta completa, otto campi su otto, con la descrizione scritta dall'assistente e il pulsante per rivederla e cercare i freelance](/releases/nuova-chat/3-offerta-pronta.jpg)

## La chat resta anche in revisione

In revisione l'offerta è divisa in sezioni: titolo e categoria, dettagli, competenze, descrizione. Accanto c'è l'assistente. Selezioni una sezione e gli dici cosa cambiare: «Scrivi Product Engineer Senior» riscrive il titolo, «Vorrei che alzassimo la tariffa a 350-410» aggiorna la tariffa e ti mostra il prima e il dopo. L'assistente cambia solo quello che hai chiesto, e se una richiesta va oltre i limiti della piattaforma te lo dice.

Ogni modifica si può annullare, i suggerimenti sotto la chat cambiano con la sezione (più corto, più specifico, descrizione più tecnica) e chi preferisce fare da sé ha la matita su ogni sezione.

![La revisione dell'offerta: a sinistra le sezioni, a destra l'assistente che ha riscritto il titolo e alzato la tariffa, con il link per annullare ogni modifica](/releases/nuova-chat/4-modifica.jpg)

## I dettagli

Gran parte del lavoro è andata in dettagli che si notano solo quando mancano.

Ogni animazione della chat usa la stessa curva e un insieme chiuso di durate, così tutto il flusso si muove allo stesso modo. Il pannello dell'offerta e la conversazione si spostano insieme, con lo stesso tempo.

La risposta dell'assistente entra una volta sola: il testo che stai leggendo non sparisce per poi rientrare. Mentre pensa, al posto dei soliti puntini ci sono piccole sfere che si muovono in 3D, e compaiono solo se l'attesa supera i 120 millisecondi, così una risposta veloce non lampeggia. La domanda aperta non pulsa: nel prodotto una pulsazione vuol dire «sta caricando», e lì è il sistema che aspetta te. La conversazione scorre da sola solo se sei già in fondo, e in revisione il valore appena cambiato si illumina per un attimo, così vedi dove è intervenuto l'assistente.

Con il movimento ridotto resta solo l'opacità. Ogni schermata è passata da una review del motion e da una review della UI a ogni larghezza, da 320 a 1440 pixel, e sui telefoni bassi o in orizzontale, dove il campo deve restare sempre raggiungibile.

## In breve

- le domande le pone il modello, una alla volta, con le risposte già pronte;
- l'offerta si compila mentre rispondi, e ogni risposta si cambia con un click;
- senza budget, l'assistente propone la tariffa dei freelance con competenze simili;
- in revisione chiedi all'assistente cosa cambiare, sezione per sezione, e puoi sempre annullare.

Sempre più persone, ogni giorno, sbrigano le proprie cose parlando con un modello. La nostra attenzione è portare questo modo di interagire dentro i prodotti che sviluppiamo, nell'interfaccia che le persone usano già, con la stessa cura del resto.
