---
title: Glossary
course: micro-frontends
courseTitle: Building Micro-Frontends
kicker: "Building Micro-Frontends · Reference"
---

The shared vocabulary for this course. Every lesson uses these terms exactly as defined
here. Updated as new chapters introduce terms.

::glossary-term{term="Micro-frontend" tag="Defining"}
A business subdomain that is autonomous, independently deliverable, built with the same or
different technologies, has a low degree of coupling, and is owned by a single team.
::

::glossary-term{term="Decision framework" tag="Defining"}
The four up-front decisions for a micro-frontend architecture: define, compose, route, and
communicate.
::

::glossary-term{term="Horizontal split" tag="Defining"}
Several micro-frontends share one view; multiple teams own different parts of the same
screen and must coordinate. Flexible but needs governance.
::

::glossary-term{term="Vertical split" tag="Defining"}
One team owns a whole business domain (e.g. authentication, catalog), typically one
micro-frontend per view, often an SPA. Best for teams new to micro-frontends.
::

::glossary-term{term="Distributed monolith" tag="Defining"}
A system split across nodes that still behaves like a monolith: tightly coupled,
interdependent parts. The failure mode of over-granular micro-frontends — you pay for
distribution and keep none of the independence.
::

::glossary-term{term="DDD — Domain-Driven Design" tag="Defining"}
An approach that centers software on a rich domain model. Used here to find independent
slices of the frontend.
::

::glossary-term{term="Subdomain" tag="Defining"}
A distinct, isolated area of the business with its own responsibilities and model. Three
kinds: core, supporting, generic.
::

::glossary-term{term="Core / Supporting / Generic subdomain" tag="Defining"}
Core = the reason the app exists (invest the most; Netflix: catalog). Supporting = related
but not a differentiator (voting system). Generic = needed but not special, often
off-the-shelf (sign-in, payments).
::

::glossary-term{term="Bounded context" tag="Defining"}
A logical boundary that hides implementation details and exposes an API contract. In a
vertical split, a frontend and its backend can map to the same bounded context.
::

::glossary-term{term="Event storming" tag="Defining"}
A workshop that brings product, testers, and developers together to map the system end to
end from the business view, revealing subdomains.
::

::glossary-term{term="Conway's Law" tag="Defining"}
Organizations produce designs that copy their own communication structures. The _Inverse
Conway Maneuver_ evolves team structure to promote the architecture you want.
::

::glossary-term{term="Boundary test (heuristic)" tag="Defining"}
A micro-frontend has a small API surface and is context-aware (needs little, e.g. a product
ID or session token). A large props API, deep nesting, or many slices per view means it is
really a component.
::

::glossary-term{term="Composition" tag="Composing & routing"}
Where separate micro-frontends are assembled into one view: client side, edge side, or
server side.
::

::glossary-term{term="Application shell" tag="Composing & routing"}
A container in the browser that loads micro-frontends (from a CDN or origin) and, often,
owns the routing logic.
::

::glossary-term{term="Transclusion" tag="Composing & routing"}
Including one document inside another by reference, assembled at display time. Everyday
example: an `<img>` tag. Micro-frontends do this with whole UI slices.
::

::glossary-term{term="ESI — Edge Side Includes" tag="Composing & routing"}
An XML markup (proposed by Akamai/Oracle, 2001) for assembling a page at the CDN/edge. You
put placeholder tags in a template and the CDN fetches each fragment and substitutes it in
before serving the page — transclusion at the edge. Example:

```xml
<body>
  <esi:include src="https://cdn.acme.com/header" />
  <esi:include src="https://cdn.acme.com/catalog" />
</body>
```

Each `esi:include` is replaced at the edge by the fragment at that URL. Drawback: every
CDN implements ESI a bit differently, so multi-CDN or porting means refactors, which is
why it is not widely used.
::

::glossary-term{term="Module Federation" tag="Composing & routing · In practice"}
A tool for loading remote micro-frontends at runtime and sharing dependencies. Used by
Netflix (Lattice) and BMW.
::

::glossary-term{term="single-spa" tag="Composing & routing"}
A framework for client-side composition of micro-frontends.
::

::glossary-term{term="BFF — Backend for Frontend" tag="Defining"}
A single entry point through which a micro-frontend consumes APIs from a microservices
architecture.
::

::glossary-term{term="Event bus / event emitter" tag="Communication"}
A mechanism that lets decoupled micro-frontends communicate via events. A container or app
shell creates it and injects it into each slice. The book's recommended way to notify.
::

::glossary-term{term="Custom event" tag="Communication"}
A DOM event with a custom `detail` body, dispatched on a shared object like `window`. Risk:
it can be lost if a team stops its propagation before it reaches the target.
::

::glossary-term{term="Global state manager (anti-pattern)" tag="Communication"}
Sharing one global store across micro-frontends. Fine in a monolith; in a distributed
frontend it creates coupling and breaks independent deployment.
::

::glossary-term{term="Web storage" tag="Communication"}
Local storage, session storage, or cookies — used to share data (e.g. an auth token) across
slices on the same subdomain.
::

::glossary-term{term="Strangler fig pattern" tag="In practice"}
A gradual migration: replace a monolith one feature at a time while both run side by side
behind a router/shell, until the old system is fully "strangled" and removed. Named by
Martin Fowler after strangler fig trees. Used by Formula 1 to migrate to micro-frontends.
::

::glossary-term{term="OpenComponents" tag="In practice"}
OpenTable's open-source registry (like a Docker registry) that serves components as HTML
fragments, rendered server- or client-side.
::
