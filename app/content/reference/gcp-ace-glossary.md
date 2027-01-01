---
title: Glossary
course: gcp-ace
courseTitle: Google Associate Cloud Engineer
kicker: "GCP Associate Cloud Engineer · Reference"
---

The shared vocabulary for this course. Every lesson uses these terms exactly as defined
here. Updated as new lessons introduce terms.

::glossary-term{term="Cloud computing" tag="Cloud Computing Overview"}
A way of using IT with five traits: on-demand self-service, broad internet access, resource
pooling, elasticity, and pay-as-you-go. Term coined by NIST.
::

::glossary-term{term="NIST" tag="Cloud Computing Overview"}
US National Institute of Standards and Technology — created the term "cloud computing".
::

::glossary-term{term="On-demand self-service" tag="Cloud Computing Overview"}
Getting compute, storage, and network through a web interface without human intervention.
::

::glossary-term{term="Resource pooling" tag="Cloud Computing Overview"}
The provider holds a large shared pool of resources and allocates them to many customers,
buying in bulk and passing on savings. Physical location is abstracted away.
::

::glossary-term{term="Elasticity" tag="Cloud Computing Overview"}
Resources flex up or down quickly to match demand.
::

::glossary-term{term="Pay-as-you-go" tag="Cloud Computing Overview"}
You pay only for what you use or reserve; stop using, stop paying.
::

::glossary-term{term="Colocation (1st wave)" tag="Cloud Computing Overview"}
Renting physical space in a data center instead of owning the real estate.
::

::glossary-term{term="Virtualized data center (2nd wave)" tag="Cloud Computing Overview"}
Physical building blocks (servers, CPUs, disks, load balancers) replaced by virtual devices.
The enterprise still maintains and configures the infrastructure.
::

::glossary-term{term="Container-based architecture (3rd wave)" tag="Cloud Computing Overview"}
A fully automated, elastic cloud of automated services and scalable data. Services provision
and configure the infrastructure automatically. This is what Google Cloud offers.
::

::glossary-term{term="IaaS — Infrastructure as a Service" tag="IaaS and PaaS"}
Raw compute, storage, and network organized as virtual resources. You manage the stack on
top. Pay for resources allocated ahead of time. Google example: Compute Engine.
::

::glossary-term{term="PaaS — Platform as a Service" tag="IaaS and PaaS"}
Binds your code to libraries that reach the infrastructure, so you focus on application
logic. Pay for resources actually used. Google example: App Engine.
::

::glossary-term{term="Managed services" tag="IaaS and PaaS"}
Infrastructure and services run by the provider, letting companies focus on business goals
and ship faster.
::

::glossary-term{term="Serverless" tag="IaaS and PaaS"}
No infrastructure management at all; developers focus purely on code. Google examples: Cloud
Run (containerized apps) and Cloud Run functions (event-driven, pay-as-you-go).
::

::glossary-term{term="SaaS — Software as a Service" tag="IaaS and PaaS"}
The entire application delivered over the internet; nothing installed locally. Google
examples: Gmail, Docs, Drive (Google Workspace). Outside this course's scope.
::

::glossary-term{term="Region" tag="The Google Cloud network"}
An independent geographic area, composed of zones. Example: London = europe-west2.
::

::glossary-term{term="Zone" tag="The Google Cloud network"}
The area within a region where Google Cloud resources are actually deployed. A Compute
Engine VM runs in the zone you specify. Example: europe-west2-a.
::

::glossary-term{term="Multi-region" tag="The Google Cloud network"}
A service configuration that replicates data across zones and across multiple regions.
Example: Spanner eur3 (Europe), replicating across The Netherlands and Belgium for
low-latency reads.
::

::glossary-term{term="Latency" tag="The Google Cloud network"}
The time a packet of information takes to travel from its source to its destination. Lower
is better; placing resources near users reduces it.
::

::glossary-term{term="Content caching node" tag="The Google Cloud network"}
One of 100+ worldwide locations where high-demand content is cached, so applications respond
from the location with the quickest response time.
::

::glossary-term{term="ISO 14001" tag="Environmental impact"}
Environmental management standard; a framework to improve environmental performance via
resource efficiency and waste reduction. Google data centers were first to achieve it.
::

::glossary-term{term="Carbon neutral / 100% renewable / carbon-free" tag="Environmental impact"}
Google's three milestones: carbon neutral (founding decade), 100% renewable energy (second
decade), carbon-free energy 24/7/365 (goal by 2030).
::

::glossary-term{term="RPC (remote procedure call)" tag="Security"}
How Google services communicate. Infrastructure automatically encrypts all RPC traffic
between data centers (encryption in transit).
::

::glossary-term{term="Encryption at rest" tag="Security"}
Encryption of stored data, applied at the storage-services layer using centrally managed
keys; plus hardware encryption in drives/SSDs.
::

::glossary-term{term="Google Front End (GFE)" tag="Security"}
Infrastructure service that internet-facing services register with; terminates TLS with an
X.509 cert from a CA and perfect forward secrecy, and applies DoS protection.
::

::glossary-term{term="U2F (Universal 2nd Factor)" tag="Security"}
Open standard for security keys. Used as a secondary factor by end users (identity layer)
and required for Google employees (operational security).
::

::glossary-term{term="Vendor lock-in" tag="Open source ecosystems"}
The risk of being unable to leave a provider. Google counters it with open source and
interoperability so customers can run apps elsewhere.
::

::glossary-term{term="TensorFlow" tag="Open source ecosystems"}
Open source machine-learning library developed inside Google; anchors a large open source
ecosystem.
::

::glossary-term{term="Kubernetes / GKE" tag="Open source ecosystems"}
Open source container orchestration (Kubernetes) and its Google-managed service (Google
Kubernetes Engine); let you mix and match microservices across different clouds.
::

::glossary-term{term="Google Cloud Observability" tag="Open source ecosystems"}
Lets customers monitor workloads across multiple cloud providers.
::

::glossary-term{term="Per-second billing" tag="Pricing and billing"}
Billing granularity Google pioneered for Compute Engine; also on GKE, Managed Service for
Apache Spark, and App Engine flexible environment VMs.
::

::glossary-term{term="Sustained-use discount" tag="Pricing and billing · Compute Engine"}
Automatic Compute Engine discount once an instance runs more than 25% of a billing month;
every incremental minute after that is discounted.
::

::glossary-term{term="Custom machine type" tag="Pricing and billing"}
A Compute Engine VM fine-tuned with optimal vCPU and memory for its workload, to tailor
pricing.
::

::glossary-term{term="Budget" tag="Pricing and billing"}
A spend target set at the billing-account or project level; a fixed limit or tied to a
metric (e.g. % of last month's spend). Tracks, does not cap.
::

::glossary-term{term="Billing alert" tag="Pricing and billing"}
Notification sent as cost approaches a budget. Default thresholds 50% / 90% / 100%,
customizable.
::

::glossary-term{term="Reports (billing)" tag="Pricing and billing"}
Visual console tool to monitor expenditure by project or service.
::

::glossary-term{term="Quota (rate vs allocation)" tag="Pricing and billing"}
Project-level limits preventing over-consumption. Rate quotas limit API calls and reset
after a time window (e.g. GKE 3,000 calls/100s); allocation quotas cap resource counts (e.g.
15 VPC networks/project).
::

::glossary-term{term="Resource hierarchy" tag="Resource hierarchy"}
Four levels, bottom up: resources → projects → folders → organization node. Policies attach
at project/folder/org levels (and some resources) and inherit downward.
::

::glossary-term{term="Resource (GCP)" tag="Resource hierarchy"}
Level 1: any Google Cloud entity — a VM, a Cloud Storage bucket, a BigQuery table. Belongs
to exactly one project.
::

::glossary-term{term="Project" tag="Resource hierarchy"}
Level 2: the basis for enabling and using services (APIs, billing, collaborators). Billed
and managed separately; has a Project ID (immutable, globally unique), name (mutable), and
number (immutable).
::

::glossary-term{term="Folder" tag="Resource hierarchy"}
Level 3: groups projects (and subfolders); resources inherit the folder's policies. Used to
group by department and delegate admin.
::

::glossary-term{term="Organization node" tag="Resource hierarchy"}
Level 4: the topmost resource; parent of all folders and projects. Required to use folders.
Special roles: Organization policy administrator, Project creator.
::

::glossary-term{term="Policy inheritance" tag="Resource hierarchy"}
Policies applied at a higher level flow down to everything beneath. A folder policy applies
to all projects within it.
::

::glossary-term{term="Resource Manager" tag="Resource hierarchy"}
An API to programmatically list, create, update, delete, and recover projects. Accessed via
RPC API and REST API.
::

::glossary-term{term="Cloud Identity (org node)" tag="Resource hierarchy"}
Google's identity, access, application, and endpoint management platform. Non-Workspace
customers use it to create an organization node.
::

::glossary-term{term="IAM (Identity and Access Management)" tag="IAM"}
Lets admins apply policies defining who can do what, on which resources. A policy = a
principal + a role.
::

::glossary-term{term="Principal" tag="IAM"}
The "who" in an IAM policy: a Google account, Google group, service account, or Cloud
Identity domain. Identified usually by an email address.
::

::glossary-term{term="Role (IAM)" tag="IAM"}
The "can do what": a collection of permissions. Granting a role grants all its permissions.
Three kinds: basic, predefined, custom.
::

::glossary-term{term="Basic roles" tag="IAM"}
Broad roles affecting all resources in a project: owner, editor, viewer, billing
administrator. Too broad for sensitive, multi-person projects.
::

::glossary-term{term="Predefined roles" tag="IAM"}
Service-specific role sets maintained by Google (e.g. Compute Engine instanceAdmin),
applicable at project, folder, or organization.
::

::glossary-term{term="Custom roles" tag="IAM"}
Roles with exactly the permissions you choose (for least privilege). You maintain them;
applicable only at project or organization level, not folder.
::

::glossary-term{term="Deny rule / deny policy" tag="IAM"}
Blocks specific permissions for specific principals regardless of granted roles. IAM checks
deny before allow; deny policies inherit down the hierarchy.
::

::glossary-term{term="Least privilege" tag="IAM"}
Granting each person the minimal privilege needed to do their job. Often implemented with
custom roles.
::

::glossary-term{term="Service account" tag="Service accounts"}
An identity for a program (e.g. an app on a VM) to access cloud services without human
intervention. Named with an email, authenticates with cryptographic keys. Also a resource,
so it can have its own IAM policies.
::

::glossary-term{term="Cloud Identity (central management)" tag="Cloud Identity"}
Lets organizations define policies and manage users/groups from the Google Admin Console,
reusing Active Directory/LDAP logins and enabling instant offboarding. Free and premium
(mobile device management) editions.
::

::glossary-term{term="Google Cloud console" tag="Interacting with Google Cloud"}
The web-based GUI to deploy, scale, diagnose, manage resources, set budgets, search, and SSH
in the browser.
::

::glossary-term{term="Google Cloud SDK / gcloud CLI" tag="Interacting with Google Cloud"}
A set of tools to manage Google Cloud resources, including the gcloud CLI and dedicated tools
like bq (BigQuery). Installed under the bin directory.
::

::glossary-term{term="Cloud Shell" tag="Interacting with Google Cloud"}
Browser-based command line: Debian-based, persistent 5-GB home directory, pre-authenticated
and pre-loaded with the SDK.
::

::glossary-term{term="APIs Explorer / client libraries" tag="Interacting with Google Cloud"}
The console's APIs Explorer lists and lets you try APIs interactively. Cloud Client Libraries
and Google API Client Libraries exist for Java, Python, PHP, C#, Go, Node.js, Ruby, C++.
::

::glossary-term{term="Google Cloud app" tag="Interacting with Google Cloud"}
Mobile app to manage Compute Engine, Cloud SQL, App Engine, billing, and monitoring (metrics,
alerts, incidents).
::

::glossary-term{term="VPC (Virtual Private Cloud)" tag="VPC networking"}
A secure, private cloud hosted inside a public cloud. Combines public-cloud scalability with
private-cloud data isolation. In Google Cloud, a VPC network is global.
::

::glossary-term{term="VPC network" tag="VPC networking"}
Connects resources to each other and the internet; supports segmentation, firewall rules,
and static routes. Global in scope.
::

::glossary-term{term="Subnet" tag="VPC networking"}
A segmented piece of a VPC network, regional in scope, spanning the zones of its region. Can
be grown by expanding its IP range without affecting existing VMs.
::

::glossary-term{term="Firewall rules / static routes" tag="VPC networking"}
VPC mechanisms to restrict access to instances (firewall rules) and forward traffic to
specific destinations (static routes).
::

::glossary-term{term="Compute Engine" tag="Compute Engine"}
Google Cloud's IaaS: create and run VMs on Google infrastructure, no upfront cost. Each VM is
a full OS, configured like a physical server.
::

::glossary-term{term="Committed-use discount" tag="Compute Engine"}
Up to 57% off for committing to a set amount of vCPUs/memory over 1 or 3 years. Best for
stable, predictable workloads.
::

::glossary-term{term="Spot VMs" tag="Compute Engine"}
Up to 90% cheaper VMs with no maximum runtime (replaces Preemptible). Google can terminate
them when resources are needed elsewhere; use only for interruptible workloads.
::

::glossary-term{term="Cloud Marketplace" tag="Compute Engine"}
Pre-built Google and third-party solutions deployable without manual configuration; shows
monthly cost estimates before launch.
::

::glossary-term{term="Autoscaling" tag="Scaling virtual machines"}
Compute Engine feature that adds/removes VMs based on load metrics (scaling out). Works with
load balancing to spread traffic.
::

::glossary-term{term="Scale out vs scale up" tag="Scaling virtual machines"}
Scale out = add more VMs (horizontal, the common default); scale up = use larger VMs
(vertical, for in-memory DBs and CPU-heavy analytics). Max CPUs per VM depend on machine
family and zone-dependent quota.
::

::glossary-term{term="VPC routing tables" tag="Important VPC compatibilities"}
Built-in VPC routing (no router to manage) forwarding traffic within a network, across
subnetworks, or between zones without an external IP.
::

::glossary-term{term="Global distributed firewall / network tags" tag="Important VPC compatibilities"}
VPC firewall (no provisioning) controlling ingress and egress; rules target network tags on
instances (e.g. allow 80/443 to anything tagged WEB).
::

::glossary-term{term="VPC Peering vs Shared VPC" tag="Important VPC compatibilities"}
VPC Peering connects two VPCs to exchange traffic (decentralized control). Shared VPC uses
IAM for centralized control of cross-project VPC access.
::

::glossary-term{term="Cloud Load Balancing" tag="Cloud Load Balancing"}
Fully distributed, software-defined, managed service that spreads user traffic across
instances. No VMs to manage, cross-region automatic failover, no pre-warming needed.
::

::glossary-term{term="Application Load Balancer (Layer 7)" tag="Cloud Load Balancing"}
Handles HTTP/HTTPS; a reverse proxy supporting content-based routing and SSL/TLS
termination; external or internal.
::

::glossary-term{term="Network Load Balancer (Layer 4)" tag="Cloud Load Balancing"}
Handles TCP, UDP, and other IP protocols. Two types: proxy (terminates/re-establishes
connections, on-prem & multi-cloud backends) and passthrough (forwards directly, preserves
source IP, direct server return).
::

::glossary-term{term="Cloud DNS" tag="Cloud DNS and Cloud CDN"}
Google's managed DNS service (hostname → address) on Google's infrastructure: low latency,
high availability, served from redundant locations, programmable via console/CLI/API. (Google
also runs public resolver 8.8.8.8.)
::

::glossary-term{term="Cloud CDN / edge caching" tag="Cloud DNS and Cloud CDN"}
Uses Google's global edge caches to store content near users: lower latency, reduced origin
load, cost savings. Enabled with one checkbox after an Application Load Balancer.
::

::glossary-term{term="Cloud VPN / Cloud Router" tag="Connecting networks to Google VPC"}
Cloud VPN creates a tunnel over the internet to connect networks; Cloud Router makes it
dynamic by exchanging routes over BGP (new subnets propagate automatically).
::

::glossary-term{term="Direct / Carrier Peering" tag="Connecting networks to Google VPC"}
Exchange traffic at a Google point of presence (PoP): Direct = your router in the PoP;
Carrier = via a service provider. No SLA.
::

::glossary-term{term="Dedicated / Partner Interconnect" tag="Connecting networks to Google VPC"}
Private connections to a Google VPC: Dedicated = direct circuit (PoP footprint); Partner =
via a supported provider. SLA up to 99.99% when topologies meet specs.
::

::glossary-term{term="Cross-Cloud Interconnect" tag="Connecting networks to Google VPC"}
Dedicated high-bandwidth link peering a Google VPC with another cloud provider's network (10
or 100 Gbps). Supports multicloud; adds reduced complexity, site-to-site transfer,
encryption.
::

::glossary-term{term="Routes / implied firewall rules" tag="Lab: VPC networking"}
Routes tell instances how to send traffic (default per-subnet routes, plus custom static
routes e.g. to a NAT gateway). Every VPC has two implied firewall rules: block all incoming,
allow all outgoing.
::
