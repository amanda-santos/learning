---
title: Cloud Computing Overview
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 1"
order: 1
next: /gcp-ace/0002-iaas-and-paas
nextLabel: "Lesson 2: IaaS and PaaS"
quiz:
  - id: gcp-l1-q1
    q: Which organization coined the term cloud computing?
    a: ["US NIST agency", "The Google company", "Amazon Web team", "The IEEE group"]
    correct: 0
  - id: gcp-l1-q2
    q: Which trait means scaling up or down quickly?
    a: ["The pooling trait", "The elastic trait", "The payment trait", "The internet trait"]
    correct: 1
  - id: gcp-l1-q3
    q: In the virtualized data center wave, who maintains the infrastructure?
    a: ["Only the provider", "The NIST agency", "The enterprise itself", "Nobody maintains it"]
    correct: 2
  - id: gcp-l1-q4
    q: Which wave does Google Cloud represent today?
    a:
      [
        "The colocation wave",
        "The virtualized wave",
        "The container-based wave",
        "The mainframe wave",
      ]
    correct: 2
  - id: gcp-l1-q5
    q: Pay-as-you-go means you are charged for what?
    a: ["A yearly flat fee", "Used or reserved only", "Every idle server", "The whole data pool"]
    correct: 1
---

Your goal for this lesson: be able to **define cloud computing by its five traits** and **place
Google Cloud in the three-wave history**. The ACE exam leans on this vocabulary constantly, so
getting it into long-term memory now pays off all the way through.

::note{title="Where this fits your mission"}
As a frontend engineer moving toward infra/DevOps, this is the shared language. When a backend or
platform teammate says "it's elastic" or "we're pay-as-you-go," you'll know exactly what trade-off
they mean.
::

## What is cloud computing?

The term **cloud computing** was coined by the US National Institute of Standards and Technology
(**NIST**) — though nothing about the idea is US-specific. It describes a way of using IT that has
**five equally important traits**. Miss one and it isn't really cloud.

::cards
::card{n="1" title="On-demand & self-service"}
You get compute, storage, and network through a web interface, with _no human intervention_
needed.
::

::card{n="2" title="Broad internet access"}
Reach those resources over the internet, from anywhere you have a connection.
::

::card{n="3" title="Resource pooling"}
The provider holds a huge shared pool, buys in bulk, and passes on the savings. You don't care
where the hardware physically sits.
::

::card{n="4" title="Elasticity"}
Resources flex: scale up quickly when you need more, scale back when you don't.
::

::card{n="5" title="Pay-as-you-go"}
Pay only for what you use or reserve. Stop using it, stop paying.
::
::

::note{variant="tip" title="Frontend analogy"}
Think of a CDN: you don't own the edge servers, you don't know which city served a file, you pay for
what's delivered, and it absorbs traffic spikes automatically. That's traits 2–5 in miniature.
::

## Why cloud took off: the three waves

::lesson-image{src="/images/gcp-ace/cloud-computing-three-waves.png" alt="Timeline of three waves: Colocation, Virtualized data center, Container-based architecture" caption="The three waves of cloud, from renting space to fully automated services."}
::

::cards
::card{n="1" title="Colocation"}
Rent physical space instead of buying data-center real estate. Pure financial efficiency.
::

::card{n="2" title="Virtualized data center"}
Same building blocks — servers, CPUs, disks, load balancers — but now _virtual_. You still
maintain and configure the infrastructure yourself.
::

::card{n="3" title="Container-based architecture"}
Fully automated and elastic: automated services + scalable data. Services provision and configure
the infrastructure for you. **This is Google Cloud.**
::
::

::note{variant="future" title="The punchline"}
Google's bet: every company will compete through technology → mostly software → built on
high-quality data. So _every company becomes a data company_. That framing is why the cloud story is
told as a march toward automation.
::

::source
**Primary source to read next**\
Google Cloud — "What is cloud computing?":
[cloud.google.com/learn/what-is-cloud-computing](https://cloud.google.com/learn/what-is-cloud-computing)
::

::ask
**Stuck or curious?** Ask your teacher (that's me, in this chat) any follow-up — "why don't I care
where the servers are?", "what's a container, really?" — and we'll dig in.
::
