---
title: Why micro-frontends exist
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 1 · Principles"
kicker: "Building Micro-Frontends · Ch. 1 · Lesson 1 of 3"
order: 1006
next: /micro-frontends/0007-microservices-principles-on-the-frontend
nextLabel: "Lesson 2: The seven principles"
quiz:
  - id: mfe-ch1-l1-q1
    q: For a brand-new MVP, which architecture does the book favor?
    a: ["A plain monolith", "Full micro set", "Edge rendering", "Split services"]
    correct: 0
  - id: mfe-ch1-l1-q2
    q: Microservices mainly reduce which burden for a developer?
    a: ["The cognitive load", "The network cost", "The design work", "The server bill"]
    correct: 0
  - id: mfe-ch1-l1-q3
    q: A badly-drawn microservice boundary tends to create what?
    a: ["Tight coupling now", "A faster deploy", "A smaller team", "A shared cache"]
    correct: 0
  - id: mfe-ch1-l1-q4
    q: When are micro-frontends composed into one full app?
    a: ["At runtime now", "At build time", "In the editor", "Before coding"]
    correct: 0
  - id: mfe-ch1-l1-q5
    q: The old frontend model paired a fat server with a what?
    a: ["A thin client", "A thick client", "A second API", "A local cache"]
    correct: 0
  - id: mfe-ch1-l1-q6
    q: The author warns that premature code reuse tends to cause?
    a: ["More complexity", "Less coupling", "Faster deploys", "Smaller bundles"]
    correct: 0
  - id: mfe-ch1-l1-q7
    q: Micro-frontends optimize primarily for which property?
    a: ["Team independence", "Maximum reuse", "Least code now", "Single owner"]
    correct: 0
---

Chapter 1 opens with a _story_, not a technique: how a product grows from a monolith to
microservices, and why the frontend eventually hits the same wall the backend already hit.
Get this story straight and the rest of the book reads as "the obvious next step" rather
than a pile of new jargon. This lesson gives you one skill — **place any project on that
growth path and name the pressure that would push it forward (or the reason it should stay
put)**.

::note{title="Where this fits your mission"}
You want to reason at the architecture level. Architecture decisions are responses to
_pressure_ — team size, release risk, scaling cost. This lesson trains you to read the
pressure first, before reaching for a pattern.
::

::note{variant="key" title="The book's definition (memorize this)"}
A micro-frontend is an **independently developed, tested, and deployed** slice of a user
interface that represents a **business domain**. It combines with other micro-frontends
**at runtime** to build a complete application, so teams work autonomously and release
features on their own schedule.
::

## The growth path: monolith → microservices → micro-frontends

Each stage solves the previous stage's pain and brings its own. You move on only when the
current pain is real — never because a pattern is fashionable.

::diagram-growth-path
::

::cards
::card{n="1" title="Monolith"}
One artifact, one CI/CD pipeline, easy observability, simple deploys, horizontal scaling
by adding servers. **The right choice for a new project / MVP** — it lets you focus on
business logic instead of infrastructure. It slows down only once team and codebase grow
large.
::

::card{n="2" title="Microservices"}
Split the backend into smaller scoped codebases, each owned by a team, each with its own
database. Less cognitive load, independent scaling. The cost: heavy **automation,
observability and monitoring**, and a badly-drawn boundary creates coupling — a "big ball
of mud."
::

::card{n="3" title="Micro-frontends"}
The frontend never had a good scaling story — the old answers were shared component
libraries and code reuse. Micro-frontends apply the microservices idea to the UI so a team
can own a whole business domain, frontend _and_ backend, end to end.
::
::

::note{variant="future" title="The trap the chapter names: premature abstraction"}
The old frontend instinct is "reuse as much code as possible." The author warns that
abstracting code for reuse too early usually costs more than it saves — an abstraction built
to be reused "tens of times" often gets reused twice while making the codebase harder to
change. Micro-frontends optimize for **independence**, not reuse. Hold that thought; it
explains every principle in the next lesson.
::

## What pushed the frontend to this point

The backend learned to scale per-team with microservices. The frontend lagged because the
old model was a **fat server** (all logic) and a **thin client** (just display). User
expectations changed — more interactivity, subscription apps, mobile-first journeys — so the
client got heavy, and a single frontend codebase owned by many teams became the bottleneck.

::note{variant="tip" title="Read the pressure, then pick the stage"}
Ask: Is the team large and distributed? Do releases carry big-bang risk? Is this a
long-lived platform or a legacy you must replace gradually? **Yes** to several → the growth
path is pulling you forward. Mostly **no** → stay where you are; a monolith or plain SPA is
cheaper and simpler.
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 1**,
sections "Monolith to Distributed Systems" → "Moving to Microservices" → "Introducing
Micro-Frontends" (pp. 1–8).
::

::ask
**Stuck or curious?** Ask your teacher (me): "place my current project on this path", "why
is a monolith still fine for us?", or "what exactly made the frontend the bottleneck?"
::
