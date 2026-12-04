---
lang: en
translationOf: jev-model-grader
title: "Jev on SeVedemo: a concrete use case as a model grader"
excerpt: "Jev judges the skills extracted from each profile: it keeps <strong>the 30 that matter</strong>, ranked by relevance and recency."
published: "2026-09-22"
project: "SeVedemo"
cover:
  kind: video
  src: /releases/jev/jev.mp4
  poster: /releases/jev/copertina.png
  alt: "Jev on SeVedemo: the LLM proposes the skills, Jev checks them, the code decides which to keep"
metric:
  value: "0.48 s"
  label: "to judge the skills of a profile"
---

One of the things that excites me most about working on a product is the chance to experiment and stay in touch with innovation day after day.

## The scepticism about Jev

I've read a lot of scepticism about how useful Jev really is, and complaints about the lack of concrete use cases. To answer, I decided to try it directly on [SeVedemo](https://www.linkedin.com/company/sevedemo/), giving it the role of **model grader**: a model asked to judge an output. In our case it judges the relevance of the skills we extract from profiles before turning them into embeddings.

## The problem: too many skills, no control

Without going into too much detail: the goal is to reduce each profile's skills to a maximum of 30, rank them by frequency and relevance and give each one a score.

The problem came from the fact that our LLM extracted skills independently, and we kept 30 of them.

10 consecutive extractions produced 10 similar lists, but in an inconsistent order that wasn't based on relevance to the profile.

![Extraction until now: 32 labels from the LLM, cut to the first 30 with no checks](/releases/jev/1-estrazione.jpg)

## Jev as a grader

For each candidate skill Jev answers three questions: did the person really use it? Is it a skill? How central is it to their career? The model only makes decisions in parallel, without generating text: that's how it solves the ranking problem with low latency and low cost. On average it takes 0.48 seconds per profile (over 36 requests, 1.08 s at most), for about $0.00034.

![Jev assesses each candidate skill: used, is a skill, centrality](/releases/jev/2-grader.jpg)

## Cleanup and synonyms

A simple rule decides what stays: every answer must pass a 50% confidence threshold. That removes skills used rarely or never, and those that aren't skills (like «communication»). When the problem is the name instead, weak or uncommon, the LLM proposes up to three established synonyms and Jev re-evaluates them without knowing they've been rewritten. Extraction precision goes from 94% to 98%.

![The rule: used, skill and established name above 0.5; weak names are replaced by a synonym](/releases/jev/3-sinonimi.jpg)

## Only the 30 that matter get in

Skills are organised by four criteria, and only the top 30 make it into the profile:

1. central in recent experience;
2. used regularly across consecutive roles;
3. marginal, but used in previous roles;
4. not used in the last two positions.

The idea is to give a consistent weight to a skill used 5 years ago and to one used every day for the last 4 months. In the same profile, «frontend development» goes from position 31, below the cut, to 2.

![Cut to 30 ranked by centrality: frontend development goes from #31 to #2](/releases/jev/4-taglio-30.jpg)

## Update: in production

The next step was to let users confirm, discard and re-evaluate the skills we extract, so later extractions can correct course. The flow is now in production: I cover skill confirmation in the article on [suggested skills](/en/showcase/skill-suggerite/).

## Is Jev worth using?

For heaven's sake, nothing you couldn't get with any LLM at temperature 0 and a `json_schema` as the response. Jev doesn't make extraction more precise on its own and doesn't explain its choices: it judges and ranks.

![What improves and what it doesn't guarantee](/releases/jev/5-ipotesi.jpg)

What I like most about Typesafe (Jev), besides the free output tokens of course, is that it brought back the flexibility you get by balancing a model's cognitive and decision-making abilities.
