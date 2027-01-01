---
title: Micro-frontend communication
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 2 · Architectures and Challenges"
kicker: "Building Micro-Frontends · Ch. 2 · Lesson 3 of 4"
order: 2003
prev: /micro-frontends/0002-composing-micro-frontends
prevLabel: "Lesson 2: Composing & routing"
next: /micro-frontends/0004-micro-frontends-in-practice
nextLabel: "Lesson 4: In practice"
quiz:
  - id: mfe-ch2-l3-q1
    q: The two kinds of micro-frontend communication are?
    a: ["UI events + data", "Props, callbacks", "HTTP, websockets", "State, reducers"]
    correct: 0
  - id: mfe-ch2-l3-q2
    q: Sharing state via a global store across slices is?
    a: ["An antipattern", "A good practice", "A must for SPAs", "The one option"]
    correct: 0
  - id: mfe-ch2-l3-q3
    q: Which notification mechanism does the book recommend first?
    a: ["An event bus one", "A global store", "A shared action", "A direct call"]
    correct: 0
  - id: mfe-ch2-l3-q4
    q: A custom event can be lost if a team does what?
    a: ["Stops its spread", "Renames events", "Adds a payload", "Emits on time"]
    correct: 0
  - id: mfe-ch2-l3-q5
    q: Why does an event bus help with iframe micro-frontends?
    a: ["One shared bus", "Iframes block", "Iframes share", "Iframes props"]
    correct: 0
  - id: mfe-ch2-l3-q6
    q: Web storage is shared across slices only when they share a?
    a: ["Common subdomain", "A random port", "A single frame", "A big reducer"]
    correct: 0
  - id: mfe-ch2-l3-q7
    q: Passing data via query strings is a bad idea for?
    a: ["Sensitive data", "A product id", "A page index", "A sort order"]
    correct: 0
  - id: mfe-ch2-l3-q8
    q: A vertical split mainly communicates using which options?
    a: ["Storage or query", "Bus or emitter", "Props, context", "Store, reducer"]
    correct: 0
---

The fourth and last decision of the framework: once your slices live on the page, **how do
they talk** without becoming coupled? The whole point of micro-frontends is independent
deployment — so the answer is never "share a big global store." This lesson covers the
decoupled ways to notify and to share data.

::note{title="Where this fits your mission"}
This is the decision that keeps teams independent in practice. Pick the wrong mechanism (a
shared global state) and you silently rebuild the monolith you were trying to escape.
::

## Two kinds of communication

::cards
::card{n="1" title="UI events"}
One micro-frontend needs to **notify** others that something happened — while staying
decoupled. Nobody holds a reference to anybody else.
::

::card{n="2" title="Shared data"}
Passing **data** between slices. Either **ephemeral** (short-lived, e.g. a selected
product ID) or **long-lived** (e.g. an authentication token).
::
::

::note{variant="key" title="The anti-pattern to avoid"}
New teams reach for a **global state manager** to share state across micro-frontends. In a
distributed system this is an **anti-pattern**: it creates coupling and friction between
teams and **breaks independent deployment** — the opposite of the goal. It is fine in a
monolith; it is wrong here.
::

## Notifying: event bus vs. custom events

To let slices react to each other without direct references, the book gives two options.

::diagram-event-bus
::

::cards
::card{n="A" title="Event bus / event emitter"}
A mechanism that lets decoupled parts communicate via events. A **container or the
application shell** instantiates the bus and injects (or exposes) it to every
micro-frontend. Emit once; any interested slice listens and reacts. **The book's
recommended first choice.**
::

::card{n="B" title="Custom events"}
Normal DOM events with a custom body, dispatched on an object all slices can reach (e.g.
`window`). The risk: a custom event **bubbles through the DOM**, so if a team accidentally
stops propagation before it reaches `window`, the message is lost.
::
::

```js
new CustomEvent("myCustomEvent", {
  detail: {
    someData: 12345,
  },
});
```

::note{variant="tip" title="Why the bus wins with iframes"}
If your micro-frontends are **iframes**, each one has its _own_ `window` object, so "dispatch
on window" is ambiguous. An injected event bus sidesteps that — there is one shared bus
regardless of how many window objects exist.
::

## Sharing data across views

::cards
::card{n="W" title="Web storage / cookies"}
For data like an **auth token**: use **local storage, session storage, or cookies**. Any
slice can read and write it independently — as long as the micro-frontends live on the
**same subdomain**.
::

::card{n="Q" title="Query strings / URL"}
For **ephemeral** data: pass it in the URL, e.g. `/products/details?id=123`. Simple, but
**not secure** for sensitive data like passwords or user IDs.
::
::

## The whole framework, on one card

::note{variant="future" title="Decision framework recap (all four decisions)"}
**Define** (horizontal / vertical) → **Compose** (client / edge / server) → **Route**
(client / edge / server) → **Communicate**. For a **horizontal** split you can use any of:
event emitter, custom events, web storage, query strings. For a **vertical** split (separate
views), you mainly use web storage or query strings — there are no sibling slices on the
same page to notify.
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 2**,
section "Micro-Frontend Communication" (pp. 31–34), figures 2-6 to 2-8 and Table 2-2.
::

::ask
**Stuck or curious?** Ask your teacher (me): "show me a minimal event bus in code", "what
exactly breaks if two teams share a Redux store?", or "when is a cookie better than local
storage for the token?"
::
