---
title: "Un agent su WhatsApp per prenotare i servizi di un hotel"
excerpt: "L'ospite prenota garage, culla o massaggio scrivendo su WhatsApp, anche con un vocale. Lo staff fa lo stesso da una chat interna che guida e smista il lavoro. I servizi si gestiscono in un posto solo."
seo:
  title: "Prenotare i servizi dell'hotel con un agente su WhatsApp"
  description: "Un agente AI con cui gli ospiti prenotano i servizi dell'hotel su WhatsApp e lo staff li gestisce da una chat interna, in un posto solo."
tags: ["Real shipped code", "Hospitality · SaaS", "AI agent"]
order: 5
published: "2026-12-31"

home:
  tag: "Hospitality · AI agent"
  title: "Garage, spa e culle: l'ospite prenota su WhatsApp, lo staff con una frase."
  problem: "Ogni servizio dell'hotel aveva un suo strumento e ogni prenotazione passava da una persona, anche quando la risposta era già nel calendario."
  solution: "Un agente su WhatsApp per l'ospite, una chat interna per lo staff e un solo posto in cui gestire servizi, regole e disponibilità."
  metrics:
    - value: "6"
      label: "tipi di servizio prenotabili"
    - value: "98%"
      label: "risposte giuste nella prova interna"

meta:
  cliente: "Concierge AI per hotel"
  ruolo: "Product Engineer nel team di prodotto"
  durata: "Da novembre 2026, in corso"
  stack: "Django · PostgreSQL · React · WhatsApp Cloud API · OpenRouter"

contesto:
  heading: "L'ospite resta su WhatsApp, il prodotto lo raggiunge lì."
  paragraphs:
    - "Il prodotto è un concierge AI per hotel. L'obiettivo è <strong>lasciare l'ospite su una piattaforma che usa già ogni giorno e permettergli da lì di interagire con tutto il resto:</strong> le informazioni dell'hotel, le richieste allo staff, le prenotazioni dei servizi. Non deve scaricare un'app, creare un account o imparare un'interfaccia per un soggiorno di tre notti."
    - "Scrive come scriverebbe a un amico, nella sua lingua, o manda un vocale. Dietro quella chat ci sono il calendario dei servizi, i prezzi, le regole dell'hotel e le persone che ci lavorano. L'agente fa da tramite: capisce che cosa serve, usa il prodotto al posto dell'ospite e coinvolge lo staff quando serve una persona."

problema:
  heading: "Strumenti diversi e lo staff come intermediario obbligatorio"
  intro: "Prendiamo il banale posto in garage. L'ospite chiama la reception, qualcuno apre il calendario, controlla le date, dice il prezzo, aspetta la risposta e segna la prenotazione. Per un massaggio si telefona alla spa, per un tavolo al ristorante. Sono pochi minuti ogni volta, moltiplicati per ogni ospite e per ogni servizio."
  items:
    - title: "Unificare la gestione dei servizi."
      text: "Garage, bici e culle stavano in un calendario a giorni, spa e ristorante altrove. L'hotel ha bisogno di un posto solo per prezzi, orari, regole e disponibilità, da cui leggono sia le persone sia l'agente."
    - title: "Liberare lo staff dal lavoro ripetitivo."
      text: "Controllare se c'è posto, ripetere un prezzo, segnare una data: la risposta è già scritta e manca solo qualcuno che la legga. È tempo tolto agli ospiti che hanno davvero bisogno di una persona."
    - title: "Lasciare che l'ospite prenoti da solo, anche con un vocale."
      text: "«Mi tieni un posto in garage stanotte e domani?» detto mentre è ancora in auto. In pochi minuti legge il totale, conferma e ha la prenotazione, senza passare dalla reception."

risultati:
  heading: "Più servizi prenotabili, risposte più precise, costi più bassi."
  cards:
    - { pre: "", from: 0, to: 6, post: "", label: "tipi di servizio prenotabili in un posto solo: garage, culle, bici, spa, ristorante e transfer" }
    - { pre: "89% → ", from: 89, to: 98, post: "%", label: "risposte giuste dell'agente" }
    - { pre: "−", from: 0, to: 26, post: "%", label: "costo delle risposte" }
  note: "Garage, culle, bici e trattamenti della spa si prenotano direttamente in chat. Tavoli e transfer li segna lo staff nella stessa agenda, e l'agente gli passa la richiesta. Precisione e costo vengono da una prova interna del team su 68 domande ripetute tre volte, nel passaggio da un agente per argomento a uno solo."

soluzione:
  heading: "Ospite e staff gestiscono i servizi con un agent"
  intro: "Aiutiamo le due parti dove lavorano già. L'ospite ha WhatsApp. Lo staff ha <strong>una chat interna che guida e smista il lavoro:</strong> da lì scrive a un collega, lascia una nota al turno dopo, apre un ticket al reparto giusto, chiede quali camere sono pronte e prenota un servizio. Per le prenotazioni il percorso è lo stesso: l'agente capisce la richiesta, tiene il posto, mostra che cosa sta per prenotare e aspetta il sì."
  items:
    - title: "L'ospite chiede, l'agente propone."
      text: "Alla domanda «posso avere il garage stanotte e domani?» segue un messaggio con notti, prezzo, totale e termine per disdire gratis, e due pulsanti. Se la frase si può leggere in due modi, come «fino a domenica», l'agente chiede prima di proporre."
    - title: "Il posto resta fermo mentre decide."
      text: "Per dieci minuti, o quanti ne sceglie l'hotel, quel posto non lo prende nessuno, nemmeno la reception. Con un no, o alla scadenza, torna disponibile."
    - title: "Allo staff basta una frase."
      text: "«Una culla per la 112», scritto nella chat interna. L'agente risponde con una scheda: ospite, camera, servizio, date, totale. Chi ha scritto conferma o lascia perdere. Se gli ospiti possibili sono due, chiede quale. Si disdice allo stesso modo."
    - title: "L'ospite cambia idea dalla chat."
      text: "Può spostare la prenotazione o disdirla. Quella di prima resta sua finché non accetta la nuova. Per una disdetta oltre il termine gratuito l'agente mostra prima la condizione, e quanto far pagare lo decide lo staff."
    - title: "Se cambia qualcosa l'hotel, l'ospite lo sa."
      text: "Quando lo staff disdice o sposta una prenotazione, l'agente avvisa l'ospite con un solo messaggio, anche se le modifiche sono state più di una."
    - title: "Le regole le scrive l'hotel."
      text: "Anticipo minimo, limite per soggiorno, chiusure, disdetta gratuita, e chi dà l'ultimo sì: l'agente da solo o una persona. Ogni reparto vede e gestisce i suoi servizi."

tech:
  heading: "Più modelli, ognuno con un ruolo."
  intro: "Un modello solo che parla, decide e si controlla da sé tende a darsi ragione. Abbiamo diviso il lavoro: ogni modello ha un compito stretto e vede solo ciò che gli serve. Le azioni passano dai tool del nostro client, e l'ultima parola su posti e prezzi è del codice."
  items:
    - title: "Il conversazionale."
      text: "È quello che l'ospite sente. Tiene il filo della conversazione, scrive nella sua lingua e sceglie quale tool usare. Non può prenotare da solo: può proporre, e aspettare il sì."
    - title: "Il giudice del sì."
      text: "Quando l'ospite conferma a parole, un secondo modello più piccolo legge solo l'offerta e ciò che è stato scritto dopo. Risponde a una domanda chiusa: è un sì chiaro? «Sì, ma chiedo a mia moglie» non lo è. Nel dubbio non si prenota. Se c'è da pagare, il giudice non basta e serve il tocco su «Confermo»."
    - title: "Il filtro e il giudice delle fonti."
      text: "Il filtro decide se un messaggio aspetta davvero una risposta, così un «grazie» non riapre la conversazione. Il giudice delle fonti valuta se le informazioni dell'hotel coprono la domanda o se bisogna cercare sul web."
    - title: "L'interprete dello staff."
      text: "Nella chat interna un modello traduce la frase in un'azione presa da un elenco chiuso: messaggio, nota, ticket, prenotazione, disdetta. Non esegue nulla. Il codice controlla che camera e cognome siano scritti davvero nella frase e che chi scrive possa gestire quel servizio, poi chiede conferma."
    - title: "Chi ascolta e chi guarda."
      text: "Un modello trascrive i vocali e uno descrive le foto. Il conversazionale riceve testo in entrambi i casi, quindi un vocale può far partire una prenotazione come un messaggio scritto."
    - title: "I tool: ciò che l'agente può fare."
      text: "Il nostro client mette a disposizione del modello un insieme di tool, diverso secondo ciò che l'hotel ha attivato. Ogni tool fa una cosa sola e restituisce un esito che dice anche che cosa non è ancora successo. Proporre e accettare sono separati, così nessuna singola chiamata può prenotare."
      deepDive:
        label: "DeepDive · i tool delle prenotazioni"
        blocks:
          - title: "Un tool per ogni gesto, in versione semplificata"
            lang: python
            code: |
              BOOKING_TOOLS = [
                  hotel_services,      # che cosa offre l'hotel, a che prezzo, con quali regole
                  propose_booking,     # tiene il posto a notti e manda la proposta
                  propose_booking_at,  # lo stesso, a un'ora precisa
                  accept_booking,      # consegna la risposta dell'ospite: la valuta il giudice
                  change_booking,      # propone altre notti
                  change_booking_at,   # propone un'altra ora
                  cancel_booking,      # chiede conferma della disdetta
              ]

              @tool
              def propose_booking(service, first_night, last_night) -> str:
                  offer = hold_place(service, first_night, last_night)
                  if offer.refused:
                      return f"Niente è stato proposto: {offer.reason}"

                  send_offer_with_buttons(offer)
                  return "Il posto è fermo per qualche minuto. Non è prenotato: non dire che lo è."

chicca:
  heading: "Il miglioramento: anche i servizi a ore."
  intro: "Abbiamo iniziato da ciò che si conta a notti o a giorni, poi abbiamo portato lo stesso percorso sui servizi a ore. Un massaggio ha una durata, un prezzo e una pausa per preparare la cabina; un tavolo toglie coperti a un turno; un transfer occupa l'auto anche al ritorno. Ora lo staff ha un'agenda unica per tutti, e <strong>trattamenti e bici a ore si prenotano, si spostano e si disdicono in chat.</strong> Se le cinque sono piene, l'agente propone le due ore libere più vicine. Se il reparto usa già un suo programma, l'hotel decide quanti posti al giorno lasciare all'agente."

sfide:
  heading: "Far lavorare insieme agenti e persone."
  paragraphs:
    - "Una prenotazione in chat dura pochi secondi, il resto succede in hotel. Una culla va portata in camera, ritirata e igienizzata prima di darla a un altro ospite, e sono gesti che fa una persona. L'agente deve sapere a che punto sono senza darli per fatti: <strong>appena prenotata, la culla è dell'ospite ma nessuno l'ha ancora portata.</strong> Per questo la prenotazione apre la richiesta di consegna, e consegna, ritiro e igienizzazione si segnano con un tocco. Finché una culla non è igienizzata si può prenotare, ma non consegnare."
    - "Vale anche nell'altra direzione. Quando una persona prende in mano la chat, l'agente si ferma. Quando la reception sposta una prenotazione o mette una cabina fuori uso, l'agente deve ripartire da lì. Nessuno dei due può lavorare su una versione vecchia di ciò che ha fatto l'altro."
    - "Poi c'è la qualità delle risposte, che va difesa a ogni modifica. Rigiochiamo conversazioni complete con i modelli veri, in più lingue, e confrontiamo ciò che l'agente ha scritto con ciò che è successo davvero nel database. Così abbiamo trovato una disdetta annunciata all'ospite e mai eseguita: la frase era perfetta, il dato no. L'abbiamo corretta e abbiamo ripetuto la conversazione finché testo e dato non hanno detto la stessa cosa."

primaDopo:
  statLabel: "Tipi di servizio gestiti nello stesso posto"
  before:
    stat: "3"
    width: "50%"
    items:
      - "Garage, bici e culle in un calendario, il resto altrove"
      - "Ogni prenotazione passa da una persona"
      - "L'ospite chiede e aspetta che qualcuno controlli"
      - "Nessuno segna se una culla è stata igienizzata"
  after:
    stat: "6"
    width: "100%"
    items:
      - "Anche spa, ristorante e transfer nello stesso posto"
      - "Lo staff interviene quando serve una persona"
      - "L'ospite prenota su WhatsApp, anche con un vocale"
      - "Di ogni culla si sa dov'è e se è pronta"

cta:
  heading: "Permetti ai tuoi clienti di prenotare tramite un agente."
  text: "Parliamone: 30 minuti per capire cosa può fare da solo e dove serve ancora una persona."
---
