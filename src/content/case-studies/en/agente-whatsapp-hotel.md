---
lang: en
translationOf: agente-whatsapp-hotel
title: "An agent on WhatsApp to book hotel services"
excerpt: "Guests book a garage space, a cot or a massage by writing on WhatsApp, or with a voice message. Staff do the same from an internal chat that guides and routes their work. Services are managed in one place."
seo:
  title: "An AI agent on WhatsApp to book hotel services"
  description: "An AI agent that lets guests book hotel services on WhatsApp while staff manage them from an internal chat, all in one place."
tags: ["Real shipped code", "Hospitality · SaaS", "AI agent"]
order: 5
published: "2026-12-31"

home:
  tag: "Hospitality · AI agent"
  title: "Garage, spa and cots: guests book on WhatsApp, staff with one sentence."
  problem: "Each hotel service had its own tool, and every booking went through a person, even when the answer was already in the calendar."
  solution: "An agent on WhatsApp for guests, an internal chat for staff and a single place to manage services, rules and availability."
  metrics:
    - value: "6"
      label: "types of service you can book"
    - value: "98%"
      label: "correct answers in the internal test"

meta:
  cliente: "AI concierge for hotels"
  ruolo: "Product Engineer in the product team"
  durata: "Since November 2026, ongoing"
  stack: "Django · PostgreSQL · React · WhatsApp Cloud API · OpenRouter"

contesto:
  heading: "Guests stay on WhatsApp, and the product meets them there."
  paragraphs:
    - "The product is an AI concierge for hotels. The goal is to <strong>keep guests on a platform they already use every day and let them interact with everything else from there:</strong> hotel information, requests to staff, service bookings. They don't have to download an app, create an account or learn an interface for a three-night stay."
    - "They write as they would to a friend, in their own language, or send a voice message. Behind that chat are the service calendar, the prices, the hotel's rules and the people who work there. The agent sits in between: it understands what is needed, uses the product on the guest's behalf and brings in staff when a person is needed."

problema:
  heading: "Different tools, with staff as the mandatory go-between"
  intro: "Take a simple garage space. The guest calls reception, someone opens the calendar, checks the dates, gives the price, waits for the answer and records the booking. For a massage they call the spa, for a table the restaurant. It's a few minutes each time, multiplied by every guest and every service."
  items:
    - title: "Bring service management together."
      text: "Garage, bikes and cots were in a day-by-day calendar, the spa and the restaurant were elsewhere. The hotel needs a single place for prices, hours, rules and availability, read by both people and the agent."
    - title: "Free staff from repetitive work."
      text: "Checking if there is space, repeating a price, writing down a date: the answer is already there and only needs someone to read it. That time is taken away from guests who really need a person."
    - title: "Let guests book on their own, even with a voice message."
      text: "\"Can you keep me a garage space tonight and tomorrow?\", said while still in the car. In a few minutes they read the total, confirm and have their booking, without going through reception."

risultati:
  heading: "More services to book, more accurate answers, lower costs."
  cards:
    - { pre: "", from: 0, to: 6, post: "", label: "types of service you can book in one place: garage, cots, bikes, spa, restaurant and transfers" }
    - { pre: "89% → ", from: 89, to: 98, post: "%", label: "correct answers from the agent" }
    - { pre: "−", from: 0, to: 26, post: "%", label: "cost of the answers" }
  note: "Garage, cots, bikes and spa treatments are booked directly in the chat. Tables and transfers are entered by staff in the same agenda, and the agent passes the request on to them. Accuracy and cost come from an internal test by the team, 68 questions repeated three times, when moving from one agent per topic to a single one."

soluzione:
  heading: "Guests and staff manage services with an agent"
  intro: "We help both sides where they already work. Guests have WhatsApp. Staff have <strong>an internal chat that guides and routes their work:</strong> from there they write to a colleague, leave a note for the next shift, open a ticket for the right department, ask which rooms are ready and book a service. For bookings the path is the same: the agent understands the request, holds the place, shows what it is about to book and waits for a yes."
  items:
    - title: "The guest asks, the agent proposes."
      text: "\"Can I have the garage tonight and tomorrow?\" is followed by a message with the nights, the price, the total, the free cancellation deadline and two buttons. If the sentence can be read in two ways, like \"until Sunday\", the agent asks before proposing."
    - title: "The place is held while they decide."
      text: "For ten minutes, or as many as the hotel chooses, nobody can take that place, not even reception. With a no, or when time runs out, it becomes available again."
    - title: "Staff only need one sentence."
      text: "\"A cot for 112\", written in the internal chat. The agent replies with a card: guest, room, service, dates, total. Whoever wrote it confirms or drops it. If two guests are possible, it asks which one. Cancelling works the same way."
    - title: "Guests can change their mind in the chat."
      text: "They can move a booking or cancel it. The previous one stays theirs until they accept the new one. For a cancellation after the free deadline the agent shows the condition first, and staff decide how much to charge."
    - title: "If the hotel changes something, the guest knows."
      text: "When staff cancel or move a booking, the agent tells the guest with a single message, even if there was more than one change."
    - title: "The hotel writes the rules."
      text: "Minimum notice, limit per stay, closures, free cancellation, and who gives the final yes: the agent alone or a person. Each department sees and manages its own services."

tech:
  heading: "Several models, each with a role."
  intro: "A single model that talks, decides and checks itself tends to agree with itself. We split the work: each model has a narrow task and sees only what it needs. Actions go through the tools of our client, and the code has the last word on places and prices."
  items:
    - title: "The conversational model."
      text: "It's the one guests hear. It keeps track of the conversation, writes in their language and chooses which tool to use. It can't book on its own: it can propose, and wait for the yes."
    - title: "The judge of the yes."
      text: "When a guest confirms in words, a second, smaller model reads only the offer and what was written after it. It answers a closed question: is this a clear yes? \"Yes, but let me ask my wife\" isn't. When in doubt, nothing is booked. If there is something to pay, the judge is not enough and the guest has to tap \"Confirm\"."
    - title: "The filter and the judge of sources."
      text: "The filter decides whether a message is really waiting for a reply, so a \"thank you\" doesn't reopen the conversation. The judge of sources assesses whether the hotel's information covers the question or a web search is needed."
    - title: "The staff interpreter."
      text: "In the internal chat a model translates the sentence into an action from a closed list: message, note, ticket, booking, cancellation. It doesn't execute anything. The code checks that the room and surname are really written in the sentence and that the writer can manage that service, then asks for confirmation."
    - title: "The ones that listen and look."
      text: "One model transcribes voice messages and one describes photos. The conversational model receives text in both cases, so a voice message can start a booking just like a written one."
    - title: "Tools: what the agent can do."
      text: "Our client gives the model a set of tools, which depends on what the hotel has turned on. Each tool does one thing and returns a result that also says what has not happened yet. Proposing and accepting are separate, so no single call can make a booking."
      deepDive:
        label: "DeepDive · the booking tools"
        blocks:
          - title: "One tool per action, simplified"
            lang: python
            code: |
              BOOKING_TOOLS = [
                  hotel_services,      # what the hotel offers, at what price, with which rules
                  propose_booking,     # holds the place by the night and sends the offer
                  propose_booking_at,  # the same, at a given time
                  accept_booking,      # hands over the guest's answer: the judge assesses it
                  change_booking,      # proposes other nights
                  change_booking_at,   # proposes another time
                  cancel_booking,      # asks to confirm the cancellation
              ]

              @tool
              def propose_booking(service, first_night, last_night) -> str:
                  offer = hold_place(service, first_night, last_night)
                  if offer.refused:
                      return f"Nothing was offered: {offer.reason}"

                  send_offer_with_buttons(offer)
                  return "The place is held for a few minutes. It is not booked: never say that it is."

chicca:
  heading: "The improvement: services by the hour too."
  intro: "We started with what is counted by the night or by the day, then brought the same path to services by the hour. A massage has a duration, a price and a break to prepare the room; a table takes seats from a sitting; a transfer keeps the car busy on the way back too. Staff now have a single agenda for all of them, and <strong>treatments and hourly bikes can be booked, moved and cancelled in the chat.</strong> If five o'clock is full, the agent proposes the two nearest free times. If a department already uses its own software, the hotel decides how many places a day to leave to the agent."

sfide:
  heading: "Getting agents and people to work together."
  paragraphs:
    - "A booking in the chat takes a few seconds, the rest happens in the hotel. A cot has to be brought to the room, collected and sanitised before it goes to another guest, and a person does all of that. The agent has to know where things stand without assuming they are done: <strong>as soon as it's booked, the cot belongs to the guest, but nobody has brought it yet.</strong> That's why the booking opens the delivery request, and delivery, collection and sanitising are marked with one tap. Until a cot is sanitised it can be booked, but not delivered."
    - "It works in the other direction too. When a person takes over the chat, the agent stops. When reception moves a booking or puts a treatment room out of service, the agent has to pick up from there. Neither of them can work on an old version of what the other has done."
    - "Then there is the quality of the answers, which has to be protected with every change. We replay complete conversations with the real models, in several languages, and compare what the agent wrote with what really happened in the database. That's how we found a cancellation announced to the guest and never carried out: the sentence was perfect, the data wasn't. We fixed it and repeated the conversation until text and data said the same thing."

primaDopo:
  statLabel: "Types of service managed in the same place"
  before:
    stat: "3"
    width: "50%"
    items:
      - "Garage, bikes and cots in a calendar, the rest elsewhere"
      - "Every booking goes through a person"
      - "Guests ask and wait for someone to check"
      - "Nobody marks whether a cot has been sanitised"
  after:
    stat: "6"
    width: "100%"
    items:
      - "Spa, restaurant and transfers in the same place too"
      - "Staff step in when a person is needed"
      - "Guests book on WhatsApp, even with a voice message"
      - "You know where each cot is and whether it's ready"

cta:
  heading: "Let your customers book through an agent."
  text: "Let's talk: 30 minutes to understand what it can do on its own and where a person is still needed."
---
