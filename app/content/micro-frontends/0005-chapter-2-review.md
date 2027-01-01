---
title: Chapter 2 — review & mind map
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 2 · Architectures and Challenges"
kicker: "Building Micro-Frontends · Ch. 2 · Review"
order: 2005
prev: /micro-frontends/0004-micro-frontends-in-practice
prevLabel: "Lesson 4: In practice"
quiz:
  - id: mfe-ch2-rev-q1
    q: A micro-frontend maps to which unit of the business?
    a: ["One subdomain", "One component", "One function", "One database"]
    correct: 0
  - id: mfe-ch2-rev-q2
    q: Several micro-frontends on one shared view is which split?
    a: ["Horizontal one", "Vertical type", "Nested style", "Generic kind"]
    correct: 0
  - id: mfe-ch2-rev-q3
    q: For Netflix, the catalog is which kind of subdomain?
    a: ["The core one", "A generic one", "A support one", "A legacy one"]
    correct: 0
  - id: mfe-ch2-rev-q4
    q: A large API surface toward the container signals what?
    a: ["Much coupling", "A fine slice", "A core area", "A tiny part"]
    correct: 0
  - id: mfe-ch2-rev-q5
    q: In client-side composition, what assembles the page?
    a: ["The app shell", "The origin srv", "An edge ESI", "A shared hub"]
    correct: 0
  - id: mfe-ch2-rev-q6
    q: Edge-side composition commonly uses which markup?
    a: ["Edge Side Include", "Hyper Style Set", "Server Page Mrk", "Client Qry Lang"]
    correct: 0
  - id: mfe-ch2-rev-q7
    q: Server-side routing struggles most under what?
    a: ["Heavy burst load", "Tiny static page", "A single shell", "Low daily load"]
    correct: 0
  - id: mfe-ch2-rev-q8
    q: Sharing state via one global store across slices is?
    a: ["An antipattern", "A good practice", "A must for SPAs", "The one option"]
    correct: 0
  - id: mfe-ch2-rev-q9
    q: Which mechanism does the book recommend to notify first?
    a: ["An event bus", "A global store", "A shared call", "A direct ref"]
    correct: 0
  - id: mfe-ch2-rev-q10
    q: When should you decide to split a bounded context?
    a: ["Last moment, data", "Right at the start", "Before any data", "After each sprint"]
    correct: 0
  - id: mfe-ch2-rev-q11
    q: Query strings are a poor choice for passing what?
    a: ["Sensitive data", "A product id", "A page index", "A sort order"]
    correct: 0
  - id: mfe-ch2-rev-q12
    q: Formula 1 migrated using which gradual pattern?
    a: ["The strangler fig", "A big-bang swap", "A global store", "An edge rewrite"]
    correct: 0
---

Everything from Chapter 2 on one page: a one-paragraph summary, a mind map of the whole
decision framework, and a **mixed quiz** that interleaves all four lessons so you recall
across topics, not in order. Come back here to refresh before moving on.

::note{variant="key" title="The chapter in five lines"}
A micro-frontend is a **business subdomain** that is autonomous, independently deliverable,
low-coupling, and owned by one team. Designing one means four up-front decisions — the
**decision framework**: **define** (horizontal vs. vertical split, guided by DDD subdomains
and bounded contexts), **compose** and **route** (client, edge, or server side — and they
travel together), and **communicate** (event bus or custom events to notify; web storage or
query strings to share data — never a global store). Test a boundary by its **API surface**:
small and context-aware is a micro-frontend, large and reusable is just a component. It is
proven in production (F1: +34% sign-ups), but it is **not a silver bullet**.
::

## Mind map

::diagram-ch2-mind-map
::

::note{variant="future" title="Three traps the chapter warns about"}
**Distributed monolith** (too granular → coupling). **Premature decomposition** (split at
the last responsible moment, guided by data/metrics). **Global shared state** across slices
(breaks independent deployment).
::

## Mixed review quiz

Questions from all four lessons, interleaved. Answer from memory; your progress is saved.

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — all of **Chapter 2**
(pp. 17–38).
::

::ask
**Next:** ask your teacher (me) "ready for Chapter 3?" — _Discovering Micro-Frontend
Architectures_, where the book turns these decisions into concrete vertical- and
horizontal-split implementations.
::
