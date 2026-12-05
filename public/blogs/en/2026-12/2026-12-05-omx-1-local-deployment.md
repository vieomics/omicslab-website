---
slug: omx-1-local-deployment
title: "OMX-1: the local deployment of the Omicslab Platform"
description: "The public platform and OMX-1 run the same analysis stack; they differ in where it runs, who operates it and what data it is designed to hold. A deployment comparison for labs working with sensitive genomic data."
tags: [platform, product, data-governance]
authors: [vieomics]
image: ./imgs/omx-1-local-deployment-cover.png
updated: 2026-12-05
---

:::info
OMX-1 is the local, in-house deployment of the Omicslab Platform. It runs the same platform and pipelines on a server inside the lab, next to the sequencer and the NAS. The public platform is the managed cloud option. This post compares the two deployment models; it is not a comparison of two different analysis pipelines.
:::

## The same platform, in two places

The public platform is the managed option. You sign in through the web, run analyses on infrastructure Omicslab operates, and pay by subscription or usage. It is intended for non-human data, simulated or benchmark data, and lawfully published or properly de-identified public data. Omicslab manages the platform, its updates and the compute behind it.

OMX-1 is the local option. The platform is installed on a server in the lab, connected to the sequencing machine and the lab NAS. The analysis runs on the lab network, and the report is opened from a laptop or desktop inside the lab. OMX-1 is the deployment used for non-public human genomic and health data under a separate agreement: the customer deploys and operates the stack, and Vieomics provides the software, updates and support.

![OMX-1 in the lab](./imgs/nf-variants-omx1.png)

*Figure 1 — Sequencing machine → NAS → OMX-1 → local network → report. OMX-1 runs the platform and pipelines inside the lab.*

Both run the same platform and the same analysis stack — `nf-variants` included. The difference is the data boundary, the infrastructure and who operates it, not a different caller or a different report.

## What changes

| | Public platform | OMX-1 |
| --- | --- | --- |
| Where it runs | Omicslab-managed cloud | Server in the lab, local network |
| Data | non-human, simulated or benchmark, lawfully public or properly de-identified | non-public human genomic and health data under a separate agreement; customer-managed |
| Operation | Omicslab manages the platform | Customer deploys and operates; Vieomics provides software, updates and support |
| Platform updates | managed by Omicslab | delivered through the agreed support path |
| Access | web, self-service | lab network |
| Commercial | subscription or usage | separate agreement |

The data boundary is the main difference. The public platform is not the place for non-public human genomic or health data. That data is handled through a separate, contracted local deployment, where the customer runs the full stack on infrastructure it owns or controls and self-hosts it. No customer data is automatically transmitted from that environment to Vieomics; the customer may choose to share specific logs or diagnostics, or authorise access, only for the agreed support and maintenance purposes. Vieomics does not analyse the customer’s research data.

The responsibility split follows the deployment. In the public platform, Omicslab operates the application, compute and storage. In OMX-1, the customer operates the infrastructure, access control, backups and security configuration; Vieomics supplies the software, documentation, updates and support within the agreed scope. Personal-data roles follow the actual processing activities, not the label on the deployment.

Data residency also follows the infrastructure. The public platform runs on infrastructure Omicslab manages. In a local deployment, storage and compute are wherever the lab’s infrastructure is; Vieomics does not control that location and does not represent that a customer-managed deployment stores data in Vietnam.

## What stays the same

The platform interface, the pipelines, the QC and the reports are the same. A variant run on OMX-1 uses the same `nf-variants` workflow described on this blog: the same alignment, variant calling, annotation, ACMG/AMP classification and report layout. A local deployment is not a fork of the platform, and it is not a separate analysis product with a different result.

That matters for reproducibility. A method validated on one deployment should be recognisable on the other: the same inputs, the same target definition and the same report structure. The deployment changes where the work happens and who is responsible for the environment; it does not change what the analysis is.

## Which model fits

The public platform is the simpler starting point when the data is allowed on it: non-human samples, simulated or benchmark data, and lawfully published or properly de-identified public data. It is self-service, and the platform, updates and compute are managed for you.

OMX-1 fits when the data cannot leave the lab’s controlled environment, when the lab needs the report on its own network, or when the work is non-public human genomic or health data that must go through a separate agreement. It also fits labs that want the analysis next to the sequencer and the NAS, with local support for updates and configuration.

The two can coexist. A lab may use the public platform for metagenomics or benchmark work and OMX-1 for sensitive human data. The choice is per project and per data type, not a single switch for the whole organisation.

## A note on “offline”

A local deployment keeps the analysis inside the lab network, but it is not frozen. The platform, the reference files and the annotation databases still need updates. The practical question is how those updates are delivered and who applies them. That should be written into the support agreement: what is updated, how often, who performs the update, and how the lab verifies the result afterwards. A local deployment without an update path becomes a snapshot, not a maintained platform.

:::info
**Discuss OMX-1 for your lab.** [Contact us](/en/contact) to review the data boundary, the infrastructure and the support model. For the analysis itself, see [nf-variants: thalassemia screening with long-read ONT](/en/blogs/nf-variants).
:::

## References and policies

- [Privacy Policy](/en/privacy) — data accepted on the public platform and the self-hosted model.
- [Service Provision Policy](/en/policies/service-provision) — deployment models, support scope and responsibilities.
- [Terms of Service](/en/terms) — the public platform and customer-managed deployments.
