---
title: Identity and Access Management (IAM)
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Resources and Access in the Cloud"
kicker: "GCP ACE · Resources and Access in the Cloud · Lesson 2"
order: 9
prev: /gcp-ace/0008-resource-hierarchy
prevLabel: "Lesson 8: Google Cloud resource hierarchy"
next: /gcp-ace/0010-service-accounts
nextLabel: "Lesson 10: Service accounts"
quiz:
  - id: gcp-l9-q1
    q: In IAM, the who part of a policy is called what?
    a: ["The principal here", "The permission set", "The custom role", "The deny policy"]
    correct: 0
  - id: gcp-l9-q2
    q: An IAM role is best described as a what?
    a:
      [
        "Single permission",
        "Group of principals",
        "Collection of permissions",
        "Billing account type",
      ]
    correct: 2
  - id: gcp-l9-q3
    q: Which is checked first when IAM evaluates access?
    a: ["The allow policies", "The deny policies", "The basic roles", "The custom roles"]
    correct: 1
  - id: gcp-l9-q4
    q: Which basic role can set up billing and manage permissions?
    a: ["The viewer role", "The editor role", "The owner role", "The billing admin"]
    correct: 2
  - id: gcp-l9-q5
    q: Custom roles can be applied at which levels?
    a: ["Project or org only", "Folder level only", "Resource level only", "Any level at all"]
    correct: 0
  - id: gcp-l9-q6
    q: A least-privilege model gives each person what?
    a:
      ["All owner rights", "Minimal needed privilege", "Only billing access", "Full folder control"]
    correct: 1
---

Your goal for this lesson: read any IAM grant as **"principal + role, on a resource"**, and pick the
right **role type** (basic / predefined / custom) for a scenario. IAM is one of the most heavily tested
areas on the ACE exam, and the role-type trade-off is the question it loves most.

::note{title="Where this fits your mission"}
This is the lesson that turns "who can touch what" from a mystery into a decision you make. It builds
directly on the hierarchy from the last lesson — grants flow down the same tree.
::

## An IAM policy = who + can-do-what

::cards
::card{n="W" title="Who — the principal"}
A **Google account**, **Google group**, **service account**, or **Cloud Identity domain**. Each has an
identifier, usually an **email address**.
::

::card{n="D" title="Can do what — the role"}
A **collection of permissions**. Grant the role, grant all its permissions at once (e.g.
create/delete/start/stop/change VMs).
::
::

::note{variant="key" title="The sentence to internalize"}
"This **principal** has this **role** on this **resource**." Role = a bundle of permissions, not a
single permission.
::

## Grants inherit downward

Give a principal a role on an element of the hierarchy, and it applies to **that element and
everything below it**. Grant at the org node → everywhere. Grant at a project → just that project and
its resources.

## Deny rules win

::note{title="Deny is checked first"}
A **deny rule** blocks specific permissions for specific principals _no matter what roles they hold_.
IAM checks **deny before allow**, and deny policies inherit down the hierarchy just like allow
policies.
::

## Three kinds of roles

| Type           | Granularity                        | Applies at                           | Maintained by |
| -------------- | ---------------------------------- | ------------------------------------ | ------------- |
| **Basic**      | Broad — all resources in a project | Project                              | Google        |
| **Predefined** | Tailored per service               | Project, folder, or org              | Google        |
| **Custom**     | Exactly what you choose            | **Project or org only** (not folder) | **You**       |

### Basic roles, in detail

::cards
::card{n="V" title="Viewer"}
Access resources, **no changes**.
::

::card{n="E" title="Editor"}
Access **and change** resources.
::

::card{n="O" title="Owner"}
Editor + **manage roles/permissions** and **set up billing**.
::

::card{n="B" title="Billing administrator"}
Controls **billing only**; **can't change resources**.
::
::

::note{variant="future" title="Choosing a role type (the exam's favourite decision)"}
Sensitive data or many collaborators → basic is _too broad_. Reach for **predefined** first (Google
maintains them). Only drop to **custom** when you need an exact permission set for least privilege —
and remember you then _own_ maintaining it, and it can't sit on a folder.
::

::source
**Primary source to read next**\
Google Cloud — IAM overview and role types:
[cloud.google.com/iam/docs/overview](https://cloud.google.com/iam/docs/overview)
::

::ask
**Stuck or curious?** Ask your teacher (me): "what's a service account vs a user account?", "when is a
deny rule actually worth it?" — great things to pin down before the exam.
::
