---
title: Cloud Load Balancing
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 5"
order: 17
prev: /gcp-ace/0016-important-vpc-compatibilities
prevLabel: "Lesson 16: Important VPC compatibilities"
next: /gcp-ace/0018-cloud-dns-and-cloud-cdn
nextLabel: "Lesson 18: Cloud DNS and Cloud CDN"
quiz:
  - id: gcp-l17-q1
    q: An Application Load Balancer operates at which OSI layer?
    a: ["Layer 7 app layer", "Layer 4 transport", "Layer 3 network", "Layer 1 physical"]
    correct: 0
  - id: gcp-l17-q2
    q: Which load balancer handles HTTP and HTTPS traffic?
    a: ["Application LB type", "Passthrough network", "Proxy for raw UDP", "None of them do"]
    correct: 0
  - id: gcp-l17-q3
    q: A passthrough Network LB does what to the source IP?
    a: ["Preserves it intact", "Rewrites it always", "Deletes it fully", "Encrypts it first"]
    correct: 0
  - id: gcp-l17-q4
    q: A proxy Network LB handles connections how?
    a: ["Terminates then re-opens", "Forwards untouched", "Blocks all of them", "Ignores the ports"]
    correct: 0
  - id: gcp-l17-q5
    q: Before a big traffic spike, Cloud Load Balancing needs what?
    a: ["No pre-warming at all", "A support ticket", "A manual restart", "A bigger single VM"]
    correct: 0
  - id: gcp-l17-q6
    q: Which feature is specific to Application Load Balancers?
    a: ["SSL/TLS termination", "Preserving source IP", "Raw UDP forwarding", "Direct server return"]
    correct: 0
---

Your goal for this lesson: explain **what Cloud Load Balancing does** and pick the right type for a
scenario — the big fork is **Application LB (Layer 7, HTTP/HTTPS)** vs **Network LB (Layer 4,
TCP/UDP)**, and within Network LB, **proxy vs passthrough**.

::note{title="Where this fits your mission"}
Autoscaling adds VMs; a load balancer is what actually sends users to them. This is the piece that
makes "4 VMs now, 40 later" invisible to your customers — core infra you'll reach for constantly.
::

## What it does, and why it's easy

A load balancer **spreads user traffic across multiple instances**, cutting the risk of performance
problems. Cloud Load Balancing is **fully managed and software-defined** — it doesn't run in VMs you
manage, does **cross-region failover** automatically, and needs **no pre-warming** before a traffic
spike.

::note{variant="key" title="The first split: which OSI layer?"}
**Application LB = Layer 7** (HTTP/HTTPS, content-based routing, SSL/TLS termination). **Network LB =
Layer 4** (TCP, UDP, other IP protocols). Match the traffic type to the layer.
::

## Application Load Balancer — Layer 7

::lesson-image{src="/images/gcp-ace/lb-application-l7.png" alt="Application Load Balancer (HTTP/HTTPS, L7): External/Internal, each Global, Regional, Cross-region" caption="L7, HTTP/HTTPS. A reverse proxy routing by rules; external or internal."}
::

Best for web apps needing **content-based routing** and **SSL/TLS termination**. Always a reverse
proxy.

## Network Load Balancer — Layer 4

Handles TCP, UDP, and other IP protocols. Two flavours:

::cards
::card{n="P" title="Proxy"}
A **reverse proxy**: terminates the client connection and opens a new one to the backend. Advanced
traffic management; backends on-prem and multi-cloud.
::

::card{n="T" title="Passthrough"}
**Doesn't terminate**: forwards traffic directly and **preserves the source IP**. Good for direct
server return and more IP protocols.
::
::

::lesson-image{src="/images/gcp-ace/lb-network-passthrough-l4.png" alt="Network LB passthrough (L4): External/Internal, Regional" caption="Passthrough Network LB: forwards directly, source IP preserved."}
::

::lesson-image{src="/images/gcp-ace/lb-network-proxy-l4.png" alt="Network LB proxy (L4): External/Internal with Global, Regional, Cross-region" caption="Proxy Network LB: terminates and re-establishes connections."}
::

::note{variant="future" title="The one distinction they test"}
**Proxy terminates** the connection (source IP not preserved); **passthrough forwards** it untouched
(**source IP preserved**). If a question stresses "keep the original client IP," it's passthrough.
::

::source
**Primary source to read next**\
Google Cloud — Cloud Load Balancing overview:
[cloud.google.com/load-balancing/docs](https://cloud.google.com/load-balancing/docs)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a reverse proxy, concretely?", "when would I ever
need the source IP preserved?" — both clarify the proxy/passthrough split.
::
