---
lang: en
translationOf: skill-suggerite
title: "Suggested skills on SeVedemo: the right weight for every skill"
excerpt: "SeVedemo now splits a profile's skills by relevance and keeps them updated over time. <strong>The ones you confirm weigh more</strong> than those proposed by the LLM."
seo:
  title: "Suggested skills on SeVedemo: weighting every skill right"
published: "2026-10-20"
project: "SeVedemo"
cover:
  kind: video
  src: /releases/skill-suggerite/skill-suggerite.mp4
  poster: /releases/skill-suggerite/copertina.png
  alt: "Suggested skills on SeVedemo: search weight 0.64 for a suggested skill, 1.00 for a confirmed one, 0 for a rejected one"
metric:
  value: "× 1.00"
  label: "the weight of a skill you confirm"
---

Showing backend work is never easy. At [SeVedemo](https://www.linkedin.com/company/sevedemo/) we spend a lot of time refining how skills are mapped, and the criterion we invest in most is **relevance**.

With this release SeVedemo recognises and analyses how a professional evolves over time: which skills consolidate, which evolve and which get left behind.

The person stays at the centre. Skills confirmed by the profile owner weigh more than those extracted by an LLM, because search shouldn't turn into a race to write the best profile for a machine.

## From a flat list to three tiers

Skills come from three sources: the uploaded CV, the LinkedIn profile import or what the freelancer writes by hand. Before, they all ended up in a flat list, on the same level, with no distinction.

Now every skill is compared with the profile (bio, experience and education) and lands in one of three tiers:

- **relevant**: declared or confirmed, included by default with a weight of **× 1.00**;
- **related**: inferred by the LLM, weighted **× 0.75** until the freelancer approves or discards them;
- **not relevant**: excluded or rejected, they don't count in search.

![Before and now: skills extracted from CV, LinkedIn or by hand split into relevant, related and not relevant](/releases/skill-suggerite/1-fasce.jpg)

## A profile that keeps itself up to date

The profile isn't extracted only once. When something changes (a new LinkedIn sync, one more experience, a CV with a new course, a rewritten bio) the application recognises the change and proposes a new set of skills consistent with that evolution.

Proposals are renewed at every extraction, while the freelancer's choices stay: a rejected skill never comes back. In the example in the video, over six months and four extractions a designer profile goes from 4 to 9 relevant skills, as it moves towards motion, 3D and the design lead role.

![Four extractions in six months: at every profile update the proposed related skills change and the relevant ones grow](/releases/skill-suggerite/2-aggiornamento.jpg)

## Decide once

Compatible skills appear in a section only the freelancer can see. With **+** they join their skills, with **×** they are never proposed again.

Every skill has a single name: «Usability Tests» becomes «usability testing», and a skill already in the profile isn't proposed again. That way the name matches what the company is searching for more easily, and duplicates and misspelt skills disappear.

![The skills section with the added skills, the buttons to confirm or reject and the state of each skill after saving](/releases/skill-suggerite/3-conferma.jpg)

## The weight in search

When a company searches for a professional, the different degrees of relevance contribute to the result in different ways:

> contribution = 0.85 × similarity × weight, + 0.15 if the name is an exact match

A suggested skill gets you found, but lower down (0.64 in the example). The same skill confirmed reaches 1.00, and a rejected one doesn't count. The freelancer's confirmation counts more than any suggestion.

There's also a cap: at most 30 skills per profile, to avoid profiles inflated with skills.

![Search for «prototyping»: contribution 0.64 when suggested, 1.00 when confirmed, 0 when rejected, and the 30-skill cap](/releases/skill-suggerite/4-peso.jpg)

## In short

- more effective extraction, from CV, LinkedIn or by hand;
- no more duplicates or misspelt skills;
- a relevance and a weight for every skill;
- human input always takes priority.

The LLM proposes, the freelancer decides, search weighs.
