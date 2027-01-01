---
title: The Google Cloud network
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Introducing Google Cloud"
kicker: "GCP ACE · Introducing Google Cloud · Lesson 3"
order: 3
prev: /gcp-ace/0002-iaas-and-paas
prevLabel: "Lesson 2: IaaS and PaaS"
next: /gcp-ace/0004-environmental-impact
nextLabel: "Lesson 4: Environmental impact"
quiz:
  - id: gcp-l3-q1
    q: In the name europe-west2-a, what is europe-west2?
    a: ["A single zone", "A whole region", "A multi-region", "A caching node"]
    correct: 1
  - id: gcp-l3-q2
    q: A zone is best described as the place where resources are what?
    a: ["Billed monthly", "Actually deployed", "Globally cached", "Legally audited"]
    correct: 1
  - id: gcp-l3-q3
    q: Latency measures the time a packet takes to do what?
    a: ["Reach its destination", "Finish downloading", "Clear a firewall", "Pass validation"]
    correct: 0
  - id: gcp-l3-q4
    q: Running across multiple regions mainly protects against what?
    a: ["A single bad zone", "A whole-region failure", "A slow local disk", "A pricing increase"]
    correct: 1
  - id: gcp-l3-q5
    q: Spanner multi-region replicates data across zones and across what?
    a: ["Several accounts", "Multiple regions", "Many projects", "Two providers"]
    correct: 1
  - id: gcp-l3-q6
    q: Roughly how many content caching nodes does the network use?
    a: ["About ten only", "More than a hundred", "Exactly fifty", "Just a handful"]
    correct: 1
---

Your goal for this lesson: **read a Google Cloud location name** like `europe-west2-a` and know exactly
what it means, and **decide whether to place resources in one zone, across regions, or in a
multi-region**. Region/zone questions appear all over the ACE exam, usually disguised as availability
or latency scenarios.

::note{title="Where this fits your mission"}
Every time you deploy anything on GCP — a VM, a database, a Cloud Run service — you pick a location.
Get this model straight now and that choice stops being a guess.
::

## Google's global network

Google Cloud runs on **Google's own global network**, the largest of its kind, built over years with
billions invested. It aims for the **highest throughput** and **lowest latency**, partly through
**100+ content caching nodes** that cache high-demand content close to users. Redundant regions and
high-bandwidth subsea cables carry your services to users worldwide.

::note{variant="key" title="Latency, defined"}
The time a packet of information takes to travel from its _source_ to its _destination_. Lower is
better. Placing resources near users is the main lever you control.
::

## Locations → Regions → Zones

Google Cloud infrastructure sits in **seven major geographic locations**: North America, South
America, Europe, Africa, the Middle East, Asia, and Australia. Each nests downward.

::lesson-image{src="/images/gcp-ace/location-region-zone.png" alt="A location contains regions; a region contains zones" caption="The hierarchy: a location holds regions, and each region holds zones."}
::

::cards
::card{n="R" title="Region"}
An **independent geographic area**, made of zones. Example: **London = `europe-west2`**, currently
three zones.
::

::card{n="Z" title="Zone"}
Where resources are actually **deployed**. A Compute Engine VM runs in the **zone you pick**.
::
::

::lesson-image{src="/images/gcp-ace/region-zone-europe-west2.png" alt="Region europe-west2 (London) made of zones europe-west2-a, -b, -c" caption="Reading a name: europe-west2-a = region europe-west2 (London), zone a."}
::

## Placing resources: three levels of protection

### 1. Across zones → resource redundancy

Spread a workload across zones in a region. If one zone has an issue, the others keep serving.

::lesson-image{src="/images/gcp-ace/zones-resource-redundancy.png" alt="A VM across europe-west2 zones; one zone fails, the others stay healthy" caption="One zone down, the rest healthy — that's zone-level resource redundancy."}
::

### 2. Across regions → survive a whole-region failure

Run in multiple regions to get closer to users _and_ survive a region-wide problem (e.g. a natural
disaster).

::lesson-image{src="/images/gcp-ace/multiple-regions-application.png" alt="An application spanning Region 01, 02, 03; one region has issues, the app stays up" caption="Multiple regions protect the application if an entire region goes down."}
::

### 3. Multi-region → one service, many regions

Some services support a **multi-region**: data replicated across zones _and_ regions. **Spanner**'s
`eur3` (Europe) config replicates across **The Netherlands** and **Belgium**, so reads are low-latency
from several locations.

::lesson-image{src="/images/gcp-ace/spanner-multi-region-eur3.png" alt="Spanner eur3 Europe multi-region replicating across The Netherlands and Belgium" caption="Spanner multi-region eur3: replicas across regions for low-latency reads."}
::

::note{variant="tip" title="Numbers change — don't memorize them"}
The count of regions and zones grows constantly. For current figures, check
[cloud.google.com/about/locations](https://cloud.google.com/about/locations).
::

::source
**Primary source to read next**\
Google Cloud — Regions and zones, and the live locations map:
[cloud.google.com/about/locations](https://cloud.google.com/about/locations)
::

::ask
**Stuck or curious?** Ask your teacher (me): "zone vs region for a single VM?", "when is multi-region
worth the cost?" — and we'll work it through.
::
