---
title: Important VPC compatibilities
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 4"
order: 16
prev: /gcp-ace/0015-scaling-virtual-machines
prevLabel: "Lesson 15: Scaling virtual machines"
next: /gcp-ace/0017-cloud-load-balancing
nextLabel: "Lesson 17: Cloud Load Balancing"
quiz:
  - id: gcp-l16-q1
    q: VPC routing tables are provided how?
    a: ["Built in, no router", "As a paid add-on", "Via a manual router", "Only with peering"]
    correct: 0
  - id: gcp-l16-q2
    q: The VPC firewall can be scoped using what?
    a: ["Network tags on VMs", "Random port numbers", "Billing account ids", "The project name"]
    correct: 0
  - id: gcp-l16-q3
    q: The WEB-tag rule allows traffic on which ports?
    a: ["Ports 80 and 443", "Ports 21 and 22", "Ports 25 and 110", "Ports 53 and 67"]
    correct: 0
  - id: gcp-l16-q4
    q: VPC Peering connects how many VPCs in a relationship?
    a: ["Two VPCs together", "Ten VPCs at once", "One VPC to itself", "Every VPC globally"]
    correct: 0
  - id: gcp-l16-q5
    q: Which option uses IAM for centralized cross-project control?
    a: ["Shared VPC setup", "VPC Peering only", "A static route", "A network tag"]
    correct: 0
  - id: gcp-l16-q6
    q: VPC routing can forward traffic without needing what?
    a: ["An external IP address", "Any subnet at all", "A single zone", "A firewall rule"]
    correct: 0
---

Your goal for this lesson: explain three VPC features — **built-in routing**, the **global distributed
firewall with network tags**, and connecting VPCs across projects via **VPC Peering** vs **Shared
VPC**.

::note{title="Where this fits your mission"}
These are the "how do my resources actually talk, safely?" features. Network tags for firewalls, in
particular, are a clean pattern you'll use the moment you run more than one VM.
::

## Routing: built in, no router to manage

Like physical networks, VPCs have **routing tables** — but they're **built-in**. They forward traffic
between instances **within a network, across subnetworks, or between zones**, with **no external IP
needed**.

## Firewall: global, tag-driven

VPCs give you a **global distributed firewall** (nothing to provision) controlling both **ingress and
egress**. The clever part: rules target **network tags**, not IPs.

::lesson-image{src="/images/gcp-ace/vpc-firewall-web-tag.png" alt="Traffic on ports 80 and 443 allowed by a firewall rule into all VMs tagged WEB" caption="Tag servers WEB, allow ports 80/443 to anything tagged WEB — regardless of IP."}
::

::note{variant="key" title="Why tags beat IPs"}
A rule that says "ports 80/443 → anything tagged `WEB`" keeps working as VMs come and go and change
IPs. You manage intent, not addresses.
::

## Connecting VPCs across projects

VPCs belong to projects. Two ways to let VPCs in different projects communicate:

::cards
::card{n="P" title="VPC Peering"}
A relationship between **two VPCs** to exchange traffic. Access control stays **decentralized**.
::

::card{n="S" title="Shared VPC"}
Use **IAM** to control who/what in one project can use a VPC in another. **Centralized** control.
::
::

::note{title="Transcript note"}
Your source transcript cut off at "…you can configu…". The feature introduced there is **Shared VPC**
(standard course content) — confirm when you revisit the lesson.
::

::source
**Primary source to read next**\
Google Cloud — VPC firewall rules & peering:
[cloud.google.com/vpc/docs/firewalls](https://cloud.google.com/vpc/docs/firewalls)
::

::ask
**Stuck or curious?** Ask your teacher (me): "when do I pick Peering vs Shared VPC?", "what's ingress
vs egress?" — both come up on the exam.
::
