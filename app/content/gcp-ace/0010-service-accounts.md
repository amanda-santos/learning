---
title: Service accounts
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Resources and Access in the Cloud"
kicker: "GCP ACE · Resources and Access in the Cloud · Lesson 3"
order: 10
prev: /gcp-ace/0009-identity-and-access-management
prevLabel: "Lesson 9: Identity and Access Management (IAM)"
next: /gcp-ace/0011-cloud-identity
nextLabel: "Lesson 11: Cloud Identity"
quiz:
  - id: gcp-l10-q1
    q: What is a service account mainly used for?
    a:
      [
        "Logging in humans",
        "Program-to-service access",
        "Storing credit cards",
        "Hosting a website",
      ]
    correct: 1
  - id: gcp-l10-q2
    q: Service accounts authenticate using what instead of passwords?
    a: ["Cryptographic keys", "Phone numbers", "Secret questions", "Session cookies"]
    correct: 0
  - id: gcp-l10-q3
    q: A service account is named using what format?
    a: ["An email address", "A phone number", "A random UUID", "A project name"]
    correct: 0
  - id: gcp-l10-q4
    q: Besides an identity, a service account is also a what?
    a: ["A billing account", "A cloud resource", "A network zone", "A folder type"]
    correct: 1
  - id: gcp-l10-q5
    q: Giving Bob viewer on a service account lets him do what?
    a: ["Edit who can act", "View the account list", "Delete the account", "Grant owner roles"]
    correct: 1
---

Your goal for this lesson: explain **when you use a service account** (a program, not a person, needs
access) and the one idea the exam tests hardest — a service account is **both an identity and a
resource**.

::note{title="Where this fits your mission"}
The moment your app needs to talk to another cloud service (a deploy script, a VM writing to storage),
you reach for a service account instead of hard-coding someone's credentials. This is everyday infra.
::

## The problem: a program needs access

A Compute Engine VM runs a program that regularly calls other cloud services. You don't want a person
granting access on every run. So you give the **VM itself** the permissions, via a **service account**
— no human in the loop.

::note{variant="key" title="Identity for machines, not people"}
Service accounts are **named with an email address**, but authenticate with **cryptographic keys**,
not passwords. Example: grant one Compute Engine's _Instance Admin_ role, and an app in that VM can
create, modify, and delete other VMs.
::

## Example: VM → Cloud Storage

An app in a VM must write to Cloud Storage, but nobody on the internet should reach that data — only
this VM. A service account **authenticates that specific VM** to Cloud Storage.

## The twist: identity _and_ resource

::note{variant="future" title="The sentence the exam rewards"}
A service account is an **identity** (it's a "who" that gets roles) _and_ a **resource** (so it can
have IAM policies attached _to_ it). That means you control who can manage the service account itself —
just like any other resource.
::

::cards
::card{n="A" title="Alice"}
Needs to manage which accounts can act as the service account → **editor** on the service account.
::

::card{n="B" title="Bob"}
Only needs to see the list → **viewer** on the service account.
::
::

::source
**Primary source to read next**\
Google Cloud — Service accounts overview:
[cloud.google.com/iam/docs/service-account-overview](https://cloud.google.com/iam/docs/service-account-overview)
::

::ask
**Stuck or curious?** Ask your teacher (me): "how do I attach a service account to a VM in the
console?", "what are those cryptographic keys, really?" — good hands-on next steps.
::
