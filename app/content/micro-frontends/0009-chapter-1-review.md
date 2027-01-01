---
title: Chapter 1 — review & mind map
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 1 · Principles"
kicker: "Building Micro-Frontends · Ch. 1 · Review"
order: 1009
prev: /micro-frontends/0008-micro-frontends-not-a-silver-bullet
prevLabel: "Lesson 3: Not a silver bullet"
quiz:
  - id: mfe-ch1-rev-q1
    q: For a brand-new MVP, which architecture does the book favor?
    a: ["A plain monolith", "Full micro set", "Edge rendering", "Split services"]
    correct: 0
  - id: mfe-ch1-rev-q2
    q: When are micro-frontends composed into one full app?
    a: ["At runtime now", "At build time", "In the editor", "Before coding"]
    correct: 0
  - id: mfe-ch1-rev-q3
    q: A micro-frontend represents which unit of the business?
    a: ["A whole domain", "A single button", "A shared config", "A data table"]
    correct: 0
  - id: mfe-ch1-rev-q4
    q: Slices should be modeled around what, per the first principle?
    a: ["Business domains", "Frontend tools", "Component types", "Folder layouts"]
    correct: 0
  - id: mfe-ch1-rev-q5
    q: Which principle is genuinely new on the frontend side?
    a: ["Isolated failures", "Automation work", "Hidden details", "Decentralizing"]
    correct: 0
  - id: mfe-ch1-rev-q6
    q: A small API surface toward the container signals what?
    a: ["Low coupling now", "High coupling now", "A config object", "A generic domain"]
    correct: 0
  - id: mfe-ch1-rev-q7
    q: The author warns that premature code reuse tends to cause?
    a: ["More complexity", "Less coupling", "Faster deploys", "Smaller bundles"]
    correct: 0
  - id: mfe-ch1-rev-q8
    q: Defining the API contract early is also known as being?
    a: ["API-first now", "Test-driven", "Mobile-first", "Server-only"]
    correct: 0
  - id: mfe-ch1-rev-q9
    q: According to the book, micro-frontends are best described as?
    a: ["Not silver bullet", "Always correct", "Never worth it", "One size fits"]
    correct: 0
  - id: mfe-ch1-rev-q10
    q: Which is listed as a unique frontend challenge to solve?
    a: ["Sharing the state", "Writing the SQL", "Sizing the VM", "Indexing a table"]
    correct: 0
  - id: mfe-ch1-rev-q11
    q: Which is a listed circumstance where they fit well?
    a: ["A large dev team", "A tiny weekend app", "A static brochure", "A one-off script"]
    correct: 0
  - id: mfe-ch1-rev-q12
    q: The closing motto says to aim for the least worst what?
    a: ["Set of trade-offs", "Amount of code", "Number of teams", "Count of slices"]
    correct: 0
---

All of Chapter 1 on one page: a one-paragraph summary, a mind map, and a **mixed quiz** that
interleaves the three lessons so you recall across topics, not in order. Come back here to
refresh before moving into Chapter 2.

::note{variant="key" title="The chapter in five lines"}
Projects grow along a path — **monolith** (best for an MVP) → **microservices** →
**micro-frontends** — and you move only when real pressure demands it. A micro-frontend is
an independently deployed UI slice that owns a **business domain** and composes with others
**at runtime**. The seven microservices principles map onto the frontend: domains,
automation, hidden details, decentralization, independent deployment, and — newly prominent
on the frontend — **isolated failures** and **observability**. The tell of a true slice is a
**small API surface**. But they add real complexity, so they are **not a silver bullet**:
aim for the least worst combination of trade-offs.
::

## Mind map

::diagram-ch1-mind-map
::

::note{variant="future" title="Two ideas to carry into Chapter 2"}
**Business domains** (principle 1) become the vertical/horizontal _split_ decision. The
**small API surface** test becomes the boundary test for "is this a micro-frontend or just a
component?" Chapter 2 turns these principles into the four-part decision framework.
::

## Mixed review quiz

Questions from all three lessons, interleaved. Answer from memory; your progress is saved.

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — all of **Chapter 1,
"Micro-Frontend Principles"** (pp. 1–15).
::

::ask
**Next:** ask your teacher (me) "ready for Chapter 2?" — _Micro-Frontend Architectures and
Challenges_, where these principles become the define / compose / route / communicate
decision framework (already in this course as lessons 2.1–2.4).
::
