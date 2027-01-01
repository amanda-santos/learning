---
title: Google Cloud resource hierarchy
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
chapter: "Resources and Access in the Cloud"
kicker: "GCP ACE · Resources and Access in the Cloud · Lesson 1"
order: 8
prev: /gcp-ace/0007-pricing-and-billing
prevLabel: "Lesson 7: Pricing and billing"
next: /gcp-ace/0009-identity-and-access-management
nextLabel: "Lesson 9: Identity and Access Management (IAM)"
quiz:
  - id: gcp-l8-q1
    q: List the four hierarchy levels from the bottom up.
    a:
      [
        "Resource, project, folder, org",
        "Project, resource, org, folder",
        "Org, folder, project, resource",
        "Folder, org, resource, project",
      ]
    correct: 0
  - id: gcp-l8-q2
    q: If you apply a policy to a folder, where else does it apply?
    a: ["Only that folder", "Projects inside it", "The whole internet", "Nowhere by default"]
    correct: 1
  - id: gcp-l8-q3
    q: Each Google Cloud resource belongs to how many projects?
    a: ["Exactly one project", "Up to two projects", "Any number of them", "Zero or one only"]
    correct: 0
  - id: gcp-l8-q4
    q: Which project attribute can you change at any time?
    a: ["The project ID", "The project name", "The project number", "The project owner"]
    correct: 1
  - id: gcp-l8-q5
    q: Which role controls who can create projects and spend money?
    a: ["The project creator", "The policy admin", "The folder owner", "The billing viewer"]
    correct: 0
  - id: gcp-l8-q6
    q: A non-Workspace customer creates an org node using what?
    a: ["The Cloud Identity", "The Resource Manager", "The Google Front End", "The project number"]
    correct: 0
---

Your goal for this lesson: draw the **four-level hierarchy** from memory and explain **how policies
flow down it**. This is the backbone of everything in IAM — nearly every access question on the ACE
exam starts from "at which level does this policy sit?".

::note{title="Where this fits your mission"}
Coming from frontend, "who can touch what" was often someone else's job. Owning infra means owning
access. This hierarchy is the map you'll use to grant the least privilege that still works.
::

## The four levels

::lesson-image{src="/images/gcp-ace/rh-four-levels.png" alt="Four levels: resources, projects, folders, organization node" caption="Bottom to top: Resources → Projects → Folders → Organization node."}
::

::cards
::card{n="1" title="Resources"}
VMs, Cloud Storage buckets, BigQuery tables — **anything** in Google Cloud.
::

::card{n="2" title="Projects"}
Resources are organized into projects.
::

::card{n="3" title="Folders"}
Projects grouped into folders (and subfolders).
::

::card{n="4" title="Organization node"}
The top; contains **all** folders, projects, and resources.
::
::

## Why it matters: policies inherit downward

::lesson-image{src="/images/gcp-ace/rh-add-policy.png" alt="Policies added at folder and project levels" caption="Policies attach at the org node, folder, project — and sometimes individual resource."}
::

::note{variant="key" title="The one rule that drives exam questions"}
Policies are **inherited downward**. A policy on a folder applies to every project inside it. So the
_level_ you attach a policy to decides how far it reaches.
::

## Projects, up close

Projects are the basis for using Google Cloud services — enabling APIs, billing, collaborators, and
other Google services. Four facts:

::lesson-image{src="/images/gcp-ace/rh-project-facts.png" alt="Four facts: separate entities; each resource in one project; different owners/users; billed separately" caption="Each resource belongs to exactly one project; projects are billed and managed separately."}
::

### ID vs name vs number (exam favourite)

::lesson-image{src="/images/gcp-ace/rh-project-id-name-number.png" alt="Project ID globally unique and immutable; name chosen by you and mutable; number Google-assigned and immutable" caption="Two are immutable (ID, number); only the name is mutable."}
::

::note{variant="future" title="Memory hook"}
**ID** = you pick it once, then it's frozen (immutable, globally unique). **Name** = the friendly
label you can rename anytime (mutable). **Number** = Google's internal tag (immutable). Only the _name_
changes.
::

### Resource Manager

::lesson-image{src="/images/gcp-ace/rh-resource-manager.png" alt="Resource Manager: list, create, update, delete, recover projects; RPC and REST API" caption="An API to list, create, update, delete, and even recover deleted projects (RPC + REST)."}
::

## Folders: group and delegate

::lesson-image{src="/images/gcp-ace/rh-folders-departments.png" alt="Folders per department: Legal, Finance, HR" caption="Group projects per department; teams get delegated admin rights."}
::

::note{variant="tip" title="Inheritance beats duplication"}
Two projects, same team? Put the policy on a **shared folder** once. Copying it onto both projects is
tedious and error-prone — and doubles the work on every future change.
::

## Organization node: the root

You need an org node to use folders. Everything lives under it; folders and projects are its children.

::lesson-image{src="/images/gcp-ace/rh-org-node-roles.png" alt="Org node roles: Organization policy administrator and Project creator" caption="Two special roles: Org policy administrator (who changes policies) and Project creator (who can spend money)."}
::

::lesson-image{src="/images/gcp-ace/rh-create-org-node.png" alt="Workspace customers get an org node automatically; others use Cloud Identity" caption="Google Workspace customers get an org node automatically; others create one with Cloud Identity."}
::

::source
**Primary source to read next**\
Google Cloud — Resource hierarchy:
[cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy)
::

::ask
**Stuck or curious?** Ask your teacher (me): "do my lab projects have an org node?", "where should I
attach a policy if I want it everywhere?" — great questions to try in the console.
::
