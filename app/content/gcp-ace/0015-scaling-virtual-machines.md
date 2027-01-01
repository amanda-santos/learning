---
title: Scaling virtual machines
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 3"
order: 15
prev: /gcp-ace/0014-compute-engine
prevLabel: "Lesson 14: Compute Engine"
next: /gcp-ace/0016-important-vpc-compatibilities
nextLabel: "Lesson 16: Important VPC compatibilities"
quiz:
  - id: gcp-l15-q1
    q: Autoscaling adds or removes VMs based on what?
    a: ["Load metrics measured", "Random time slots", "Manual approvals only", "The billing cycle"]
    correct: 0
  - id: gcp-l15-q2
    q: What must pair with autoscaling to work well?
    a: ["Load balancing traffic", "A bigger single VM", "A yearly commitment", "A custom firewall"]
    correct: 0
  - id: gcp-l15-q3
    q: Most Google Cloud customers start by doing what?
    a: ["Scaling out wider", "Scaling up bigger", "Buying commitments", "Deleting all VMs"]
    correct: 0
  - id: gcp-l15-q4
    q: Very large VMs are great for which workload?
    a: ["In-memory databases", "Static web pages", "Simple cron jobs", "Empty test boxes"]
    correct: 0
  - id: gcp-l15-q5
    q: The max CPUs per VM depends on the machine family and what?
    a: ["Zone-dependent quota", "The project name", "The billing card", "The OS version"]
    correct: 0
---

Your goal for this lesson: tell **scale out from scale up**, and explain the two parts that make
scaling out work — **Autoscaling** plus **load balancing**.

::note{title="Where this fits your mission"}
"Add more servers" vs "get a bigger server" is a design choice you'll make constantly. Google's default
advice — scale out — is a good instinct to carry into any architecture discussion.
::

## Two ways to scale

::cards
::card{n="↔" title="Scale out (horizontal)"}
Add or remove VMs. **Autoscaling** does this automatically on **load metrics**. Most customers start
here.
::

::card{n="↑" title="Scale up (vertical)"}
Configure **very large VMs** — good for **in-memory databases** and **CPU-intensive analytics**.
::
::

::note{variant="key" title="Autoscaling needs a partner"}
Adding VMs only helps if traffic is spread across them. So Autoscaling pairs with **load balancing** —
the VPC supports several kinds (next lessons). Autoscaling + load balancing = elastic capacity.
::

## Limits on scaling up

The **max CPUs per VM** depends on the VM's **machine family** and your **quota** — which is
**zone-dependent**. So "just make it bigger" has a ceiling that varies by zone.

::source
**Primary source to read next**\
Google Cloud — Machine types & autoscaling:
[cloud.google.com/compute/docs/machine-types](https://cloud.google.com/compute/docs/machine-types)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a managed instance group?", "how does autoscaling
decide when to add a VM?" — natural follow-ups here.
::
