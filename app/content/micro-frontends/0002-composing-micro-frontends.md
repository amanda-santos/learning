---
title: Composing & routing micro-frontends
course: micro-frontends
courseTitle: Building Micro-Frontends
chapter: "Ch. 2 · Architectures and Challenges"
kicker: "Building Micro-Frontends · Ch. 2 · Lesson 2 of 4"
order: 2002
prev: /micro-frontends/0001-defining-micro-frontends
prevLabel: "Lesson 1: Defining"
next: /micro-frontends/0003-micro-frontend-communication
nextLabel: "Lesson 3: Communication"
quiz:
  - id: mfe-ch2-l2-q1
    q: In client-side composition, what assembles the page?
    a: ["An app shell here", "The origin server", "An edge ESI tag", "A shared global"]
    correct: 0
  - id: mfe-ch2-l2-q2
    q: Which markup language is used for edge-side composition?
    a: ["Edge Side Includes", "Hyper Style Sheets", "Server Page Markup", "Client Query Lang"]
    correct: 0
  - id: mfe-ch2-l2-q3
    q: Which composition assembles the page at the origin server?
    a: ["The server-side one", "The client-side one", "The edge-side one", "The browser-side one"]
    correct: 0
  - id: mfe-ch2-l2-q4
    q: Modern client-side composition commonly uses which tool?
    a: ["The ModuleFederation", "Just a plain iframe", "Just an origin ESI", "A global state hub"]
    correct: 0
  - id: mfe-ch2-l2-q5
    q: Server-side routing is hardest to get right under what?
    a: ["Heavy burst traffic", "Tiny static pages", "A single app shell", "Low daily traffic"]
    correct: 0
  - id: mfe-ch2-l2-q6
    q: Edge-side routing decides which page based on what?
    a: ["Mostly the page URL", "The user auth state", "The server app logic", "A global shared bus"]
    correct: 0
  - id: mfe-ch2-l2-q7
    q: Which routing is best for auth- or geolocation-based logic?
    a: ["The client-side one", "The edge-side one", "The server-side one", "The cache-side one"]
    correct: 0
  - id: mfe-ch2-l2-q8
    q: Can you combine composition and routing approaches?
    a: ["Yes, you can mix", "No, never do it", "Only on servers", "Only via iframes"]
    correct: 0
---

Lesson 1 settled the first decision of the framework — **defining** a micro-frontend. This
lesson takes the next two: once you have your slices, **where do you glue them into one
page** (compose), and **who decides which slice to load** (route)? The key insight: these
two decisions are _tied together_ — pick one and you have mostly picked the other.

::note{title="Where this fits your mission"}
"Where the page gets assembled" is a frontend-architecture decision with real cost and
scaling consequences. Knowing the three places — and their trade-offs — is what lets you
reason about a micro-frontend system instead of just a component tree.
::

## Composition: three places to assemble the page

There are three spots where separate micro-frontends become one view. Think of them as
moving the assembly point closer to, or further from, the user.

::diagram-composition
::

::cards
::card{n="1" title="Client-side"}
An **application shell** in the browser loads each micro-frontend (a JS or HTML entry
point) from the **CDN** (or origin if not cached) and appends it to the DOM. Works for
**both** horizontal and vertical splits. Modern tools: **Module Federation**,
**single-spa**. (Early days used iframes or client-side includes / transclusion.)
::

::card{n="2" title="Edge-side"}
The **CDN** assembles the view, often with **ESI (Edge Side Includes)**, an XML markup
from 2001. Drawback: every CDN implements ESI differently, so multi-CDN or porting means
refactors. **Not widely used** — mostly a horizontal-split technique.
::

::card{n="3" title="Server-side"}
The **origin server** fetches all micro-frontends and builds the page. Cacheable pages get
a long TTL at the CDN. **Personalized** pages need a serious scalability plan to avoid
downtime. Mostly a horizontal-split technique.
::
::

::note{variant="future" title="Frontend analogy"}
Client-side composition is like a **client-rendered SPA shell** that fetches widgets at
runtime. Server-side is like **SSR** stitching partials before sending HTML. Edge-side is
SSR's work pushed out to the CDN's points of presence. Same output — a stitched page — but
assembled at very different distances from the user.
::

::note{variant="tip" title="Transclusion, in one line"}
All three rely on **transclusion**: pulling one document into another by reference. The book
notes the everyday example — an `<img>` tag tells the client to fetch a resource and drop it
into the DOM. Micro-frontends do the same thing with whole UI slices.
::

### What ESI actually looks like

Edge-side composition is abstract until you see the markup. With **ESI (Edge Side
Includes)** you write a page template with placeholder tags, and the **CDN** fetches each
fragment and substitutes it in _before_ sending the page to the browser:

```html
<body>
  <esi:include src="https://cdn.acme.com/header" />
  <esi:include src="https://cdn.acme.com/catalog" />
  <esi:include src="https://cdn.acme.com/footer" />
</body>
```

The browser never sees the `esi:include` tags — it receives one already-stitched HTML page.
Each `src` points at a micro-frontend served from the edge. The catch the book flags: every
CDN implements ESI a little differently, so a multi-CDN strategy (or moving providers) can
force refactors. That portability cost is the main reason ESI stays niche.

## Routing: who picks which slice to load?

Routing decides _which_ view to show. It is **closely tied to composition** — the assembly
point usually dictates where routing happens too.

::cards
::card{n="S" title="Server-side routing"}
Routing runs at the **origin** (all app logic lives there). The hard part: **scaling**
under burst traffic (high RPS) — servers must scale horizontally fast and fetch MFEs per
request. A CDN helps, but dynamic/personalized data limits how much you can cache.
::

::card{n="E" title="Edge-side routing"}
Based purely on the **page URL**; the CDN assembles via transclusion at the edge. The
catch: **little room for advanced routing** — a real limitation to accept up front.
::

::card{n="C" title="Client-side routing"}
Load MFEs by **user state** (authenticated area vs. landing page). With an app shell, the
shell **owns the routing**: fetch the routing config, then decide which MFE to load. Best
for **complex routing** (auth, geolocation). No scalability issues.
::
::

::note{variant="key" title="The rule to remember"}
**Server-side composition → routing at the origin.** **Edge composition → URL-based routing
at the CDN** (and only simple routing). **Client-side → the app shell routes.** And none of
these are mutually exclusive — you can combine them (e.g. CDN + origin, or client + CDN).
::

::source
**Primary source**\
Luca Mezzalira, _Building Micro-Frontends_, 2nd ed. (O'Reilly, 2025) — **Chapter 2**,
sections "Micro-Frontend Composition" → "Routing Micro-Frontends" (pp. 27–31), figures 2-4
and 2-5.
::

::ask
**Stuck or curious?** Ask your teacher (me): "when would I ever choose edge-side despite its
limits?", "how does Module Federation actually load a remote at runtime?", or "give me a
scenario and let me pick composition + routing."
::
