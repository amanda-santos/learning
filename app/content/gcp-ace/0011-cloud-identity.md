---
title: Cloud Identity
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Resources and Access in the Cloud"
kicker: "GCP ACE · Resources and Access in the Cloud · Lesson 4"
order: 11
prev: /gcp-ace/0010-service-accounts
prevLabel: "Lesson 10: Service accounts"
next: /gcp-ace/0012-interacting-with-google-cloud
nextLabel: "Lesson 12: Interacting with Google Cloud"
quiz:
  - id: gcp-l11-q1
    q: What problem does the Gmail-plus-Groups approach have?
    a:
      [
        "No central management",
        "Too much automation",
        "No internet access",
        "Excessive logging only",
      ]
    correct: 0
  - id: gcp-l11-q2
    q: Cloud Identity manages users and groups from which console?
    a: ["The Google Admin", "The APIs Explorer", "The Cloud Shell", "The mobile app"]
    correct: 0
  - id: gcp-l11-q3
    q: Cloud Identity can reuse logins from which systems?
    a: ["Active Directory, LDAP", "Only Gmail accounts", "Only service keys", "Only billing IDs"]
    correct: 0
  - id: gcp-l11-q4
    q: What does the premium edition add over free?
    a: ["Mobile device mgmt", "Free cloud credits", "Extra VPC networks", "Faster networking"]
    correct: 0
  - id: gcp-l11-q5
    q: Why is central identity useful when someone leaves?
    a: ["Revoke access at once", "Give them a bonus", "Keep their old data", "Speed up their VM"]
    correct: 0
---

Your goal for this lesson: explain **why Gmail + Google Groups doesn't scale** for a real
organization, and what **Cloud Identity** adds — central management from the Google Admin Console, tied
to your existing directory.

::note{title="Where this fits your mission"}
The "someone left the company — kill their access now" problem is pure ops. Cloud Identity is the
answer, and knowing it signals you think about access at an organizational level, not just per-user.
::

## The fragile starting point

New customers often sign in with a personal **Gmail account** and collaborate via **Google Groups**.
It's easy — but those identities aren't **centrally managed**.

::note{variant="key" title="The failure case to remember"}
When someone **leaves the organization**, there's **no easy way to immediately revoke** their access
to the team's cloud resources. That's the gap Cloud Identity closes.
::

## What Cloud Identity adds

::cards
::card{n="1" title="Central management"}
Define policies and manage users/groups from the **Google Admin Console**.
::

::card{n="2" title="Reuse your directory"}
Log in with the **same usernames/passwords** from existing **Active Directory** or **LDAP**.
::

::card{n="3" title="Clean offboarding"}
When someone leaves, **disable the account** and **remove them from groups** in one place.
::
::

## Editions

**Free** edition for core identity management; **premium** edition adds **mobile device management**.
Already a **Google Workspace** customer? You already have this in the Admin Console.

::source
**Primary source to read next**\
Google Cloud — Cloud Identity overview:
[cloud.google.com/identity/docs/overview](https://cloud.google.com/identity/docs/overview)
::

::ask
**Stuck or curious?** Ask your teacher (me): "how is Cloud Identity different from IAM?", "what's the
link between Cloud Identity and the org node?" — both are great exam-prep threads.
::
