---
title: Defining a micro-frontend
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 2 · Architectures and Challenges"
kicker: "Building Micro-Frontends · Ch. 2 · Lesson 1 of 4"
order: 2001
prev: /micro-frontends/0009-chapter-1-review
prevLabel: "Chapter 1 review"
next: /micro-frontends/0002-composing-micro-frontends
nextLabel: "Lesson 2: Composing & routing"
quiz:
  - id: mfe-ch2-l1-q1
    q: In the horizontal split, how many micro-frontends share one view?
    a: ["Several on it", "Exactly one", "Never any", "Only two"]
    correct: 0
  - id: mfe-ch2-l1-q2
    q: Over-granular, tightly coupled distributed parts form what?
    a: ["A distributed monolith", "A bounded context", "A core subdomain", "A single spa"]
    correct: 0
  - id: mfe-ch2-l1-q3
    q: Which DDD term hides details and exposes an API contract?
    a: ["The bounded context", "The single widget", "The event stormer", "The window object"]
    correct: 0
  - id: mfe-ch2-l1-q4
    q: For Netflix, the catalog is which type of subdomain?
    a: ["The core subdomain", "A generic subdomain", "A support subdomain", "A legacy subdomain"]
    correct: 0
  - id: mfe-ch2-l1-q5
    q: When should you decide to split a bounded context?
    a:
      [
        "Last responsible moment",
        "Right at project start",
        "Before any metrics",
        "After every sprint",
      ]
    correct: 0
  - id: mfe-ch2-l1-q6
    q: A large API surface toward the container signals what?
    a: ["Too much coupling", "A healthy slice", "A core subdomain", "A generic domain"]
    correct: 0
  - id: mfe-ch2-l1-q7
    q: Compared to components, micro-frontends are best described as?
    a: ["Coarse and specialized", "Tiny and reusable", "Nested and generic", "Shared and global"]
    correct: 0
  - id: mfe-ch2-l1-q8
    q: Which split suits teams new to micro-frontends best?
    a: ["The vertical split", "The nested split", "The generic split", "The coupled split"]
    correct: 0
---

Chapter 2 hangs on one mental model: the **micro-frontend decision framework**. It is four
decisions you make up front — **define, compose, route, communicate**. This lesson takes
only the first, and the most consequential: _what even counts as a micro-frontend in your
architecture?_ Get the answer here right and the next three decisions get easier.

::note{title="Where this fits your mission"}
This is the decision that turns "I can build components" into "I can slice a frontend into
autonomous slices owned by separate teams." It is the architecture-level move you are
reading the book to learn.
::

::note{variant="key" title="The book's definition (memorize this)"}
A micro-frontend represents a **business subdomain** that is **autonomous**, **independently
deliverable**, built with the same or different technologies, has a **low degree of
coupling**, and is **owned by a single team**.
::

## The one decision, two ways to split

Defining a micro-frontend means choosing how to slice the UI. There are two ways, and they
are **not mutually exclusive** — one app can use both in different views.

::cards
::card{n="H" title="Horizontal split"}
**Several micro-frontends share one view.** Multiple teams own different parts of the same
screen and must coordinate. More flexible (you can reuse a micro-frontend across views)
but needs more discipline and governance. Too much granularity → coupling → a _distributed
monolith_.
::

::card{n="V" title="Vertical split"}
**One team owns a whole business domain** (e.g. authentication, catalog), typically one
micro-frontend per view, often as an SPA. This is where **DDD** comes in. Best starting
point for teams new to micro-frontends.
::
::

::diagram-split-comparison
::

::note{variant="future" title="Frontend analogy, then the warning"}
A horizontal split feels like composing a page from widgets several teams built. The trap:
if those widgets must constantly talk to each other to work, you have not built independent
slices — you have built a **distributed monolith**: physically split, but tightly coupled,
so you pay the cost of distribution and keep none of the independence.
::

## The vertical split borrows from DDD

Domain-driven design gives you the vocabulary to find independent slices. Three terms carry
the chapter.

::cards
::card{n="1" title="Subdomain"}
A distinct, isolated area of the business with its own responsibilities and model. You
find them with a workshop called **event storming** (product, testers, devs map the system
end to end from the business view, not the technical one).
::

::card{n="2" title="Bounded context"}
A logical boundary that **hides implementation details** and exposes an **API contract**.
In a vertical split you can map one frontend + its backend into the same bounded context.
::

::card{n="3" title="Contract"}
The agreed API between contexts. It lets teams work in parallel on different subdomains
without stepping on each other.
::
::

### Three kinds of subdomain (the Netflix example)

Categorizing them matters because you invest differently in each.

::note{variant="tip" title="Core / Supporting / Generic"}
**Core** = the reason the app exists; invest in senior devs, code quality, fast feedback
(Netflix: the _catalog_). **Supporting** = related but not a differentiator (the _voting
system_). **Generic** = needed but not special, often off-the-shelf (_sign-in /
payments_).
::

::diagram-subdomains
::

::note{title="How you actually find the boundary"}
Decide at the **last responsible moment** — premature splitting is the enemy. Start from
**data and metrics**: if 70% of landing-page users enter the auth journey but only 40%
subscribe, that behavior tells you where a real seam is. No observability yet? Build it
first — without dashboards you are blind to how users move through the app. Revisit
boundaries as the business evolves.
::

## Test your boundaries (the heuristic)

Mezzalira's mental model for checking whether a slice is a _micro-frontend_ and not just a
component:

::diagram-boundary-test
::

::cards
::card{n="✓" title="Small API surface"}
Expose few properties to the container. Lots of props → the container owns the context →
coupling. A micro-frontend is **context-aware**: it needs little (a product ID, a session
token) to work.
::

::card{n="✓" title="Coarse-grained, not reusable"}
Components aim for reuse and extensibility. Micro-frontends aim for **independence**, so
they are specialized and _not_ very reusable. Many micro-frontends per view, or deep
nesting, is a smell of wrong boundaries.
::
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 2**,
sections "Micro-Frontend Decision Framework" → "Defining Micro-Frontends" → "Testing Your
Micro-Frontend Boundaries" (pp. 18–27). For the DDD background the book defers on (event
storming), it points you to Vlad Khononov's _Learning Domain-Driven Design_.
::

::ask
**Stuck or curious?** Ask your teacher (me): "give me a real app and let me pick the split",
"why is a global state manager an anti-pattern here?", or "walk me through event storming
once."
::
