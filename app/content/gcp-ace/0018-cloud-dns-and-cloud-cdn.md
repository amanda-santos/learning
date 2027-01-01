---
title: Cloud DNS and Cloud CDN
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Virtual Machines and Networks"
kicker: "GCP ACE · Virtual Machines and Networks · Lesson 6"
order: 18
prev: /gcp-ace/0017-cloud-load-balancing
prevLabel: "Lesson 17: Cloud Load Balancing"
next: /gcp-ace/0019-connecting-networks-to-google-vpc
nextLabel: "Lesson 19: Connecting networks to Google VPC"
quiz:
  - id: gcp-l18-q1
    q: What is the main job of Cloud DNS?
    a:
      [
        "Hostname to address lookup",
        "Caching static content",
        "Balancing web traffic",
        "Encrypting all RPCs",
      ]
    correct: 0
  - id: gcp-l18-q2
    q: Googles famous public DNS resolver is which address?
    a: ["The 8.8.8.8 one", "The 10.0.0.1 one", "The 1.0.0.0 one", "The 127.0.0.1 one"]
    correct: 0
  - id: gcp-l18-q3
    q: What does Cloud CDN use to speed delivery?
    a: ["Global edge caches", "A single big server", "Slower cold storage", "Manual file copies"]
    correct: 0
  - id: gcp-l18-q4
    q: Cloud CDN is enabled after setting up what?
    a: ["An Application LB", "A Cloud SQL DB", "A service account", "A custom VPC route"]
    correct: 0
  - id: gcp-l18-q5
    q: Which benefit is NOT listed for Cloud CDN?
    a:
      [
        "Stronger encryption keys",
        "Lower network latency",
        "Reduced origin load",
        "Potential cost savings",
      ]
    correct: 0
---

Your goal for this lesson: separate the two jobs — **Cloud DNS** helps users _find_ your app (hostname
→ address), and **Cloud CDN** helps them _reach it fast_ (cache content near users).

::note{title="Where this fits your mission"}
As a frontend engineer you already feel CDN benefits every day. Here you see the GCP side: DNS and CDN
as managed services you flip on, not infrastructure you babysit.
::

## Cloud DNS — be found

Google runs the famous public resolver `8.8.8.8`. For _your_ Google Cloud apps, **Cloud DNS** is the
**managed DNS service** that publishes your hostnames → addresses, served from **redundant locations
worldwide** with low latency and high availability. It's **programmable** via console, CLI, or API —
millions of zones and records.

## Cloud CDN — be fast

Google has a global system of **edge caches** that store content close to users. **Cloud CDN** uses
them to cut **latency**, reduce **load on your origins**, and **save money**.

::note{variant="key" title="The detail that gets tested"}
Cloud CDN turns on with a **single checkbox** once you have an **Application Load Balancer**. Already
using another CDN? It's likely in the **CDN Interconnect** partner program, so you can keep it.
::

::source
**Primary source to read next**\
Google Cloud — Cloud DNS & Cloud CDN:
[cloud.google.com/dns/docs](https://cloud.google.com/dns/docs)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a DNS zone vs a record?", "what does the CDN
actually cache?" — easy wins before the exam.
::
