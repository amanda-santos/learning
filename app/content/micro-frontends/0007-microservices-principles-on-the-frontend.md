---
title: The seven principles, mapped to the frontend
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 1 · Principles"
kicker: "Building Micro-Frontends · Ch. 1 · Lesson 2 of 3"
order: 1007
prev: /micro-frontends/0006-why-micro-frontends-exist
prevLabel: "Lesson 1: Why they exist"
next: /micro-frontends/0008-micro-frontends-not-a-silver-bullet
nextLabel: "Lesson 3: Not a silver bullet"
quiz:
  - id: mfe-ch1-l2-q1
    q: Slices should be modeled around what, per the first principle?
    a: ["Business domains", "Frontend tools", "Component types", "Folder layouts"]
    correct: 0
  - id: mfe-ch1-l2-q2
    q: Defining the API contract early is also known as being?
    a: ["API-first now", "Test-driven", "Mobile-first", "Server-only"]
    correct: 0
  - id: mfe-ch1-l2-q3
    q: Decentralization lets which person make the technical call?
    a: ["The domain team", "A central board", "The oldest dev", "A single lead"]
    correct: 0
  - id: mfe-ch1-l2-q4
    q: Independent deployment depends on keeping the API surface?
    a: ["Small and tight", "Broad and rich", "Shared by all", "Fixed forever"]
    correct: 0
  - id: mfe-ch1-l2-q5
    q: Which principle is genuinely new on the frontend side?
    a: ["Isolated failures", "Automation work", "Hidden details", "Business domains"]
    correct: 0
  - id: mfe-ch1-l2-q6
    q: A small API surface toward the container is a sign of what?
    a: ["Low coupling now", "High coupling now", "A config object", "A generic domain"]
    correct: 0
  - id: mfe-ch1-l2-q7
    q: Which quote frames the highly-observable principle?
    a: ["Everything fails now", "Move fast, break", "Less is more so", "Ship it and see"]
    correct: 0
  - id: mfe-ch1-l2-q8
    q: Automation mainly gives developers which valuable thing?
    a: ["Fast feedback loop", "A bigger budget", "More shared code", "Fewer services"]
    correct: 0
---

When the author started with micro-frontends in 2016 there was no playbook, so he borrowed
the **microservices principles** (from Sam Newman's _Building Microservices_) and asked: do
these apply to the UI? They do. These seven are the backbone of the whole book. The skill
here is using them as a **checklist** — for any frontend design, ask "does this honour each
principle, and if not, why?"

::note{title="Where this fits your mission"}
A checklist is how senior architects avoid re-deriving everything per project. Learn these
seven once and you can audit any micro-frontend proposal — yours or a coworker's — in
minutes.
::

::diagram-seven-principles
::

::cards
::card{n="1" title="Modeled around business domains"}
Split by **DDD domains**, not by technology or component type. Find slices along user
journey steps (checkout, search, profile) or business capabilities. A micro-frontend
_owns a domain_; a component only solves a technical problem.
::

::card{n="2" title="Culture of automation"}
Tens or hundreds of parts can't ship by hand. You need solid CI/CD with a **fast feedback
loop**. Automation also enforces guardrails — bundle-size budgets, shared-library
versions, design-system updates — and shapes the right team behaviours.
::

::card{n="3" title="Hidden implementation details"}
Define an **API contract early** (API-first) and encapsulate the rest. Teams change
internal logic at their own pace; others are affected only when the contract itself
changes — and no domain leaks into neighbouring slices.
::

::card{n="4" title="Decentralization"}
Let the owning team pick the right tool instead of a one-size-fits-all lowest common
denominator. Leadership sets **guardrails**; teams decide within them, without waiting on a
central authority. The domain expert makes the call.
::

::card{n="5" title="Independent deployment"}
Each slice deploys on its own schedule, with no waiting on external dependencies. This is
the payoff — but it only holds if you kept the API surface small (principle 3) and didn't
treat the UI as "just components."
::

::card{n="6" title="Isolated failures"}
**New on the frontend.** Because the UI is composed _at runtime_, one slice can 404 or 500. You must degrade gracefully — hide a non-essential slice or show fallback content
rather than break the whole page.
::

::card{n="7" title="Highly observable"}
"Everything fails, all the time" (Werner Vogels). With tools like Sentry, New Relic or
LogRocket, invest in **resolving issues fast** over trying to prevent every one. Frontend
observability is now first-class.
::
::

::note{variant="tip" title="The principle that reshapes your instincts: the API surface"}
The single biggest difference between a _micro-frontend_ and a _component_: a component
exposes a broad API coupled to its container, so changing it ripples outward. A
micro-frontend exposes the **bare minimum needed to understand the user's context** —
typically little more than a session token and something like a product ID. Small API
surface = low coupling = real independence.
::

::diagram-component-vs-mfe
::

::note{variant="future" title="Two of the seven feel different on the frontend"}
**Isolated failures** and **observability** are where the frontend diverges most. Runtime
composition means a missing slice is a live UX problem, not just a server log line — so
graceful fallbacks and frontend monitoring become non-negotiable. The other five map almost
directly from the backend.
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 1**,
sections "Microservices Principles" → "Applying Principles to Micro-Frontends" (pp. 8–13).
Builds on Sam Newman's _Building Microservices_ for the principles, and the DDD books in
your library for "modeled around business domains."
::

::ask
**Stuck or curious?** Ask your teacher (me): "run one of my real apps through the seven
principles", or "why does a big props API make something a component, not a micro-frontend?"
::
