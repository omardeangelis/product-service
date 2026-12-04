---
lang: en
translationOf: motion-design
title: "UX and animation to build a product users want to use."
excerpt: "Polishing the experience is almost never the priority: animation feels like a luxury, visual feedback something to do «later». Yet that is exactly where a product you have to use parts ways with one you want to use. This is the story of a systematic refinement of motion, and I won't just tell it: the demos are live, you can click them."
seo:
  description: "A systematic refinement of motion in a product: visual feedback, easing and timing, with live demos you can click to feel the difference."
tags: ["Real shipped code", "Talent platform · SaaS", "UX & motion engineering"]
order: 4
draft: false
published: "2026-07-26"
cover:
  kind: curve
  value: "cubic-bezier(0.32, 0.72, 0, 1)"
  alt: "The easing curve used across the whole interface"

home:
  tag: "Talent platform · Motion"
  title: "UX and animation: a product users want to use."
  problem: "Buttons that stayed silent when pressed, popovers appearing in mid-air, drawers destroyed in an instant: the app worked, but the experience stayed rough, and users, seeing no response, pressed again."
  solution: "One curve as the common thread, feedback on every press, animated exits and respect for reduced motion: an interface that responds, a smoother experience. In the case study the demos are live: you can click them."
  metrics:
    - value: "162"
      label: "files refined by touching a single component"
    - value: "160ms"
      label: "of feedback on every press"

meta:
  cliente: "SeVedemo · Talent platform"
  ruolo: "Product Engineer"
  durata: "1 month"
  stack: "Solid.js · Motion · Kobalte · Tailwind"

contesto:
  heading: "Shifting the focus to the user."
  paragraphs:
    - "After months spent building features, the platform worked, but polishing the experience had never been the priority. Yet a digital product is a physical object too: pop-ups, buttons and modals come from somewhere, react when you touch them, move, leave the stage. Motion is the information that holds them together. It tells you where something comes from, where it goes, what has changed. When it is missing, users struggle more, even if they can't say why."

problema:
  heading: "Users weren't getting the right responses."
  intro: "Before writing a single line of CSS I took a census of the existing motion: what moved, with which curve, and what simply vanished. The picture was consistent, in the worst sense: almost everything used the browser defaults, or nothing at all."
  items:
    - title: "No visual response."
      text: "Across the whole app there wasn't a single active state on buttons: pressing produced no reaction. On mobile, or on a slow network, users had no way of knowing whether the click had landed, so they pressed again."
    - title: "Elements that moved unnaturally."
      text: "Menus, tooltips and popovers expanded from their own centre, materialising in mid-air, detached from the button that was pressed. Drawers came in with the default easing and on close were destroyed instantly. In the ATS the panel emptied out before it even disappeared. Nothing moved the way a real object would."
    - title: "Accessibility and performance."
      text: "The «reduce motion» preference was ignored or applied at random, items in the collapsed sidebar had no tooltip, long menus overflowed the edge of the screen. And <em>transition-all</em> animated any property, including the ones that force the browser to recalculate layout on every frame."

risultati:
  heading: "A few numbers, a big difference under the finger."
  cards:
    - { pre: "", from: 0, to: 162, post: "", label: "files gained press feedback thanks to a single shared component" }
    - { pre: "", from: 0, to: 200, post: "ms", label: "exit for drawers, on the same curve they enter with" }
    - { pre: "0", post: "", label: "transition-all left in the code: explicit lists, only properties the GPU animates without recalculating layout" }
  note: "The real result of a refinement doesn't live in a funnel: it lies in the fact that <strong>the interface now responds.</strong> That's why, a little further down, the case study isn't just something to read: the demos are live, with the same curves and durations that went to production. You can click them."

soluzione:
  heading: "Making motion carry information."
  intro: "The principle behind every change: <strong>motion must give information</strong>, where something comes from, where it goes, what has changed, and never draw attention to itself. The common thread is a single curve, the one from iOS sheets: it starts decisively and settles softly. Defined once in the tokens, used everywhere."
  items:
    - title: "A shared motion vocabulary."
      text: "Two named curves, <em>ease-drawer</em> for panels and drawers and a strong ease-out for micro-feedback, plus standard durations: 160ms for a press, 200ms for exits, 300ms for layout changes. Decisions are made once, not component by component."
    - title: "Shared components, not pages."
      text: "Press feedback went into the base button used by 162 files: one change in one place refined the whole app. Same logic for menus, popovers, selects and drawers: fix the source, not the thousand instances."
    - title: "Exits exist."
      text: "A panel that closes should leave the stage, not be destroyed: the content outlives the close just long enough, 200ms, to slide away on the same curve it came in with. Closing has a direction, it is no longer a hard cut."

motion:
  heading: "Why talk when you can try?"
  intro: "Motion can't be judged from a screenshot. These five demos recreate the main changes with the real values that went to production: same curves, same durations, same origins. The scenarios are separate: try the <em>before</em>, then the <em>after</em>, and feel the difference."
  curve:
    value: "cubic-bezier(0.32, 0.72, 0, 1)"
    caption: "The iOS sheet curve: it starts decisively and settles softly. It is the common thread of every change."
  items:
    - eyebrow: "Buttons · press feedback"
      title: "Now they respond when you press them."
      before: "No press feedback: across the whole app there wasn't a single <code>:active</code> state. On mobile, or on a slow network, pressing seemed to do nothing until the screen changed."
      after: "The shared button, the one used by 162 files, compresses to <code>scale 0.97</code> while you hold it, in 160ms. A nod, not a jump: the interface heard you."
      demo: "press"
      demoLabel: "Demo · press and hold each button"
      demoNote: "real values: 160ms · cubic-bezier(0.23, 1, 0.32, 1)"
    - eyebrow: "Menus · tooltips · popovers · selects"
      title: "They grow from the point where you open them."
      before: "They appeared by expanding from their own centre, as if materialising in mid-air, detached from the button that was pressed."
      after: "They expand from their real <code>transform-origin</code>: they seem to grow out of the button you touched."
      demo: "origin"
      demoLabel: "Demo · click one scenario at a time"
      demoNote: "slowed down and exaggerated to make the starting point visible"
    - eyebrow: "Drawers · sheets"
      title: "The iOS curve, not the default easing."
      before: "The browser's generic easing: a slightly mechanical movement that starts and ends flat."
      after: "The <code>ease-drawer</code> curve: a decisive initial snap and a soft landing. The physical feel of iOS sheets."
      demo: "easing"
      demoLabel: "Demo · open one, then the other"
      demoNote: "same duration (460ms, slowed down): only the curve changes"
    - eyebrow: "Drawers · closing"
      title: "And now they leave, instead of vanishing."
      before: "On close the drawer vanished at once: closing and throwing away the content were the same thing, in the same instant, and the panel was destroyed before it could slide away. In the ATS it was even worse: it left empty."
      after: "The panel outlives the close just long enough to leave the stage: <code>200ms</code> on the same curve it came in with, content still in place."
      demo: "exit"
      demoLabel: "Demo · open, then close each one"
      demoNote: "real duration: 200ms. The whole difference is in the second click"
    - eyebrow: "Sidebar"
      title: "It collapses all in one go."
      before: "Collapsing happened in three steps: the icon jumped to the centre, the section title left an empty gap, collapsed items had no tooltip."
      after: "Bar and content move in unison: the icon stays put, the title folds in height, the label fades. And every collapsed item shows its tooltip."
      demo: "sidebar"
      demoLabel: "Demo · click the bar to collapse it"
      demoNote: "bar and content in unison, in 300ms"
  outro: "If you have «reduce motion» turned on, these demos adapt on their own: the fade stays, the movement goes. Exactly like the app does."

tech:
  heading: "Stack, animation curves and how they're implemented."
  intro: "The stack is <strong>Solid.js</strong>, with <strong>Kobalte</strong> for component primitives, popovers, selects, tooltips, accessible and with the right states to animate, and <strong>Motion</strong> where a transition isn't enough. But the core is the token vocabulary that makes choices repeatable: the values you feel in the demos above are these."
  items:
    - title: "The vocabulary as design tokens."
      text: "Two named curves and three standard durations. The difference between a crafted interface and one animated at random is all here: motion decisions are made once, then reused."
      deepDive:
        label: "DeepDive · the motion tokens"
        blocks:
          - title: "Curves and durations, defined once"
            lang: "css"
            code: |
              :root {
                /* the iOS sheet curve: starts decisively, settles softly */
                --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
                /* strong ease-out for micro-feedback (press, hover) */
                --ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1);

                --dur-press: 160ms;  /* press feedback */
                --dur-exit: 200ms;   /* exits */
                --dur-layout: 300ms; /* sidebar and layout changes */
              }
    - title: "Press feedback on the shared button."
      text: "The independent <em>scale</em> property, not <em>transform</em>: it composes with any transform already on the button without overwriting it. 160ms in and out: a nod, not a jump."
      deepDive:
        label: "DeepDive · the :active state"
        blocks:
          - title: "One component, 162 files refined"
            lang: "css"
            code: |
              .button {
                transition:
                  background-color var(--dur-press) var(--ease-out-strong),
                  scale var(--dur-press) var(--ease-out-strong);
              }

              .button:active {
                scale: 0.97; /* the independent property: leaves the existing transform alone */
              }
    - title: "The exit that outlives unmounting."
      text: "A component that unmounts on close leaves nothing to animate. Kobalte primitives handle this on their own: they keep the node alive until the closing animation has finished. For custom panels the pattern is this: closing becomes an intermediate state that keeps panel and content alive for the 200ms of the exit; the real unmount only comes once the transition has finished."
      deepDive:
        label: "DeepDive · the exit pattern, stripped to the bone"
        blocks:
          - title: "The closing state drives the transition"
            lang: "css"
            code: |
              .drawer[data-state='open'] {
                transform: translateX(0);
                transition: transform var(--dur-exit) var(--ease-drawer);
              }

              .drawer[data-state='closing'] {
                transform: translateX(100%); /* same curve as the entrance, in reverse */
                transition: transform var(--dur-exit) var(--ease-drawer);
              }
          - title: "Unmounting waits for the transition to end"
            lang: "tsx"
            code: |
              const [state, setState] = createSignal<'open' | 'closing' | 'closed'>('open');

              // closing doesn't unmount: it goes through the intermediate state
              const close = () => setState('closing');

              // the content stays in place for the 200ms of the exit;
              // only once the transition has finished is the panel really unmounted
              const onTransitionEnd = () => {
                if (state() === 'closing') setState('closed');
              };
    - title: "No more transition-all, and reduced motion as a rule."
      text: "Explicit property lists: transform and opacity, what the compositor animates without recalculating layout. And with «reduce motion» on, the movement goes and the fade stays: the information «something appeared» is never lost."
      deepDive:
        label: "DeepDive · the right properties and reduced motion"
        blocks:
          - title: "Less motion, not zero motion"
            lang: "css"
            code: |
              @media (prefers-reduced-motion: reduce) {
                .popover {
                  /* the fade stays: something appeared */
                  animation: fade-in var(--dur-press) linear;
                  /* the movement doesn't */
                  transform: none;
                }
              }

sfide:
  heading: "Redesigning state management and generalising the work."
  paragraphs:
    - "<strong>Exits clash with the component lifecycle.</strong> A panel unmounted the very instant it closes leaves nothing to animate: that's why drawers vanished at once. To get there I had to reorganise state management, for the better: closing became an explicit state of the component instead of an instantaneous event, keeping panel and content alive for the 200ms of the exit; unmounting only comes once the transition has finished. In the ATS, where the drawer emptied out before it even closed, the same reorganisation fixed that too."
    - "<strong>Generalising without breaking anything.</strong> The point was never the single component: it was redefining the shared primitives, button, popover, select, drawers, so that every refinement would spread across the whole app on its own and stay maintainable over time. Every change was additive, an active state, a curve in the tokens, never a layout change, and the changes were closed one at a time, with follow-up fixes coming from review and real use. That's how one change in one place refined 162 files."

primaDopo:
  statLabel: "Files and elements with crafted animations"
  before:
    stat: "0"
    width: "4%"
    items:
      - "No active state anywhere in the app"
      - "Popovers and menus materialising in mid-air"
      - "Drawers destroyed instantly, with no exit"
      - "transition-all everywhere and reduced motion ignored"
  after:
    stat: "162+"
    width: "100%"
    items:
      - "scale 0.97 in 160ms on every button, from a single shared component"
      - "Menus and popovers grow from the point where you open them"
      - "200ms exits on the same curve as the entrance"
      - "Only transform and opacity, and whoever asks for less motion gets it"

cta:
  heading: "Build a product your users want to use."
  text: "30 minutes in front of your interface: I'll tell you honestly where motion gives information and where it is missing."
---
