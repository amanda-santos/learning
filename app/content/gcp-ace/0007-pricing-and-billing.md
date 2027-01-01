---
title: Pricing and billing
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 7"
order: 7
prev: /gcp-ace/0006-open-source-ecosystems
prevLabel: "Lesson 6: Open source ecosystems"
next: /gcp-ace/0008-resource-hierarchy
nextLabel: "Lesson 8: Google Cloud resource hierarchy"
quiz:
  - id: gcp-l7-q1
    q: Google was first to offer per-second billing for which service?
    a: ["The App Engine", "The Compute Engine", "The Cloud Spanner", "The Cloud Storage"]
    correct: 1
  - id: gcp-l7-q2
    q: Sustained-use discounts begin after an instance runs past what?
    a: ["Half of the month", "A quarter of month", "A full week", "A single hour"]
    correct: 1
  - id: gcp-l7-q3
    q: Which tool actually prevents over-consuming resources?
    a: ["A spend report", "A budget limit", "A usage quota", "A cost alert"]
    correct: 2
  - id: gcp-l7-q4
    q: A rate quota is different because after its window it does what?
    a: ["Resets to zero", "Caps resources", "Earns a discount", "Sends an alert"]
    correct: 0
  - id: gcp-l7-q5
    q: At what levels can you define a budget?
    a: ["Account and project", "Zone and region", "Folder and user", "Global and local"]
    correct: 0
  - id: gcp-l7-q6
    q: Which model binds your app code to libraries that access the infrastructure it needs?
    a:
      [
        "Software as a service",
        "Platform as a service",
        "Infrastructure as service",
        "Virtualized data center",
      ]
    correct: 1
  - id: gcp-l7-q7
    q: Primary benefit of using several zones within one region?
    a:
      [
        "Improved fault tolerance",
        "Discounts on other zones",
        "Much better performance",
        "Reaching new regions",
      ]
    correct: 0
  - id: gcp-l7-q8
    q: Why run resources in several regions around the world?
    a:
      [
        "Closer to users, fault tolerant",
        "Only to earn discounts",
        "Only to improve security",
        "Only for localized versions",
      ]
    correct: 0
---

Your goal for this lesson: know **how Google Cloud charges** (per-second billing, sustained-use
discounts, custom machine types) and **the four tools that stop a runaway bill** (budgets, alerts,
reports, quotas). Cost-control questions are common on the ACE exam and matter the moment you run real
workloads on those lab credits.

::note{title="Where this fits your mission"}
You have GCP credits with a 2027 deadline. Budgets, alerts, and quotas are exactly what keep an
experiment from quietly draining them. This is the most immediately practical lesson so far.
::

## How Google Cloud charges

::cards
::card{n="1" title="Per-second billing"}
Google was **first** to offer it, for **Compute Engine**. Also on **GKE**, **Managed Service for
Apache Spark** (Hadoop-equivalent, as a service), and **App Engine flexible environment VMs**.
::

::card{n="2" title="Sustained-use discounts"}
Automatic on Compute Engine: run an instance **more than 25% of a month** and every incremental minute
after that is discounted.
::

::card{n="3" title="Custom machine types"}
Fine-tune a VM's **vCPU and memory** to the workload, so you only pay for what the app needs.
::
::

::note{variant="key" title="The threshold to remember"}
Sustained-use discounts kick in past **25% of the month**. Below that, no discount; above it, every
extra minute is cheaper.
::

Estimate before you spend with the
[pricing calculator](https://cloud.google.com/products/calculator).

## Four tools to control spend

::cards
::card{n="B" title="Budgets"}
Set at the **billing account** or **project** level. A **fixed limit** or tied to a metric (e.g. % of
last month's spend). _A budget alone doesn't cap spending — it's for tracking._
::

::card{n="A" title="Alerts"}
Notify you as costs approach the budget. Default thresholds **50% / 90% / 100%**. e.g. $20,000 budget

- 90% alert → ping at $18,000.
  ::

::card{n="R" title="Reports"}
A **visual console tool** to monitor spend by **project or service**.
::

::card{n="Q" title="Quotas"}
Hard limits that prevent over-consumption from **errors or attacks**. Applied at the **project
level**.
::
::

### Two kinds of quota

| Type           | Governs             | Behavior                   | Example                     |
| -------------- | ------------------- | -------------------------- | --------------------------- |
| **Rate**       | API request rate    | Resets after a time window | GKE: 3,000 API calls / 100s |
| **Allocation** | Number of resources | Standing cap on resources  | 15 VPC networks per project |

All projects start with the same quotas; request increases from **Google Cloud Support**.

::note{variant="future" title="Memory hook: B-A-R-Q"}
**B**udgets track, **A**lerts notify, **R**eports visualize, **Q**uotas cap. Only quotas actually stop
resource use; the rest inform you.
::

## Section review quiz

These are the three official end-of-section questions for **Introducing Google Cloud**, kept here as a
spaced-review resource. Try them again after a day or two — interleaving old material is how it sticks.

::source
**Primary source to read next**\
Google Cloud — Pricing calculator and billing budgets/alerts:
[cloud.google.com/products/calculator](https://cloud.google.com/products/calculator)
::

::ask
**Stuck or curious?** Ask your teacher (me): "how do I set a budget alert on my lab project so I don't
burn my credits?" — that's a great hands-on next step.
::
