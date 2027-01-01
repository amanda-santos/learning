---
title: Micro-frontends in practice
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 2 · Architectures and Challenges"
kicker: "Building Micro-Frontends · Ch. 2 · Lesson 4 of 4"
order: 2004
prev: /micro-frontends/0003-micro-frontend-communication
prevLabel: "Lesson 3: Communication"
next: /micro-frontends/0005-chapter-2-review
nextLabel: "Review & mind map"
quiz:
  - id: mfe-ch2-l4-q1
    q: Formula 1 migrated to micro-frontends using which pattern?
    a: ["The strangler fig", "A big-bang swap", "A global store", "An edge rewrite"]
    correct: 0
  - id: mfe-ch2-l4-q2
    q: Roughly how much did F1 subscriptions/sign-ups rise?
    a: ["Around 34 percent", "Around 10 percent", "Around 80 percent", "Around 05 percent"]
    correct: 0
  - id: mfe-ch2-l4-q3
    q: Which two companies built on Module Federation?
    a: ["Netflix and BMW", "Dunelm and DAZN", "Zalando and F1", "PayPal and OT"]
    correct: 0
  - id: mfe-ch2-l4-q4
    q: Netflix built which internal micro-frontend framework?
    a:
      [
        "A tool called Lattice",
        "A tool called Tailor",
        "A tool called Bootst",
        "A tool called Fragme",
      ]
    correct: 0
  - id: mfe-ch2-l4-q5
    q: OpenTable serves components from a registry shaped like a?
    a: ["A Docker registry", "A plain git repo", "A single iframe", "A global reducer"]
    correct: 0
  - id: mfe-ch2-l4-q6
    q: DAZN composes its micro-frontends mostly on the?
    a: ["Fully client side", "Fully server side", "Only at the edge", "Only the origin"]
    correct: 0
  - id: mfe-ch2-l4-q7
    q: Dunelm composes its micro-frontends mainly on the?
    a: ["The server side", "The browser side", "The edge nodes", "A shared store"]
    correct: 0
  - id: mfe-ch2-l4-q8
    q: BMW loads any framework inside a shell built with?
    a: ["An Angular shell", "A jQuery shell", "A Svelte shell", "A Vue.js shell"]
    correct: 0
---

The chapter closes with proof it works at scale. Micro-frontends are ~10 years old in medium
and large organizations. This lesson is lighter — the goal is **pattern recognition**: who
uses them, which approach they picked, and why. The one number worth memorizing is the
Formula 1 result.

::note{title="Where this fits your mission"}
These are the names you cite when someone asks "is this a real architecture or a fad?"
Knowing who runs it in production — and the composition style each chose — grounds the
earlier abstract decisions in reality.
::

::note{variant="key" title="The number to remember: Formula 1"}
After migrating from a monolith to micro-frontends (using the **strangler fig pattern**, a
gradual replace), F1 reported **+34% subscriptions/sign-ups**, **−26% platform costs**, and
big Lighthouse gains (**+30% web, +56% mobile web**). Independent testing/deployment,
design-system integration, and granular caching made it possible.
::

## What is the strangler fig pattern?

F1 did not rewrite everything at once. The **strangler fig pattern** is a **gradual
migration**: a router (or an application shell) sits in front of the old monolith, and you
replace **one feature at a time** with a new micro-frontend while both run side by side.
Each migrated route points at the new slice; the rest still hits the monolith. When the last
route moves, the monolith is fully "strangled" and removed. No scary big-bang cutover.

::diagram-strangler-fig
::

## Who runs micro-frontends, and how

::cards
::card{n="1" title="Zalando"}
EU fashion/ecommerce. Early open-source pioneer (**Tailor.js**), now replaced by
**Interface Framework** — more focused on components and GraphQL than on fragments.
::

::card{n="2" title="Formula 1"}
Migrated monolith → micro-frontends with the **strangler fig pattern**. Big wins in
subscriptions, cost, and performance; extracted reusable parts for F1 TV and F1 Fantasy.
::

::card{n="3" title="Dunelm"}
UK ecommerce. **Server-side rendering** composition, serverless on AWS. Started on
Next.js, moving to plainer React.js (Next was used mostly for routing).
::

::card{n="4" title="Netflix"}
Revenue & growth built an internal framework, **Lattice**, on **Module Federation** —
solving dependency management and runtime loading.
::

::card{n="5" title="PayPal"}
The logged-in web app _is_ a micro-frontend architecture; multiple teams build one payment
experience, and they share their approaches with the community.
::

::card{n="6" title="BMW"}
A B2B portal unifying many apps to cut user cognitive load. Any framework loads inside
their **Angular shell** via **Module Federation**.
::

::card{n="7" title="OpenTable"}
**OpenComponents** (OSS, also used by Skyscanner): a **registry** — like a Docker registry
— serving components as HTML fragments, rendered server- or client-side. Let them reuse
US-built parts in Australia.
::

::card{n="8" title="DAZN"}
Live/VOD sports. Fully **client-side**: SPAs + components orchestrated by a client agent
(**bootstrap**), targeting web, smart TVs, set-top boxes, and consoles.
::
::

::note{variant="tip" title="Pattern to notice"}
Two names keep recurring as the _how_: **Module Federation** (Netflix, BMW) for runtime
loading and shared dependencies, and the **strangler fig pattern** (F1) for migrating off a
monolith gradually. Also note the spread of composition styles: DAZN is client-side, Dunelm
is server-side, OpenTable is a fragment registry — the same paradigm, many shapes.
::

::note{variant="future" title="Not only browsers"}
The chapter's closing point: micro-frontends ship beyond the browser — desktop apps,
consoles, and smart TVs (DAZN). More companies keep adopting it: New Relic, Starbucks,
Amazon, Microsoft.
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 2**,
section "Micro-Frontends in Practice" and "Summary" (pp. 35–38). The F1 figures are from Ivan
Rigoni's AWS re:Invent 2024 talk, as cited in the book.
::

::ask
**Chapter 2 done.** Ask your teacher (me): "quiz me across all of Chapter 2", "which
company's approach is closest to my project?", or "ready for Chapter 3 (Discovering
Micro-Frontend Architectures)?"
::
