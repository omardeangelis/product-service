---
lang: en
translationOf: onboarding-saas
title: "The onboarding that fills itself: from 12.5% to 80% completion."
excerpt: "An 11-step manual flow that only 12.5% of users finished. We replaced it with a profile synced from LinkedIn: Apify extracts the data, the user reviews and confirms, and now 80% complete onboarding in under 37 seconds."
seo:
  title: "The onboarding that fills itself: from 12.5% to 80%"
  description: "An 11-step manual flow only 12.5% of users finished, replaced by a profile synced from LinkedIn: now 80% complete onboarding in under 37 seconds."
tags: ["Real shipped code", "Talent platform · SaaS", "Onboarding & activation"]
order: 1
published: "2026-03-20"
cover:
  kind: video
  src: /case-studies/onboarding/onboarding.mp4
  poster: /case-studies/onboarding/onboarding-poster.png
  alt: "The new onboarding in action"

home:
  tag: "Talent platform"
  title: "Onboarding completion up from 12.5% to 80%."
  problem: "11 manual steps that took about 15 minutes: out of 500 registered users, only 12.5% completed their profile."
  solution: "Import and sync the profile from LinkedIn with an Apify scraper that pre-fills the fields, and leave the user to review and confirm."
  metrics:
    - value: "6.4×"
      label: "completion rate"
    - value: "−84%"
      label: "cost per active profile"

meta:
  cliente: "SeVedemo · Talent platform"
  ruolo: "Product Engineer"
  durata: "4 weeks"
  stack: "React · TanStack · Express · Apify · PostHog"

contesto:
  heading: "A platform where the profile is the product."
  paragraphs:
    - "SeVedemo connects digital freelancers with companies. To make sign-up and profile upkeep simpler, we built a sync with LinkedIn."
    - "Sign-ups were growing, driven by acquisition campaigns at about €3.50 per registered user. Complete profiles were not. <strong>Out of 500 registered users, only 12.5% reached the end of onboarding:</strong> activating a profile and making it visible had a hidden cost of about €28. 87.5% of the budget stayed stuck inside a form."

problema:
  heading: "11 manual steps, 15 minutes of forms, 87.5% drop-off."
  intro: "The first step was to rebuild the funnel and find the friction. We set up PostHog and tracked every event on the cohort of 500 registered users. The product worked; the friction was all at the entry point."
  items:
    - title: "11 mandatory steps, all filled in by hand."
      text: "Skills, role, experience, education, bio, rate, languages, photo, contacts: every screen a form, every field typed from scratch."
    - title: "About 15 minutes on average to complete."
      text: "Information the user had <em>already written</em> elsewhere, on LinkedIn or in their CV, that we asked them to copy by hand without giving anything back."
    - title: "Only 12.5% made it to the end."
      text: "Everyone else was left with a half-finished profile: invisible to companies, no value received, no reason to come back."
  funnel:
    title: "Onboarding funnel before the change"
    rows:
      - { label: "Sign-up", width: "100%", value: "100%" }
      - { label: "Skills and role", width: "54%", value: "54%" }
      - { label: "Experience and education", width: "28%", value: "28%" }
      - { label: "Onboarding completed", width: "12.5%", value: "12.5%", drop: true }
    note: "Cohort of 500 registered users, funnel instrumented with PostHog before the change."
  gallery:
    caption: "The old flow: 9 of the 11 manual entry screens every user had to go through."
    shots:
      - { src: "/case-studies/onboarding/old-flow/1-skills.png", alt: "Old flow: entering skills by hand" }
      - { src: "/case-studies/onboarding/old-flow/2-role.png", alt: "Old flow: choosing a role" }
      - { src: "/case-studies/onboarding/old-flow/3-experience.png", alt: "Old flow: entering work experience" }
      - { src: "/case-studies/onboarding/old-flow/4-edu.png", alt: "Old flow: entering education" }
      - { src: "/case-studies/onboarding/old-flow/5-bio.png", alt: "Old flow: writing the bio" }
      - { src: "/case-studies/onboarding/old-flow/6-price.png", alt: "Old flow: setting the rate" }
      - { src: "/case-studies/onboarding/old-flow/7-lingue.png", alt: "Old flow: entering languages" }
      - { src: "/case-studies/onboarding/old-flow/8-profile.png", alt: "Old flow: completing the profile" }
      - { src: "/case-studies/onboarding/old-flow/9-contact.png", alt: "Old flow: entering contact details" }

risultati:
  heading: "The numbers first."
  cards:
    - { pre: "12.5% → ", from: 12, to: 80, post: "%", label: "users who complete onboarding" }
    - { pre: "−", from: 0, to: 84, post: "%", label: "acquisition cost per active profile, at the same ad spend" }
    - { pre: "+", from: 0, to: 38, post: "%", label: "organic sign-ups in the 60 days after release" }
  chart:
    title: "Before / after the change"
    rows:
      - { label: "Completion · before", width: "16%", value: "12.5%" }
      - { label: "Completion · after", width: "100%", value: "80%", after: true }
      - { label: "Ad cost per active profile · before", width: "100%", value: "~€28", gap: true }
      - { label: "Ad cost per active profile · after", width: "16%", value: "€4.40", after: true }
      - { label: "Time to complete · before", width: "100%", value: "~15 min", gap: true }
      - { label: "Time to complete · after", width: "5%", value: "37 s", after: true }
  note: "One of the most interesting results of the post-release analysis was <strong>organic sign-ups:</strong> the platform started bringing in users on its own. In the 60 days after release PostHog recorded a 38% spike in sign-ups unrelated to campaigns. Complete profiles get found and shared, and they bring in other professionals at no cost."

soluzione:
  heading: "The profile syncs from LinkedIn."
  intro: "The idea was to reuse the work and the value the user had already created on LinkedIn, which also makes keeping the profile up to date easier later on. Here is how."
  items:
    - title: "An Apify scraper does the dirty work. Two of them, actually."
      text: "An Apify scraper, plus a fallback one, extracts experience, education, skills, languages and bio from the public LinkedIn profile. A service orchestrates them: after extraction, an LLM maps and categorises the freelancer, pulls out skills and experience, and rebuilds the profile in a format that fits the platform. All in under 37 seconds."
    - title: "Parsing, extraction and mapping in real time."
      text: "TanStack Query handles optimistic polling of the extraction. As soon as the skills are ready the user sees the pre-filled form, while the rest is still being extracted. The flow is asynchronous and tuned for speed, so the user never waits."
    - title: "Users review what is already filled in."
      text: "The user's cognitive load is kept to a minimum: they only add what is missing, such as hourly rate, CV, contacts and portfolio."
  video:
    src: "/case-studies/onboarding/onboarding.mp4"
    caption: "The new flow recorded in real time: from LinkedIn sync to completed onboarding in under 37 seconds."

chicca:
  heading: "The profile stays in sync with LinkedIn."
  intro: "Keeping your LinkedIn profile up to date means keeping your SeVedemo profile up to date. One button, <strong>Update</strong>, runs the sync again and shows the differences to confirm, and in under 15 seconds the profile matches reality again."
  video:
    src: "/case-studies/onboarding/resync.mp4"
    caption: "One click and the profile realigns with LinkedIn in under 15 seconds."

sfide:
  heading: "What could go wrong (and how we avoided it)."
  paragraphs:
    - "<strong>Profiles are messy:</strong> missing sections, unpredictable formats, and plenty of creativity in job titles. We relaxed the validation: if something cannot be mapped, the field stays empty and the LLM rebuilds it from the overall context."
    - "<strong>The manual path is still there:</strong> it became the fallback, together with import from a CV."

primaDopo:
  statLabel: "Onboarding completed"
  before:
    stat: "12.5%"
    width: "16%"
    items:
      - "11 mandatory steps, about 15 minutes of forms"
      - "Every field copied by hand from LinkedIn or the CV"
      - "12.5% completion rate across 500 users"
      - "About €28 of ad spend per active profile"
      - "Incomplete profiles, invisible to companies"
  after:
    stat: "80%"
    width: "100%"
    items:
      - "Profile created and synced with LinkedIn in under 37 seconds"
      - "Fields pre-filled by the scraper: users review instead of typing"
      - "80% completion"
      - "€4.40 per active profile at the same spend"
      - "Profile kept up to date over time with one click"

cta:
  heading: "Want more users to finish your onboarding?"
  text: "Let's talk: 30 minutes to look at your funnel and see if we can help."
---
