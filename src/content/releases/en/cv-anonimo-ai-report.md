---
lang: en
translationOf: cv-anonimo-ai-report
title: "CVs and AI Report: less manual work and fewer anonymisation errors"
excerpt: "Two new tools on SeVedemo: <strong>up to 20 anonymous CVs in one click</strong> and a job offer report with applications ranked by fit."
seo:
  title: "CVs and AI Report: less manual work, fewer errors"
published: "2026-11-17"
project: "SeVedemo"
cover:
  kind: video
  src: /releases/cv-report/cv-report.mp4
  poster: /releases/cv-report/copertina.png
  alt: "Anonymous CV and Application AI Report: a report of six anonymous candidates scored from 0 to 100"
metric:
  value: "20 CVs"
  label: "anonymised in one click"
---

Copy, paste, black out the phone number, rename the file, send. Multiply that by every candidate, every week, for dozens of job offers a day.

To answer this problem we released two new tools on [SeVedemo](https://www.linkedin.com/company/sevedemo/): the **CV anonymiser** and the **AI Report** for job offers.

## Reducing manual work and mitigating anonymisation errors

Preparing an anonymous CV by hand means opening a new file and copying, one at a time, the blocks you need: experience, skills, education. Name, email, phone and city stay out, but you also have to hunt for them inside the bio, where they often repeat.

That's about six copy-pastes per CV. With 20 candidates it becomes 120, and the next day you start again with another offer.

![Creating an anonymous CV by hand: 6 copy-pastes per CV, 120 for 20 CVs](/releases/cv-report/1-a-mano.jpg)

## Anonymise several profiles at once

Now, from the applications list or from your personal pool, you pick the profiles and download a single ZIP with the anonymous CVs, up to 20 at a time.

A PDF in a standard format is created for each CV, with name and contact details removed and the city reduced to its region, protecting the candidate's privacy. The result is a profile that highlights the candidate's skills and experience, without revealing personal information and with your company's logo: ready to send to the client.

![Six applications selected and the ZIP with six anonymous CVs, name and contacts removed](/releases/cv-report/2-anonimi.jpg)

## Analysing an offer in a few seconds

The second tool helps analyse candidates against an offer. Each application gets a fit score that assesses how relevant the candidate's skills, experience and rates are, producing a score from 0 to 100.

The result is a report that collects up to 50 applications, ranked by score and filterable by application status, creating an anonymous shortlist ordered by fit.

![From an offer with 50 applications to the report: anonymous candidates ranked from 92 to 46](/releases/cv-report/3-report.jpg)

## The LLM explains, the code checks

For each candidate the LLM writes a card: technical skills, seniority, requirements met, availability, dwelling on strengths and highlighting risks. The model receives the anonymous profile and works only on that, so it sees skills and experience, not the person.

The comment stays optional and must not be able to fail the whole thing, which is why the code runs two checks before the PDF:

- **no personal data**: the LLM can't write the candidate's personal data, no name, no city, no contact details;
- **only skills from the profile**: the LLM can't attribute skills the candidate doesn't have.

If either check fails there's a new attempt; if it fails again, the card goes out with the score only, without a comment.

![Anonymous profile with a score of 92 and the LLM's card, with the two checks before the PDF](/releases/cv-report/4-controlli.jpg)

## A cached PDF that saves tokens

The report is a static PDF meant to be approved and sent to the client as it is, or shared with colleagues. If neither the candidate nor the offer has changed, the PDF is cached and needs no further LLM calls. That saves tokens and processing time.

![First request 19.9 s with 19 LLM calls, the same request 0.18 s with 0 tokens](/releases/cv-report/5-salvato.jpg)

## Two tools to free up time for relationships

Neither of these tools is meant to reject or select candidates: the decision stays with whoever does the recruiting. They exist to free people and companies from standard paperwork.

And that's where we want to focus automation and the use of AI, with privacy and compliance as the next area of work.

For now both tools are behind a feature flag, on the headhunter, team and enterprise plans.

Try them on SeVedemo and tell me what we can do to give you back time for relationships and human connections.
