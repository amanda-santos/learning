---
title: Connecting networks to Google VPC
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 7"
order: 19
prev: /gcp-ace/0018-cloud-dns-and-cloud-cdn
prevLabel: "Lesson 18: Cloud DNS and Cloud CDN"
quiz:
  - id: gcp-l19-q1
    q: Which option is a tunnel over the public internet?
    a: ["The Cloud VPN one", "Dedicated Interconnect", "Direct Peering only", "Cross-Cloud link"]
    correct: 0
  - id: gcp-l19-q2
    q: Cloud Router exchanges routes using which protocol?
    a: ["The BGP protocol", "The HTTP protocol", "The SMTP protocol", "The DNS protocol"]
    correct: 0
  - id: gcp-l19-q3
    q: Which connectivity option has NO Google SLA?
    a:
      ["Peering options here", "Dedicated Interconnect", "Partner Interconnect", "Cross-Cloud link"]
    correct: 0
  - id: gcp-l19-q4
    q: Dedicated Interconnect can offer an SLA up to what?
    a: ["Up to 99.99 percent", "Up to 50.00 percent", "Exactly 100 percent", "No SLA at all"]
    correct: 0
  - id: gcp-l19-q5
    q: Cross-Cloud Interconnect connects GCP to what?
    a: ["Another cloud provider", "Only on-prem sites", "A single VM only", "The public DNS"]
    correct: 0
  - id: gcp-l19-q6
    q: Cross-Cloud Interconnect comes in which two sizes?
    a: ["10 or 100 Gbps", "1 or 5 Gbps", "50 or 500 Mbps", "2 or 20 Gbps"]
    correct: 0
  - id: gcp-l19-q7
    q: Which best describes a Virtual Private Cloud (VPC)?
    a:
      [
        "Private cloud inside public",
        "A PoP routing service",
        "A traffic balancing tool",
        "A direct Google circuit",
      ]
    correct: 0
  - id: gcp-l19-q8
    q: Main reason customers choose Spot VMs?
    a:
      [
        "To reduce the cost",
        "To improve performance",
        "To use custom types",
        "To upgrade the OS tier",
      ]
    correct: 0
  - id: gcp-l19-q9
    q: What scope do VPC subnets have?
    a: ["Regional in scope", "Global in scope", "Zonal in scope", "Multi-regional scope"]
    correct: 0
  - id: gcp-l19-q10
    q: Global Cloud Load Balancing balances HTTP across what?
    a: ["Multiple CE regions", "One region only", "One data center", "Google services only"]
    correct: 0
  - id: gcp-l19-q11
    q: Which interconnect option has an SLA available?
    a:
      [
        "Dedicated Interconnect",
        "Direct Peering only",
        "Carrier Peering only",
        "Standard Network Tier",
      ]
    correct: 0
---

Your goal for this lesson: match a scenario to the right way to connect an external network to a Google
VPC. The exam leans on two things here — **which option has an SLA**, and **the decision tree** based
on private addressing, bandwidth, and equipment.

::note{title="Where this fits your mission"}
Real companies rarely live purely in one cloud. Knowing how on-prem and other clouds plug into GCP is
exactly the hybrid/multicloud literacy that moves you toward infra work.
::

## The options, grouped

::cards
::card{n="1" title="Cloud VPN (+ Cloud Router)"}
A **tunnel over the internet**. Cloud Router makes it dynamic via **BGP**, so new subnets propagate
automatically.
::

::card{n="2" title="Peering (Direct / Carrier)"}
Exchange traffic at a Google **PoP**. Direct = your own router there; Carrier = via a provider. **No
SLA.**
::

::card{n="3" title="Interconnect (Dedicated / Partner)"}
**Private** connections. Dedicated = direct circuit; Partner = via a provider. **SLA up to 99.99%.**
::

::card{n="4" title="Cross-Cloud Interconnect"}
Dedicated link between GCP and **another cloud** (10 or 100 Gbps). For multicloud.
::
::

::note{variant="key" title="The SLA fact they test"}
**Peering has no SLA.** **Interconnect (Dedicated and Partner) can have up to a 99.99% SLA** when
topologies meet Google's specs. If a question asks "which has an SLA?", pick an Interconnect.
::

## The decision tree

::lesson-image{src="/images/gcp-ace/network-connectivity-decision-tree.png" alt="Decision tree: private-to-private? bandwidth ok? manage equipment in a Google PoP?" caption="Three questions: private addressing needed? bandwidth adequate? willing to manage PoP equipment?"}
::

::note{variant="future" title="How to read it"}
Private-to-private + good internet → **Cloud VPN**. No private access + good internet → **public IPs**.
No private access + weak link → **peering** (Direct if you have PoP kit, else Carrier). Need private +
high performance → **Partner** (via provider) or **Dedicated** (your own PoP kit) Interconnect.
::

## Section review quiz

The five official end-of-section questions, kept here as a spaced-review resource.

::source
**Primary source to read next**\
Google Cloud — Network connectivity products:
[cloud.google.com/network-connectivity/docs](https://cloud.google.com/network-connectivity/docs)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a PoP?", "why would peering ever beat an
Interconnect?" — both sharpen the decision tree.
::
