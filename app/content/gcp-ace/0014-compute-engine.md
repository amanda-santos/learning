---
title: Compute Engine
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 2"
order: 14
prev: /gcp-ace/0013-virtual-private-cloud-networking
prevLabel: "Lesson 13: Virtual Private Cloud networking"
next: /gcp-ace/0015-scaling-virtual-machines
nextLabel: "Lesson 15: Scaling virtual machines"
quiz:
  - id: gcp-l14-q1
    q: Compute Engine is Google Clouds offering of which model?
    a: ["The IaaS model", "The PaaS model", "The SaaS model", "The serverless one"]
    correct: 0
  - id: gcp-l14-q2
    q: Compute Engine bills VMs how?
    a: ["Per second, min a minute", "Per hour, min a day", "Per month flat fee", "Per request made"]
    correct: 0
  - id: gcp-l14-q3
    q: Which discount needs a 1 or 3 year commitment?
    a:
      [
        "The committed-use one",
        "The sustained-use one",
        "The Spot VM pricing",
        "The marketplace fee",
      ]
    correct: 0
  - id: gcp-l14-q4
    q: Spot VMs can save up to how much?
    a: ["About ninety percent", "About ten percent", "About fifty percent", "About five percent"]
    correct: 0
  - id: gcp-l14-q5
    q: Whats the main trade-off of a Spot VM?
    a:
      [
        "Can be terminated anytime",
        "Costs more than normal",
        "Has a fixed runtime",
        "Needs a yearly commit",
      ]
    correct: 0
  - id: gcp-l14-q6
    q: Custom machine types let you choose what?
    a: ["vCPUs and memory", "The billing currency", "The data center city", "The OS vendor only"]
    correct: 0
---

Your goal for this lesson: describe **what Compute Engine is** (Google Cloud's IaaS VMs) and,
crucially, pick the right **pricing option** for a workload. The sustained vs committed vs Spot
trade-off is one of the most tested things in the whole exam.

::note{title="Where this fits your mission"}
Compute Engine is the "rent a server" building block. Knowing its pricing levers is how you keep your
lab credits alive — and how you'd justify costs on a real team.
::

## What it is

Create and run **VMs on Google infrastructure** — no upfront investment, thousands of vCPUs,
consistent performance. Each VM is a **full operating system**, configured like a physical server:
CPU, memory, storage type/amount, and OS.

::cards
::card{n="1" title="Create via"}
Cloud **console**, **gcloud CLI**, or the **Compute Engine API**.
::

::card{n="2" title="OS options"}
Google-provided **Linux/Windows Server**, customized images, or **your own**.
::

::card{n="3" title="Cloud Marketplace"}
Pre-built Google/third-party solutions; **cost estimates shown before launch**.
::
::

## Pricing: the decision that matters

Billing is **per-second with a one-minute minimum**. Then there are three discount paths:

| Option            | Savings       | Best for                    | Trade-off                 |
| ----------------- | ------------- | --------------------------- | ------------------------- |
| **Sustained-use** | Automatic     | VMs running >25% of a month | None — it just happens    |
| **Committed-use** | Up to **57%** | Stable, predictable load    | Commit 1 or 3 years       |
| **Spot VMs**      | Up to **90%** | Interruptible batch jobs    | Can be terminated anytime |

::note{variant="key" title="Spot VMs, precisely"}
Up to **90% off**, **no maximum runtime** (unlike the old _Preemptible_ model), but Google can
**reclaim them anytime**. Only use them for work that can **stop and restart** without losing progress.
::

## Storage & machine types

High throughput between compute and persistent disks is the **default, free**. And with **custom
machine types** you pick exactly the vCPUs and memory you need — pay for what you use.

::source
**Primary source to read next**\
Google Cloud — Compute Engine & pricing:
[cloud.google.com/compute/docs](https://cloud.google.com/compute/docs)
::

::ask
**Stuck or curious?** Ask your teacher (me): "which pricing fits my lab experiments?", "what counts as
a machine family?" — good to settle before you spin up VMs.
::
