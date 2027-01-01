---
title: "Security: the layered infrastructure"
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 5"
order: 5
prev: /gcp-ace/0004-environmental-impact
prevLabel: "Lesson 4: Environmental impact"
next: /gcp-ace/0006-open-source-ecosystems
nextLabel: "Lesson 6: Open source ecosystems"
quiz:
  - id: gcp-l5-q1
    q: Which layer owns encryption at rest?
    a: ["The identity layer", "The storage layer", "The hardware layer", "The network layer"]
    correct: 1
  - id: gcp-l5-q2
    q: What does the Google Front End terminate for internet services?
    a: ["The TLS connections", "The RPC traffic", "The boot stack", "The admin access"]
    correct: 0
  - id: gcp-l5-q3
    q: Automatic encryption between data centers protects which traffic?
    a: ["The RPC traffic", "The at-rest data", "The login page", "The server boot"]
    correct: 0
  - id: gcp-l5-q4
    q: The secure boot stack verifies the machine boots using what?
    a:
      [
        "Centrally managed keys",
        "Cryptographic signatures",
        "Perfect forward secrecy",
        "Two-party reviews",
      ]
    correct: 1
  - id: gcp-l5-q5
    q: Which practice helps catch bad code before it ships?
    a: ["Two-party code review", "Hardware boot checks", "Sea-water cooling", "Risk-based login"]
    correct: 0
  - id: gcp-l5-q6
    q: U2F security keys are required for which group at Google?
    a: ["All end users", "Google employees", "Only admins", "Only vendors"]
    correct: 1
---

Your goal for this lesson: name the **six progressive layers** of Google's security model and the key
feature(s) of each. The ACE exam rewards recognizing which layer a given protection lives in — "where
does encryption-at-rest belong?", "what does the GFE do?".

::note{title="Where this fits your mission"}
As you move into infra, "is it secure?" is never one answer — it's defense in depth. This model is a
clean mental checklist you'll reuse far beyond the exam.
::

::note{variant="key" title="The spine: six layers, bottom to top"}
Hardware infrastructure → Service deployment → User identity → Storage services → Internet
communication → Operational security. Physical at the bottom, people and process at the top.
::

## 1. Hardware infrastructure

Three features securing the physical base:

::cards
::card{n="a" title="Hardware design & provenance"}
Server boards and networking gear are **custom-designed by Google**, including a custom **hardware
security chip** on servers and peripherals.
::

::card{n="b" title="Secure boot stack"}
Machines verify they boot the **correct software** via **cryptographic signatures** over BIOS,
bootloader, kernel, and base OS image.
::

::card{n="c" title="Premises security"}
Google builds its own data centers with **multiple physical layers**; access limited to very few
staff. Third-party sites get **Google-controlled** measures on top.
::
::

## 2. Service deployment

Key feature: **encryption of inter-service communication**. Google services talk to each other over
**RPC** (remote procedure calls). The infrastructure **automatically encrypts all RPC traffic between
data centers**, and hardware crypto accelerators are extending that to RPC traffic _inside_ data
centers too.

## 3. User identity

The central identity service (the **Google login page**) does more than username + password: it
**challenges based on risk** (new device? unusual location?) and supports **secondary factors**,
including **U2F** security keys.

## 4. Storage services

Key feature: **encryption at rest**. Apps reach physical/file storage _indirectly_ through storage
services, and encryption with **centrally managed keys** is applied there. Hard drives and SSDs also
have **hardware encryption**.

## 5. Internet communication

::cards
::card{n="a" title="Google Front End (GFE)"}
Internet-facing services register with the GFE, which terminates **TLS** using a public-private key
pair and an **X.509 certificate** from a CA, with perfect forward secrecy.
::

::card{n="b" title="DoS protection"}
Sheer scale lets Google **absorb many DoS attacks**, plus **multi-tier, multi-layer** protections
behind the GFE.
::
::

## 6. Operational security

Four features covering people and process:

::cards
::card{n="a" title="Intrusion detection"}
Rules + machine intelligence flag incidents; **Red Team** exercises test response.
::

::card{n="b" title="Reducing insider risk"}
**Limits and monitors** employees with admin access.
::

::card{n="c" title="Employee U2F use"}
Staff accounts require **U2F security keys** against phishing.
::

::card{n="d" title="Software dev practices"}
Central source control, **two-party code review**, safe libraries, and a **Vulnerability Rewards
Program**.
::
::

::note{variant="future" title="Pattern to notice"}
Encryption shows up twice but for different things: _in transit_ (service deployment, RPC) and _at
rest_ (storage services). U2F also shows up twice: for _end users_ (identity) and _employees_
(operational security).
::

::source
**Primary source to read next**\
Google — Infrastructure security design overview:
[cloud.google.com/security/security-design](https://cloud.google.com/security/security-design)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's an RPC?", "what's perfect forward secrecy?", "how
is at-rest encryption different from in-transit?" — we'll dig in.
::
