---
title: Open source ecosystems
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 6"
order: 6
prev: /gcp-ace/0005-security
prevLabel: "Lesson 5: Security: the layered infrastructure"
next: /gcp-ace/0007-pricing-and-billing
nextLabel: "Lesson 7: Pricing and billing"
quiz:
  - id: gcp-l6-q1
    q: What fear does this lesson address about the cloud?
    a: ["The vendor lock-in", "The slow network", "The high latency", "The weak security"]
    correct: 0
  - id: gcp-l6-q2
    q: Which open source library is Googles flagship example?
    a: ["The TensorFlow lib", "The Kubernetes tool", "The Observability app", "The Spanner engine"]
    correct: 0
  - id: gcp-l6-q3
    q: Kubernetes and GKE let you run microservices across what?
    a:
      [
        "Different cloud providers",
        "Only Google regions",
        "A single big server",
        "One fixed data center",
      ]
    correct: 0
  - id: gcp-l6-q4
    q: What lets you monitor workloads across multiple clouds?
    a:
      [
        "Cloud Observability here",
        "The Google login page",
        "The secure boot stack",
        "The Google Front End",
      ]
    correct: 0
  - id: gcp-l6-q5
    q: How does open source help with lock-in worries?
    a:
      [
        "It gives other options",
        "It lowers all prices",
        "It speeds the network",
        "It encrypts at rest",
      ]
    correct: 0
---

Your goal for this lesson: explain **how Google Cloud answers the vendor lock-in fear** — through open
source and interoperability — and name the examples. Exam questions here are usually "which Google
approach avoids lock-in?" style.

::note{title="Where this fits your mission"}
Lock-in is a real architecture risk you'll weigh when choosing a cloud. Knowing where the portable
escape hatches are (containers, open standards) is a senior-level instinct worth building early.
::

## The fear: vendor lock-in

Some organizations hesitate to move to the cloud because they worry they'll be **locked into one
vendor**. Google's stance: if it ever stops being the best provider for you, you should be able to
**run your applications elsewhere**.

## The strategy: open source

Google publishes **key technology under open source licenses**, building ecosystems that give
customers **options other than Google**. The flagship example is **TensorFlow** — an open source
machine-learning library created inside Google that now anchors a large ecosystem.

## Interoperability across the stack

::cards
::card{n="1" title="Kubernetes & GKE"}
Let you **mix and match microservices** across **different clouds**, not just Google.
::

::card{n="2" title="Google Cloud Observability"}
Lets you **monitor workloads across multiple cloud providers**.
::
::

::note{variant="future" title="The through-line"}
Open source (TensorFlow) + portable runtime (Kubernetes/GKE) + cross-cloud monitoring (Observability)
all point the same way: keep the customer's exit door open, so they stay by choice, not by force.
::

::source
**Primary source to read next**\
Google Cloud — Open source / multicloud with Kubernetes:
[cloud.google.com/learn/what-is-kubernetes](https://cloud.google.com/learn/what-is-kubernetes)
::

::ask
**Stuck or curious?** Ask your teacher (me): "how do containers actually make an app portable?", "what
is GKE vs Kubernetes?" — we'll work through it.
::
