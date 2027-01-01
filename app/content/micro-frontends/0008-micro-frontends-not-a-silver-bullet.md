---
title: Not a silver bullet
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 1 · Principles"
kicker: "Building Micro-Frontends · Ch. 1 · Lesson 3 of 3"
order: 1008
prev: /micro-frontends/0007-microservices-principles-on-the-frontend
prevLabel: "Lesson 2: The seven principles"
next: /micro-frontends/0009-chapter-1-review
nextLabel: "Chapter 1 review"
quiz:
  - id: mfe-ch1-l3-q1
    q: According to the book, micro-frontends are best described as?
    a: ["Not silver bullet", "Always correct", "Never worth it", "One size fits"]
    correct: 0
  - id: mfe-ch1-l3-q2
    q: Which is listed as a unique frontend challenge to solve?
    a: ["Sharing the state", "Writing the SQL", "Sizing the VM", "Indexing a table"]
    correct: 0
  - id: mfe-ch1-l3-q3
    q: Runtime composition most directly inflates which two things?
    a: ["Bundles, requests", "Teams, budgets", "Tables, indexes", "Tokens, routes"]
    correct: 0
  - id: mfe-ch1-l3-q4
    q: UX drift between teams is best prevented by a shared what?
    a: ["A design system", "A single repo", "A global store", "A test runner"]
    correct: 0
  - id: mfe-ch1-l3-q5
    q: All four challenges share a fix built on contracts plus?
    a: ["Guidelines, autom", "Bigger servers", "More managers", "Faster laptops"]
    correct: 0
  - id: mfe-ch1-l3-q6
    q: Which is a listed circumstance where they fit well?
    a: ["A large dev team", "A tiny weekend app", "A static brochure", "A one-off script"]
    correct: 0
  - id: mfe-ch1-l3-q7
    q: Replacing a legacy project should be done in which manner?
    a: ["Iteratively now", "One big-bang cut", "Never at all so", "Purely by hand"]
    correct: 0
  - id: mfe-ch1-l3-q8
    q: The closing motto says to aim for the least worst what?
    a: ["Set of trade-offs", "Amount of code", "Number of teams", "Count of slices"]
    correct: 0
---

The author closes Chapter 1 with a warning he says he "cannot stress enough":
micro-frontends add real complexity, technical _and_ organizational, and plenty of projects
fail from adopting them when they shouldn't. The skill this lesson builds is the one that
separates architects from pattern-chasers — **deciding when micro-frontends fit, and being
willing to say "not here."**

::note{title="Where this fits your mission"}
Knowing a pattern is easy; knowing when _not_ to use it is the senior move. This lesson
gives you the fit checklist and the trade-off mindset you can bring straight into a real
architecture review.
::

## The challenges that are unique to the frontend

Most microservices principles map cleanly, but runtime UI composition creates four problems
the backend doesn't face in the same way. Each needs a deliberate answer before you start.

::cards
::card{n="1" title="Shared state"}
Sessions, auth tokens, cart contents shared across independently deployed slices. Needs
strong boundaries and disciplined communication — otherwise tight coupling quietly undoes
the modularity you were buying.
::

::card{n="2" title="Routing"}
Coordinating navigation across slices, especially mixing global and local routing, can
fragment the logic and create brittle integrations if it isn't handled systematically.
::

::card{n="3" title="Performance monitoring"}
Composing many slices at runtime inflates bundle sizes and network requests. You mitigate
with smart caching, lazy-loading, and shared dependency management — but you must watch it
constantly.
::

::card{n="4" title="UX consistency"}
Independent teams drift. Without a shared design system and visual governance, small
differences in layout, styling and behaviour accumulate into a disjointed experience.
::
::

::note{variant="future" title="The through-line of all four"}
Every challenge is solved by the same trio: **well-defined API and UI contracts**, **shared
platform guidelines**, and **robust automation**. Micro-frontends need technical boundaries
_and_ organizational alignment — the org chart is part of the architecture.
::

## When micro-frontends actually fit

The book lists four circumstances where they're a sensible option. If few of these are true
for you, the cheaper monolith or plain SPA probably wins.

::diagram-fit-conditions
::

::note{variant="key" title="The motto to leave Chapter 1 with"}
The author quotes _Software Architecture: The Hard Parts_ — aim not for the best design but
for the **least worst combination of trade-offs**. If the drawbacks outweigh the benefits
for your project, choosing _not_ to use micro-frontends is a correct architectural answer.
::

::note{variant="tip" title="How to use this in a real review"}
Count the green lights, name the four challenges you'd have to fund (contracts, guidelines,
automation, design system), and weigh them against the independence you'd gain. State the
trade-off out loud. That sentence — "we gain X, we pay Y, and here's why it's worth it (or
not)" — is the deliverable.
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 1**,
sections "Challenges Unique to Micro-Frontends" → "Micro-Frontends Are Not a Silver Bullet"
→ "Summary" (pp. 13–15). The closing quote is from Ford, Richards, Sadalage & Dehghani,
_Software Architecture: The Hard Parts_.
::

::ask
**Stuck or curious?** Ask your teacher (me): "score my project against the four fit
conditions", or "give me a case where micro-frontends were the wrong choice and why."
::
