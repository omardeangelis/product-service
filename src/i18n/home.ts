/*
 * Testi della home (src/views/Home.astro), in italiano e in inglese.
 * Le stringhe che contengono HTML inline (<br />, <em>, <strong>) sono rese con set:html.
 * Dove il testo cambia tra Partner e Fractional Team ci sono le due varianti in byLeadPlan: la sceglie LEAD_PLAN.
 * Prezzi, giorni di garanzia e slot arrivano da src/config.ts: qui ci sono solo le frasi intorno.
 */
import { GUARANTEE, PRICES, byLeadPlan, formatEuro } from '../config';
import type { Lang } from './index';

const e = (n: number, lang: Lang) => formatEuro(n, lang);

export const HOME = {
  it: {
    slots: { team: 'Un team senior è disponibile: il prossimo sprint può partire subito', one: 'Ultimo slot disponibile', many: (n: number) => `${n} slot disponibili` },
    hero: {
      h1: 'Building products that<br />solve <em>real problems</em>.',
      lead: byLeadPlan({ partner: `<strong>Product engineering in abbonamento</strong>: un prezzo fisso al mese e un senior che pensa al prodotto, non solo al codice. <strong>Nel tuo team, o sotto il tuo marchio in white label.</strong> Attivi in 24 ore, in pausa quando vuoi.`, team: `<strong>Un product team senior, senza assumerlo</strong>: product lead, engineer e designer a prezzo fisso per sprint, che pensano al prodotto e non solo al codice. <strong>Accanto al tuo team, o sotto il tuo marchio in white label.</strong> Il prossimo sprint può partire subito, e decidi tu se farne un altro.` }),
      cta: 'Prenota una call di 30 min',
      secondary: 'Vedi portfolio ↓',
      proof: byLeadPlan({ partner: [
        ['10 anni', 'di prodotti in produzione'],
        ['24h', 'per iniziare, non mesi'],
        ['0', 'meeting inutili'],
        ['∞', 'pause quando vuoi'],
      ], team: [
        ['10 anni', 'di prodotti in produzione'],
        ['3 senior', 'product lead, engineer e designer'],
        ['2 settimane', 'a sprint, scope definito insieme'],
        ['0', 'rinnovi automatici'],
      ] }),
    },
    who: {
      eyebrow: 'Per chi',
      chips: ['Scale-up', 'Agency', 'Startup'],
      panes: [
        {
          big: byLeadPlan({ partner: 'Il backlog è più veloce dell\'hiring?<br /><em>Sblocco le feature</em> mentre il recruiting fa il suo corso.', team: 'Il backlog è più veloce dell\'hiring?<br /><em>Un team senior sblocca le feature</em> mentre il recruiting fa il suo corso.' }),
          proof: [
            ['Seniority garantita', '10 anni di produzione'],
            ['Visione di prodotto', 'non solo esecuzione'],
            byLeadPlan({ partner: ['Pause libere', 'sospendi in un click'], team: ['Sprint per sprint', 'decidi tu se continuare'] }),
          ],
        },
        {
          big: byLeadPlan({ partner: 'Il commerciale corre, lo sviluppo rincorre?<br />Un senior <em>white-label</em> che si integra nel tuo processo.', team: 'Il commerciale corre, lo sviluppo rincorre?<br />Un team senior <em>white-label</em> che si integra nel tuo processo.' }),
          proof: [
            ['White-label', 'il cliente resta tuo'],
            byLeadPlan({ partner: ['I tuoi standard', 'mi adatto al tuo stack'], team: ['I tuoi standard', 'ci adattiamo al tuo stack'] }),
            ['Capacity elastica', 'attivi solo nei picchi'],
          ],
        },
        {
          big: byLeadPlan({ partner: 'Hai validato l\'MVP e ora vuoi costruire un prodotto.<br />Ti porto <em>dal prototipo al prodotto</em> mentre ti concentri sul go-to-market.', team: 'Hai validato l\'MVP e ora vuoi costruire un prodotto.<br />Un product team ti porta <em>dal prototipo al prodotto</em> mentre ti concentri sul go-to-market.' }),
          proof: [
            ['Fondamenta che reggono', 'l\'MVP smette di essere un prototipo'],
            ['Product thinking', 'ragioniamo insieme sulle feature'],
            byLeadPlan({ partner: ['Zero hiring', 'si parte in 24h'], team: ['Zero hiring', 'il team c\'è già'] }),
          ],
        },
      ],
    },
    problem: {
      eyebrow: 'Il problema',
      h2: 'La roadmap cresce più in fretta<br />del tuo team?',
      tabs: [
        ['Assumere richiede mesi', 'Job post, colloqui, notice period. Nel frattempo la feature che ti serviva è ancora nel backlog.'],
        ['Le agenzie vendono ore', 'Account manager, handoff, preventivi che crescono in corsa. Paghi la struttura, non il risultato.'],
        ['I freelancer sono una lotteria', 'Disponibilità a singhiozzo, qualità imprevedibile, sparizioni a metà progetto.'],
      ],
      hire: {
        title: 'Hiring: Senior Engineer',
        chip: 'Mese 4',
        rows: [
          ['Job post pubblicato', 'Sett. 1'],
          ['Screening 120 CV', 'Sett. 3'],
          ['Colloqui: round 2 di 4', 'Sett. 8'],
          ['Offerta + preavviso', 'Mese 4+'],
        ],
        wait: '⏳ La tua feature? Ancora nel backlog.',
      },
      quote: {
        title: 'Preventivo rev. 3',
        chip: '+40% vs rev. 1',
        rows: [
          ['Sviluppo feature', '24h'],
          ['Account management', '12h'],
          ['Riunioni di allineamento', '8h'],
          ['Richieste "fuori scope"', '???'],
        ],
        total: ['Totale', 'In aggiornamento…'],
      },
      chat: {
        title: 'Chat con il freelancer',
        chip: 'Offline',
        me1: 'Ciao! Come procede la feature?',
        them: 'Tutto ok, consegno venerdì 👍',
        me2: 'È lunedì… ci sei?',
        seen: 'Visualizzato · 3 giorni fa',
      },
    },
    model: {
      eyebrow: 'Il modello',
      h2: byLeadPlan({ partner: 'Un abbonamento.<br />Un product engineer.', team: 'Uno sprint.<br />Un product team.' }),
      lead: byLeadPlan({ partner: 'Non un esecutore di ticket: un partner tecnico che capisce il problema di business e lo porta in produzione.', team: 'Product lead, engineer e designer che capiscono il problema di business e lo portano in produzione, con requisiti chiari prima del codice.' }),
      sub: byLeadPlan({ partner: 'Abbonamento attivo', team: 'Sprint attivo' }),
      board: ['Nuovo onboarding', 'Refactor billing', 'Export PDF'],
      pr: ['feat: nuovo onboarding', '+34% attivazione'],
      steps: [
        [byLeadPlan({ partner: 'Attivi l\'abbonamento', team: 'Parte lo sprint' }), byLeadPlan({ partner: 'Call di 30 minuti, poi si parte entro 24 ore. Pausa o disdetta quando vuoi.', team: 'Call di 30 minuti, scope definito insieme, poi 2 settimane di lavoro. A fine sprint decidi se farne un altro.' })],
        ['Definiamo le priorità', byLeadPlan({ partner: 'Board condivisa, demo settimanali e update async su Slack. Ti aiuto a scegliere <em>cosa</em> costruire, non solo a costruirlo.', team: 'Spec e criteri di accettazione prima del codice, demo settimanali e canale Slack con tutto il team. Ti aiutiamo a scegliere <em>cosa</em> costruire, non solo a costruirlo.' })],
        ['Codice in produzione', 'PR pronte per il merge, impatto misurato dopo il rilascio. Finito = risolve il problema.'],
      ],
    },
    pricing: {
      eyebrow: 'Prezzi',
      h2: 'Un prezzo fisso. Nessuna sorpresa.',
      lead: 'Scegli con chi lavorare, poi il ritmo. Ti mostriamo subito il piano consigliato.',
      seg: {
        partner: ['Partner', `Un product engineer dedicato · da ${e(PRICES.partner.from, 'it')}€/mese`],
        team: ['Fractional Team', `Il product team della tua startup · da ${e(PRICES.team.from, 'it')}€/sprint`],
      },
      partner: {
        desc: 'Un product engineer dedicato. Per chi ha una direzione chiara e vuole eseguirla in fretta.',
        slotFull: 'Gli slot Partner sono al completo: prenota una call per entrare in lista d’attesa',
        slotOne: 'È rimasto un solo slot Partner: con il trimestrale lo blocchi per 3 mesi',
        slotMany: (n: number) => `${n} slot Partner disponibili`,
        badge: byLeadPlan({ partner: 'Blocca lo slot', team: 'Lista d’attesa' }),
        kicker: 'Trimestrale',
        price: `${e(PRICES.partner.quarterlyMonthly, 'it')}€`,
        per: '/mese',
        meta: `Paghi mese per mese · risparmi ${e(PRICES.partner.quarterSaving, 'it')}€ rispetto al mensile`,
        text: byLeadPlan({ partner: 'Blocca il tuo slot Partner per 3 mesi. Un product engineer dedicato al tuo prodotto, in continuità.', team: 'Uno slot Partner riservato per 3 mesi. Un product engineer dedicato al tuo prodotto, in continuità.' }),
        checks: ['Product engineer dedicato, referente unico', 'Slot garantito per 3 mesi', 'Priorità sulla roadmap', 'Board condivisa, demo settimanali e update async su Slack'],
        cta: byLeadPlan({ partner: 'Blocca lo slot', team: 'Entra in lista d’attesa' }),
        monthly: ['Mensile', `${e(PRICES.partner.monthly, 'it')}€`, '/mese', 'Un product engineer sul tuo prodotto, mese per mese. Cancella quando vuoi.', byLeadPlan({ partner: 'Scegli Mensile →', team: 'Entra in lista d’attesa →' })],
        unsure: ['Non sei sicuro?', 'Parla col founder', '30 minuti per capire se Partner o Fractional Team è la scelta giusta per te.', 'Prenota una call →'],
      },
      team: {
        desc: 'Un product team senior per la tua startup, senza assumerlo: product lead, engineer e designer. Per chi deve costruire direzione e prodotto insieme.',
        slot: 'Un team senior è disponibile: il prossimo sprint può partire subito',
        badge: 'Miglior valore',
        kicker: 'Trimestre',
        price: `${e(PRICES.team.quarter, 'it')}€`,
        per: '/trimestre',
        meta: `${e(PRICES.team.quarterPerSprint, 'it')}€ a sprint`,
        text: `${PRICES.team.sprintsPerQuarter} sprint consecutivi con lo stesso team. Risparmi ${e(PRICES.team.quarterSaving, 'it')}€ rispetto ai singoli sprint.`,
        checks: ['Tutto il piano Sprint, in continuità', 'Roadmap di trimestre e obiettivi misurabili', 'Stesso team senior per tutto il periodo', 'Review di metriche a fine trimestre'],
        cta: 'Inizia ora',
        sprint: ['Sprint', `${e(PRICES.team.sprint, 'it')}€`, '/sprint', 'Un team completo, uno sprint alla volta. Ideale per iniziare.', 'Scegli Sprint →'],
        project: ['A progetto', 'Scope based', 'Un obiettivo definito, un prezzo definito. Milestone con criteri di accettazione.', 'Richiedi una stima →'],
      },
      guarantee: byLeadPlan({
        partner: `🛡️ <strong>${GUARANTEE.label}:</strong> ${GUARANTEE.claim}.`,
        team: '🛡️ <strong>Nessun rinnovo automatico:</strong> decidi sprint per sprint, demo alla mano.',
      }),
      footnote: 'Tutti i prezzi sono IVA esclusa. Non sei sicuro di quale formula faccia per te? <a href="#contatto">Prenota una call</a>, la scegliamo insieme in 30 minuti.',
      more: 'Vedi la pagina prezzi completa: garanzia, condizioni e FAQ →',
    },
    faq: {
      eyebrow: 'FAQ',
      h2: 'Domande frequenti.',
      items: [
        byLeadPlan({ partner: ['Perché un abbonamento invece di un preventivo a progetto?', 'Perché i prodotti non finiscono: evolvono. L\'abbonamento elimina la negoziazione continua di preventivi e ti dà una velocità costante e prevedibile. Quando hai un obiettivo davvero chiuso e definito, esiste comunque l\'opzione "A progetto".'], team: ['Perché lavorare a sprint invece di un preventivo a progetto?', 'Perché i prodotti non finiscono: evolvono. Lo sprint elimina la negoziazione continua di preventivi e ti dà una velocità costante e prevedibile, a prezzo fisso. Quando hai un obiettivo davvero chiuso e definito, esiste comunque l\'opzione "A progetto".'] }),
        ['Cosa significa "Product Engineer" esattamente?', 'Un ingegnere che parte dal problema di business, non dal ticket. Significa che partecipo alle decisioni di prodotto, propongo la soluzione più semplice che risolve il problema e misuro l\'impatto dopo il rilascio. Meno codice, più risultato.'],
        byLeadPlan({ partner: ['Quante ore lavorate sul mio prodotto?', 'Nessun numero di ore, ed è il punto: non lavoriamo a ore, lavoriamo a delivery. L\'abbonamento non compra presenza, compra una priorità vera portata in produzione, settimana dopo settimana. Un timesheet pieno non ti dice se il prodotto avanza; la board aggiornata e le PR in produzione sì. E se il ritmo non ti convince, pausa e disdetta sono libere.'], team: ['Quante ore lavorate sul mio prodotto?', 'Nessun numero di ore, ed è il punto: non lavoriamo a ore, lavoriamo a delivery. Lo sprint non compra presenza, compra priorità vere portate in produzione, settimana dopo settimana. Un timesheet pieno non ti dice se il prodotto avanza; la board aggiornata e le PR in produzione sì. E se il ritmo non ti convince, a fine sprint ti fermi.'] }),
        byLeadPlan({ partner: ['E se ho un\'urgenza mentre stai lavorando ad altro?', 'I bug bloccanti passano davanti a tutto, sempre. Per il resto la priorità la decidi tu e puoi cambiarla in qualsiasi momento sulla board: "una alla volta" non significa rigidità, significa che il lavoro attivo non si diluisce su tre fronti a metà.'], team: ['E se ho un\'urgenza a metà sprint?', 'I bug bloccanti passano davanti a tutto, sempre. Per il resto la priorità la decidi tu e puoi cambiarla in qualsiasi momento sulla board.'] }),
        byLeadPlan({ partner: ['Quanto velocemente vedo il primo risultato?', 'Si parte entro 24 ore dall\'attivazione. La prima PR arriva tipicamente entro la prima settimana, a seconda della complessità del contesto.'], team: ['Quanto velocemente vedo il primo risultato?', 'Il prossimo sprint può partire subito e ogni settimana c\'è una demo. La prima PR arriva tipicamente entro la prima settimana, a seconda della complessità del contesto.'] }),
        byLeadPlan({ partner: ['Posso mettere in pausa l\'abbonamento?', 'Sì, in qualsiasi momento e senza penali. I giorni non utilizzati restano tuoi: riprendi quando ti serve.'], team: ['Posso fermarmi dopo uno sprint?', 'Sì. Il Fractional Team si rinnova sprint per sprint, senza rinnovo automatico: finisce lo sprint, decidi se farne un altro.'] }),
        ['Qual è la differenza tra "Partner" e "Fractional Team"?', 'Con "Partner" lavori direttamente e solo con me, Omar, il founder dello studio: massima profondità, una priorità alla volta. Con il "Fractional Team" guido come product lead un engineer e un designer dedicati: più superficie di lavoro in parallelo, io resto il tuo unico referente.' + byLeadPlan({ partner: '', team: ' Oggi gli slot Partner sono al completo: il Fractional Team può partire subito, per il Partner c\'è la lista d\'attesa.' })],
        ['Con quali tecnologie lavori?', 'Il grosso del lavoro è su stack web moderno: TypeScript, React e Next.js, Node, PostgreSQL, integrazioni come Stripe. Se il tuo prodotto vive su tecnologie diverse, dimmelo in call: ti rispondo onestamente se sono il fit giusto, prima che tu spenda un euro.'],
        ['Come funziona il servizio MVP?', 'Partiamo da una discovery per ridurre lo scope al minimo che valida la tua tesi. Poi costruisco solo quello, con analytics già configurate per misurare se funziona. L\'obiettivo non è "un\'app completa": è la risposta più rapida possibile alla domanda "qualcuno lo pagherà?".'],
      ],
    },
    final: {
      h2: 'Parliamo del tuo prodotto.',
      text: '30 minuti, zero vincoli. Mi racconti il problema, ti dico onestamente se e come posso aiutarti.',
      cta: 'Prenota una call di 30 min',
    },
  },

  en: {
    slots: { team: 'A senior team is available: the next sprint can start right away', one: 'One slot left', many: (n: number) => `${n} slots available` },
    hero: {
      h1: 'Building products that<br />solve <em>real problems</em>.',
      lead: byLeadPlan({ partner: `<strong>Product engineering on subscription</strong>: a fixed monthly price and a senior who thinks about the product as well as the code. <strong>Inside your team, or under your brand as white label.</strong> Up and running in 24 hours, paused whenever you want.`, team: `<strong>A senior product team, without hiring one</strong>: product lead, engineer and designer at a fixed price per sprint, thinking about the product as well as the code. <strong>Alongside your team, or under your brand as white label.</strong> The next sprint can start right away, and you decide whether to run another.` }),
      cta: 'Book a 30-minute call',
      secondary: 'See the portfolio ↓',
      proof: byLeadPlan({ partner: [
        ['10 years', 'of products in production'],
        ['24h', 'to start, not months'],
        ['0', 'useless meetings'],
        ['∞', 'pauses when you need them'],
      ], team: [
        ['10 years', 'of products in production'],
        ['3 seniors', 'product lead, engineer and designer'],
        ['2 weeks', 'per sprint, scope agreed together'],
        ['0', 'automatic renewals'],
      ] }),
    },
    who: {
      eyebrow: 'Who it’s for',
      chips: ['Scale-up', 'Agency', 'Startup'],
      panes: [
        {
          big: byLeadPlan({ partner: 'Is the backlog moving faster than hiring?<br />I <em>unblock features</em> while recruiting runs its course.', team: 'Is the backlog moving faster than hiring?<br /><em>A senior team unblocks features</em> while recruiting runs its course.' }),
          proof: [
            ['Guaranteed seniority', '10 years in production'],
            ['Product thinking', 'beyond execution'],
            byLeadPlan({ partner: ['Pause anytime', 'one click'], team: ['Sprint by sprint', 'you decide whether to continue'] }),
          ],
        },
        {
          big: byLeadPlan({ partner: 'Sales is sprinting and delivery is catching up?<br />A senior <em>white-label</em> engineer who fits into your process.', team: 'Sales is sprinting and delivery is catching up?<br />A senior <em>white-label</em> team that fits into your process.' }),
          proof: [
            ['White label', 'the client stays yours'],
            byLeadPlan({ partner: ['Your standards', 'I adapt to your stack'], team: ['Your standards', 'we adapt to your stack'] }),
            ['Elastic capacity', 'active only at peaks'],
          ],
        },
        {
          big: byLeadPlan({ partner: 'You validated the MVP and now want to build a product.<br />I take you <em>from prototype to product</em> while you focus on go-to-market.', team: 'You validated the MVP and now want to build a product.<br />A product team takes you <em>from prototype to product</em> while you focus on go-to-market.' }),
          proof: [
            ['Foundations that hold', 'the MVP stops being a prototype'],
            ['Product thinking', 'we reason about features together'],
            byLeadPlan({ partner: ['Zero hiring', 'start in 24h'], team: ['Zero hiring', 'the team is already there'] }),
          ],
        },
      ],
    },
    problem: {
      eyebrow: 'The problem',
      h2: 'Is your roadmap growing faster<br />than your team?',
      tabs: [
        ['Hiring takes months', 'Job posts, interviews, notice periods. Meanwhile the feature you needed is still in the backlog.'],
        ['Agencies sell hours', 'Account managers, handoffs, quotes that grow along the way. You pay for the structure, not the outcome.'],
        ['Freelancers are a lottery', 'Patchy availability, unpredictable quality, disappearing halfway through.'],
      ],
      hire: {
        title: 'Hiring: Senior Engineer',
        chip: 'Month 4',
        rows: [
          ['Job post published', 'Wk 1'],
          ['Screening 120 CVs', 'Wk 3'],
          ['Interviews: round 2 of 4', 'Wk 8'],
          ['Offer + notice period', 'Month 4+'],
        ],
        wait: '⏳ Your feature? Still in the backlog.',
      },
      quote: {
        title: 'Quote rev. 3',
        chip: '+40% vs rev. 1',
        rows: [
          ['Feature development', '24h'],
          ['Account management', '12h'],
          ['Alignment meetings', '8h'],
          ['"Out of scope" requests', '???'],
        ],
        total: ['Total', 'Updating…'],
      },
      chat: {
        title: 'Chat with the freelancer',
        chip: 'Offline',
        me1: 'Hi! How’s the feature going?',
        them: 'All good, shipping Friday 👍',
        me2: 'It’s Monday… are you there?',
        seen: 'Seen · 3 days ago',
      },
    },
    model: {
      eyebrow: 'The model',
      h2: byLeadPlan({ partner: 'One subscription.<br />One product engineer.', team: 'One sprint.<br />One product team.' }),
      lead: byLeadPlan({ partner: 'A technical partner who understands the business problem and ships it to production, rather than someone who just closes tickets.', team: 'Product lead, engineer and designer who understand the business problem and ship it to production, with clear requirements before code.' }),
      sub: byLeadPlan({ partner: 'Subscription active', team: 'Sprint active' }),
      board: ['New onboarding', 'Billing refactor', 'PDF export'],
      pr: ['feat: new onboarding', '+34% activation'],
      steps: [
        [byLeadPlan({ partner: 'Start the subscription', team: 'The sprint starts' }), byLeadPlan({ partner: 'A 30-minute call, then we start within 24 hours. Pause or cancel whenever you want.', team: 'A 30-minute call, scope agreed together, then 2 weeks of work. At the end of the sprint you decide whether to run another.' })],
        ['We set priorities together', byLeadPlan({ partner: 'Shared board, weekly demos and async updates on Slack. I help you decide <em>what</em> to build, as well as building it.', team: 'Spec and acceptance criteria before code, weekly demos and a Slack channel with the whole team. We help you decide <em>what</em> to build, as well as building it.' })],
        ['Code in production', 'PRs ready to merge, impact measured after release. Done = the problem is solved.'],
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      h2: 'A fixed price. No surprises.',
      lead: 'Choose who you work with, then the pace. We show you the recommended plan first.',
      seg: {
        partner: ['Partner', `A dedicated product engineer · from €${e(PRICES.partner.from, 'en')}/month`],
        team: ['Fractional Team', `Your startup’s product team · from €${e(PRICES.team.from, 'en')}/sprint`],
      },
      partner: {
        desc: 'A dedicated product engineer. For teams with a clear direction who want to execute it fast.',
        slotFull: 'Partner slots are full: book a call to join the waiting list',
        slotOne: 'One Partner slot left: the quarterly plan holds it for 3 months',
        slotMany: (n: number) => `${n} Partner slots available`,
        badge: byLeadPlan({ partner: 'Hold the slot', team: 'Waiting list' }),
        kicker: 'Quarterly',
        price: `€${e(PRICES.partner.quarterlyMonthly, 'en')}`,
        per: '/month',
        meta: `Paid monthly · save €${e(PRICES.partner.quarterSaving, 'en')} compared to monthly`,
        text: byLeadPlan({ partner: 'Hold your Partner slot for 3 months. A product engineer dedicated to your product, with continuity.', team: 'A Partner slot reserved for 3 months. A product engineer dedicated to your product, with continuity.' }),
        checks: ['Dedicated product engineer, one point of contact', 'Slot guaranteed for 3 months', 'Priority on the roadmap', 'Shared board, weekly demos and async updates on Slack'],
        cta: byLeadPlan({ partner: 'Hold the slot', team: 'Join the waiting list' }),
        monthly: ['Monthly', `€${e(PRICES.partner.monthly, 'en')}`, '/month', 'A product engineer on your product, month by month. Cancel anytime.', byLeadPlan({ partner: 'Choose Monthly →', team: 'Join the waiting list →' })],
        unsure: ['Not sure?', 'Talk to the founder', '30 minutes to work out whether Partner or Fractional Team fits you best.', 'Book a call →'],
      },
      team: {
        desc: 'A senior product team for your startup, without hiring one: product lead, engineer and designer. For those who need to build direction and product together.',
        slot: 'A senior team is available: the next sprint can start right away',
        badge: 'Best value',
        kicker: 'Quarter',
        price: `€${e(PRICES.team.quarter, 'en')}`,
        per: '/quarter',
        meta: `€${e(PRICES.team.quarterPerSprint, 'en')} per sprint`,
        text: `${PRICES.team.sprintsPerQuarter} consecutive sprints with the same team. Save €${e(PRICES.team.quarterSaving, 'en')} compared to single sprints.`,
        checks: ['Everything in the Sprint plan, with continuity', 'Quarterly roadmap and measurable goals', 'The same senior team for the whole period', 'Metrics review at the end of the quarter'],
        cta: 'Start now',
        sprint: ['Sprint', `€${e(PRICES.team.sprint, 'en')}`, '/sprint', 'A full team, one sprint at a time. The easiest way to start.', 'Choose Sprint →'],
        project: ['Per project', 'Scope based', 'A defined goal, a defined price. Milestones with acceptance criteria.', 'Request an estimate →'],
      },
      guarantee: byLeadPlan({
        partner: `🛡️ <strong>First-month guarantee:</strong> first production deploy within ${GUARANTEE.days} working days of kickoff, or the first month is free.`,
        team: '🛡️ <strong>No automatic renewal:</strong> you decide sprint by sprint, with the demo in hand.',
      }),
      footnote: 'All prices exclude VAT. Not sure which plan fits? <a href="#contatto">Book a call</a> and we’ll choose together in 30 minutes.',
      more: 'See the full pricing page: guarantee, terms and FAQ →',
    },
    faq: {
      eyebrow: 'FAQ',
      h2: 'Frequently asked questions.',
      items: [
        byLeadPlan({ partner: ['Why a subscription instead of a project quote?', 'Because products keep evolving. A subscription removes the constant negotiation of quotes and gives you a steady, predictable pace. When you do have a closed, well-defined goal, the "Per project" option is there.'], team: ['Why sprints instead of a project quote?', 'Because products keep evolving. Sprints remove the constant negotiation of quotes and give you a steady, predictable pace at a fixed price. When you do have a closed, well-defined goal, the "Per project" option is there.'] }),
        ['What does "Product Engineer" mean, exactly?', 'An engineer who starts from the business problem before the ticket. I take part in product decisions, propose the simplest solution that solves the problem and measure the impact after release. Less code, more outcome.'],
        byLeadPlan({ partner: ['How many hours do you work on my product?', 'No hour count, and that’s the point: we work on delivery. The subscription buys a real priority shipped to production, week after week. A full timesheet doesn’t tell you whether the product is moving; an up-to-date board and PRs in production do. And if the pace doesn’t convince you, pausing and cancelling are free.'], team: ['How many hours do you work on my product?', 'No hour count, and that’s the point: we work on delivery. The sprint buys real priorities shipped to production, week after week. A full timesheet doesn’t tell you whether the product is moving; an up-to-date board and PRs in production do. And if the pace doesn’t convince you, you stop at the end of the sprint.'] }),
        byLeadPlan({ partner: ['What if something urgent comes up while you’re working on something else?', 'Blocking bugs jump the queue, always. Everything else is prioritised by you, and you can change it on the board anytime: one at a time means active work never gets spread across three half-finished fronts.'], team: ['What if something urgent comes up mid-sprint?', 'Blocking bugs jump the queue, always. Everything else is prioritised by you, and you can change it on the board anytime.'] }),
        byLeadPlan({ partner: ['How fast will I see the first result?', 'We start within 24 hours of activation. The first PR typically lands within the first week, depending on how complex the context is.'], team: ['How fast will I see the first result?', 'The next sprint can start right away, and there’s a demo every week. The first PR typically lands within the first week, depending on how complex the context is.'] }),
        byLeadPlan({ partner: ['Can I pause the subscription?', 'Yes, anytime and with no penalties. Unused days stay yours: resume when you need to.'], team: ['Can I stop after one sprint?', 'Yes. The Fractional Team renews sprint by sprint, with no automatic renewal: the sprint ends, you decide whether to run another.'] }),
        ['What’s the difference between "Partner" and "Fractional Team"?', 'With "Partner" you work directly and only with me, Omar, the studio’s founder: maximum depth, one priority at a time. With the "Fractional Team" I lead a dedicated engineer and designer as product lead: more work in parallel, and I stay your single point of contact.' + byLeadPlan({ partner: '', team: ' Partner slots are full today: the Fractional Team can start right away, Partner has a waiting list.' })],
        ['Which technologies do you work with?', 'Most of the work is on a modern web stack: TypeScript, React and Next.js, Node, PostgreSQL, integrations such as Stripe. If your product runs on something else, tell me on the call: I’ll say honestly whether I’m the right fit before you spend a euro.'],
        ['How does the MVP service work?', 'We start with discovery to cut the scope down to the minimum that validates your thesis. Then I build only that, with analytics already set up to measure whether it works. The goal is the fastest possible answer to "will anyone pay for this?".'],
      ],
    },
    final: {
      h2: 'Let’s talk about your product.',
      text: '30 minutes, no strings attached. Tell me the problem, and I’ll tell you honestly whether and how I can help.',
      cta: 'Book a 30-minute call',
    },
  },
} satisfies Record<Lang, unknown>;
