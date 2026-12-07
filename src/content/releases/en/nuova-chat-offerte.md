---
lang: en
translationOf: nuova-chat-offerte
title: "The new SeVedemo chat: raising the quality of job offers"
excerpt: "We rebuilt the chat companies use to create a job offer: <strong>the model asks the questions</strong>, the offer fills in as you answer and the assistant stays with you during review."
seo:
  title: "The new SeVedemo chat for creating job offers"
  description: "On SeVedemo the model asks the questions, the offer fills in as you answer and during review you tell the assistant what to change, section by section."
published: "2026-12-04"
project: "SeVedemo"
caseStudy: offerte-ai
cover:
  kind: video
  src: /releases/nuova-chat/nuova-chat.mp4
  poster: /releases/nuova-chat/copertina.jpg
  alt: "The new SeVedemo chat: the assistant asks how long the job lasts while, on the right, the offer for an MCP Server Developer fills in"
metric:
  value: "5 questions"
  label: "one at a time, with the answers ready"
---

At some point you have to raise the quality. You can't keep producing good-enough solutions forever: you have to raise the quality of the product, take care of the interactions and of all those details a user doesn't notice until they use a product that isn't yours.

And no: the fact that users interact with your product more and more through agents is not a good reason to skip building a great experience.

At [SeVedemo](https://www.linkedin.com/company/sevedemo/) we rebuilt the chat companies use to create a job offer and find freelancers. The [first version](/en/case-study/offerte-ai/) had already replaced the old wizard: this one rebuilds the UI and the motion from scratch, lets the model ask the questions directly and keeps the assistant next to you during review too.

## The model asks the questions

It starts with one sentence: who you're looking for and what for. You can attach a job description or a reference CV, as a PDF, a DOCX or an image.

The assistant works out role, skills, category, areas and seniority, writes them into the offer and tells you how many answers are still missing. Then it asks the questions one at a time: duration, weekly commitment, work mode, rate and description. Each question comes with the most common answers ready to click and a line explaining what it's for, for example «it appears in the offer: whoever reads it knows right away how long the job lasts». If none fits, you write your own.

![The first of five questions, about how long the job lasts, with clickable answers and the offer on the right already filled in with title, category and skills](/releases/nuova-chat/1-domande.jpg)

## The offer fills in as you answer

On the right you see the offer as freelancers will read it, with a bar showing how far along you are and what's missing. Every answer goes into the right field and stays in the chat as a row with its own «Change», so you can go back without starting over.

If you don't have a precise budget, just say so. When there are enough freelancers with similar skills on the platform, the assistant proposes the range most of them ask for. When there are only a few, it estimates one and stays close to what they ask. Either way it marks the rate in the offer as its own proposal, and the rate goes in only when you confirm it.

![The user says they don't have a precise budget and the assistant proposes €300–350 a day, the range of freelancers with similar skills](/releases/nuova-chat/2-tariffa.jpg)

Once it has everything, the assistant writes the description from what you told it about the job: role, responsibilities and requirements.

![The complete offer, eight fields out of eight, with the description written by the assistant and the button to review it and search for freelancers](/releases/nuova-chat/3-offerta-pronta.jpg)

## The chat stays during review

During review the offer is split into sections: title and category, details, skills, description. The assistant sits next to it. You select a section and tell it what to change: «Write Product Engineer Senior» rewrites the title, «I'd like to raise the rate to 350-410» updates the rate and shows you the before and after. The assistant changes only what you asked for, and tells you when a request goes beyond the platform's limits.

Every change can be undone, the suggestions under the chat follow the section you're on (shorter, more specific, more technical description) and if you'd rather do it yourself there's a pencil on every section.

![Reviewing the offer: the sections on the left, on the right the assistant that rewrote the title and raised the rate, with a link to undo each change](/releases/nuova-chat/4-modifica.jpg)

## The details

Most of the work went into details you only notice when they're missing.

Every animation in the chat uses the same curve and a closed set of durations, so the whole flow moves the same way. The offer panel and the conversation move together, with the same timing.

The assistant's reply enters only once: the text you're reading doesn't disappear and come back in. While it's thinking, three small spheres move in 3D in place of the usual dots, and they show up only if the wait goes past 120 milliseconds, so a fast reply doesn't flash. The open question doesn't pulse: in the product a pulse means «loading», and there the system is waiting for you. The conversation scrolls by itself only if you're already at the bottom, and during review the value that just changed lights up for a moment, so you see where the assistant stepped in.

With reduced motion only opacity is left. Every screen went through a motion review and a UI review at every width, from 320 to 1440 pixels, and on short or landscape phones, where the input must always stay within reach.

## In short

- the model asks the questions, one at a time, with the answers ready;
- the offer fills in as you answer, and every answer changes with one click;
- with no budget, the assistant proposes the rate of freelancers with similar skills;
- during review you tell the assistant what to change, section by section, and you can always undo.

More and more people get things done every day by talking to a model. Our focus is bringing this way of interacting into the products we build, inside the interface people already use, with the same care as everything else.
