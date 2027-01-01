---
title: Virtual Private Cloud networking
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 1"
order: 13
prev: /gcp-ace/0012-interacting-with-google-cloud
prevLabel: "Lesson 12: Interacting with Google Cloud"
next: /gcp-ace/0014-compute-engine
nextLabel: "Lesson 14: Compute Engine"
quiz:
  - id: gcp-l13-q1
    q: A VPC is best described as a what?
    a:
      [
        "Private cloud in public",
        "Public site in private",
        "Local area network card",
        "Billing isolation layer",
      ]
    correct: 0
  - id: gcp-l13-q2
    q: In Google Cloud, a VPC network has which scope?
    a: ["Global in scope", "Single zone only", "Single region only", "One project folder"]
    correct: 0
  - id: gcp-l13-q3
    q: A subnet has which scope?
    a: ["Regional in scope", "Global in scope", "Single zone only", "Whole organization"]
    correct: 0
  - id: gcp-l13-q4
    q: Two VMs in different zones can share what?
    a:
      [
        "The same subnet here",
        "The same single zone",
        "One IP address only",
        "One firewall rule id",
      ]
    correct: 0
  - id: gcp-l13-q5
    q: Expanding a subnets IP range does what to existing VMs?
    a: ["Leaves them unaffected", "Deletes all of them", "Moves them regions", "Resets their IPs"]
    correct: 0
  - id: gcp-l13-q6
    q: Which is NOT listed as a VPC network capability?
    a:
      [
        "Encrypting user passwords",
        "Segmenting the network",
        "Firewall rules on access",
        "Static routes for traffic",
      ]
    correct: 0
---

Your goal for this lesson: explain **what a VPC is** and lock in the fact the exam probes constantly —
**Google VPC networks are global, subnets are regional**. Mix those scopes up and a whole class of
networking questions goes wrong.

::note{title="Where this fits your mission"}
Networking is where a lot of frontend engineers feel least sure. Start here: the VPC is the private
network your resources live on, and getting its scope right is the foundation for firewalls, routes,
and everything in this section.
::

## What is a VPC?

A **Virtual Private Cloud (VPC)** is a **secure, private cloud** hosted _inside_ a public cloud like
Google Cloud. You run code, store data, host sites — all the private-cloud things — but the provider
hosts it remotely.

::note{variant="key" title="The value in one line"}
VPCs combine the **scalability and convenience of public cloud** with the **data isolation of private
cloud**.
::

## What VPC networks do

VPC networks connect your resources to each other and to the internet. That means:

- **Segmenting** the network into subnets.
- **Firewall rules** to restrict access to instances.
- **Static routes** to forward traffic to specific destinations.

## The scope rule: global network, regional subnets

::note{variant="future" title="The fact that trips people up"}
A Google **VPC network is global**. Its **subnets are regional** — one subnet lives in one region but
**spans all the zones** in it. So two VMs in different zones can sit on the _same_ subnet.
::

::lesson-image{src="/images/gcp-ace/vpc-subnets-regions.png" alt="vpc1 with subnet 1 in asia-east1 (10.0.0.0/24) and subnet 2 in us-east1 (10.0.1.0/24), VMs across zones" caption="vpc1: one global network, a subnet per region, VMs spread across zones."}
::

::cards
::card{n="G" title="VPC network"}
**Global.** One network can hold subnets in any region worldwide.
::

::card{n="R" title="Subnet"}
**Regional.** Lives in one region, spans its zones. Grow it by expanding its IP range — no impact on
existing VMs.
::
::

::note{variant="tip" title="Why this matters"}
Because a subnet spans zones, you can build zone-resilient solutions while keeping a simple, flat
network layout — resources stay "neighbors" even in different zones.
::

::source
**Primary source to read next**\
Google Cloud — VPC overview:
[cloud.google.com/vpc/docs/vpc](https://cloud.google.com/vpc/docs/vpc)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a CIDR range like 10.0.0.0/24?", "how is a global
VPC different from AWS VPCs?" — both worth nailing before the exam.
::
