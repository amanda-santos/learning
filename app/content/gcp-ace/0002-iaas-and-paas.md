---
title: IaaS and PaaS
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 2"
order: 2
prev: /gcp-ace/0001-cloud-computing-overview
prevLabel: "Lesson 1: Cloud Computing Overview"
next: /gcp-ace/0003-the-google-cloud-network
nextLabel: "Lesson 3: The Google Cloud network"
quiz:
  - id: gcp-l2-q1
    q: Which Google Cloud product is the IaaS example?
    a: ["The App Engine", "The Compute Engine", "The Cloud Run", "The Workspace app"]
    correct: 1
  - id: gcp-l2-q2
    q: Which Google Cloud product is the PaaS example?
    a: ["The App Engine", "The Compute Engine", "The Cloud Run", "The Gmail inbox"]
    correct: 0
  - id: gcp-l2-q3
    q: In which model do you pay for resources allocated ahead of time?
    a: ["The IaaS model", "The PaaS model", "The SaaS model", "The serverless one"]
    correct: 0
  - id: gcp-l2-q4
    q: What does serverless free developers from doing?
    a: ["Writing the code", "Managing infrastructure", "Choosing a region", "Reading the docs"]
    correct: 1
  - id: gcp-l2-q5
    q: Gmail, Docs, and Drive are examples of which model?
    a: ["The IaaS model", "The PaaS model", "The SaaS model", "The serverless one"]
    correct: 2
  - id: gcp-l2-q6
    q: Cloud Run functions runs code triggered by what?
    a: ["A fixed schedule", "Incoming events", "Manual restarts", "Server reboots"]
    correct: 1
---

Your goal for this lesson: be able to **tell IaaS, PaaS, serverless, and SaaS apart** — by what you
manage, how you pay, and which Google Cloud product is the example. This is prime ACE exam material:
questions love to give you a scenario and ask which model fits.

::note{title="Where this fits your mission"}
Moving from frontend toward infra, "which service model?" is the first decision on any project. Pick
IaaS and you babysit servers; pick serverless and you just ship code. Knowing the trade-off is the
whole game.
::

## The two models virtualization introduced

When data centers became virtualized, two offering types appeared. The key difference is **how much
of the stack you manage**.

::cards
::card{n="I" title="IaaS — Infrastructure as a Service"}
Raw **compute, storage, and network**, organized as virtual resources much like a physical data
center. You build on top.
_Google example: **Compute Engine**._
::

::card{n="P" title="PaaS — Platform as a Service"}
Binds your **code to libraries** that reach the infrastructure for you, so you focus on **application
logic**.
_Google example: **App Engine**._
::
::

::note{variant="key" title="The billing tell (exam favourite)"}
IaaS: you pay for what you _allocate ahead of time_. PaaS: you pay for what you _actually use_. If a
question stresses "pay only for what you use," it's leaning PaaS or serverless, not IaaS.
::

## The trend: managed services

As cloud matured, momentum shifted toward **managed infrastructure and managed services**. Letting
the provider run the plumbing frees companies to focus on business goals, spend less on maintenance,
and ship **more quickly and reliably**.

## Serverless: just your code

Serverless is the next step: **no infrastructure management at all**. You concentrate on code, not
server configuration.

::cards
::card{n="1" title="Cloud Run"}
Deploy a **containerized** microservices app in a fully-managed environment.
::

::card{n="2" title="Cloud Run functions"}
Runs **event-driven** code as a **pay-as-you-go** service.
::
::

## And SaaS (just so you know)

Outside this course's scope, but worth placing: **SaaS** delivers the **entire application** over the
internet. Nothing installed locally — you just use it. Google Workspace apps like **Gmail, Docs, and
Drive** are SaaS.

::note{variant="future" title="The whole spectrum, in one line"}
IaaS (manage the most) → PaaS → Serverless → SaaS (manage the least). As you move right, you hand more
to the provider and move closer to "just the code" and then "just the app."
::

::source
**Primary source to read next**\
Google Cloud — "Types of cloud computing" / IaaS vs PaaS vs SaaS:
[cloud.google.com/learn/paas-vs-iaas-vs-saas](https://cloud.google.com/learn/paas-vs-iaas-vs-saas)
::

::ask
**Stuck or curious?** Ask your teacher (me, in this chat): "when would I pick Compute Engine over App
Engine?", "is Cloud Run IaaS or PaaS?" — and we'll work through it.
::
