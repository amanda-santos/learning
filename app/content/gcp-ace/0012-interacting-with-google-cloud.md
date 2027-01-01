---
title: Interacting with Google Cloud
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Resources and Access in the Cloud"
kicker: "GCP ACE · Resources and Access in the Cloud · Lesson 5"
order: 12
prev: /gcp-ace/0011-cloud-identity
prevLabel: "Lesson 11: Cloud Identity"
next: /gcp-ace/0013-virtual-private-cloud-networking
nextLabel: "Lesson 13: Virtual Private Cloud networking"
quiz:
  - id: gcp-l12-q1
    q: Which option is Google Clouds web-based GUI?
    a: ["The Cloud console", "The Cloud Shell", "The APIs Explorer", "The mobile app"]
    correct: 0
  - id: gcp-l12-q2
    q: Cloud Shell gives you a persistent home directory of what size?
    a: ["One GB total", "Five GB total", "Ten GB total", "Fifty GB total"]
    correct: 1
  - id: gcp-l12-q3
    q: Which command-line tool is used for BigQuery?
    a: ["The bq tool", "The gsutil tool", "The kubectl tool", "The curl tool"]
    correct: 0
  - id: gcp-l12-q4
    q: What does Cloud Shell come ready with out of the box?
    a: ["Pre-loaded SDK tools", "An empty Ubuntu box", "A paid license key", "A local IDE setup"]
    correct: 0
  - id: gcp-l12-q5
    q: The APIs Explorer in the console lets you do what?
    a: ["Try APIs interactively", "Bill your account", "Create org nodes", "Cool the data center"]
    correct: 0
  - id: gcp-l12-q6
    q: Which is NOT one of the four ways to interact with Google Cloud?
    a: ["The desktop widget", "The Cloud console", "The SDK and Shell", "The mobile app"]
    correct: 0
  - id: gcp-l12-q7
    q: IAM role types ordered broadest to finest-grained?
    a:
      [
        "Basic, predefined, custom",
        "Predefined, custom, basic",
        "Custom, predefined, basic",
        "Basic, custom, predefined",
      ]
    correct: 0
  - id: gcp-l12-q8
    q: Which value is globally unique, permanent, but set at creation?
    a: ["The project ID here", "The project number", "The project name", "The billing card"]
    correct: 0
  - id: gcp-l12-q9
    q: Services and APIs are enabled on a per-what basis?
    a: ["Per project basis", "Per folder basis", "Per org basis", "Per billing one"]
    correct: 0
---

Your goal for this lesson: name the **four ways** to interact with Google Cloud and match a task to the
right one. You'll live in the first two (console + Cloud Shell/CLI) for the hands-on labs, so this is
both exam material and daily tooling.

::note{title="Where this fits your mission"}
These are the tools you'll actually touch burning through your lab credits. Cloud Shell in particular
means you can run `gcloud` from any browser with zero local setup.
::

## The four ways

::cards
::card{n="1" title="Google Cloud console"}
The web **GUI**: deploy, scale, diagnose, check health, set budgets, search, and **SSH in the
browser**.
::

::card{n="2" title="SDK & Cloud Shell"}
Command line. The **SDK** includes the **gcloud CLI** and tools like **bq** (BigQuery).
::

::card{n="3" title="APIs"}
Control services from **your own code**; explore them in the **APIs Explorer**.
::

::card{n="4" title="Google Cloud app"}
Manage from **mobile**: Compute Engine, Cloud SQL, App Engine, billing, monitoring.
::
::

### Cloud Shell — the facts that get tested

::note{variant="key" title="Remember these specifics"}
Cloud Shell is **Debian-based**, has a **persistent 5-GB home directory**, and comes
**pre-authenticated** and **pre-loaded** with the SDK. SDK tools install under the **bin** directory.
::

### APIs & client libraries

Don't hand-roll HTTP calls: Google ships **Cloud Client Libraries** and **Google API Client
Libraries** in **Java, Python, PHP, C#, Go, Node.js, Ruby, and C++**.

## Section review quiz

The three official end-of-section questions for **Resources and Access in the Cloud**, kept here as a
spaced-review resource. Revisit them in a day or two.

::source
**Primary source to read next**\
Google Cloud — gcloud CLI and Cloud Shell:
[cloud.google.com/sdk/docs](https://cloud.google.com/sdk/docs)
::

::ask
**Stuck or curious?** Ask your teacher (me): "give me five gcloud commands to try in Cloud Shell right
now" — a perfect way to make this stick with your lab credits.
::
