---
slug: data-residency-genomics
title: "Data residency for genomic data: public platform or private network"
description: "Residency is not a property of the software; it is a property of the infrastructure that holds the data. This post sets out the two deployments — a shared public platform for research and non-human data, and a self-hosted private network for sensitive data — and what to record for each."
tags: [data-governance, article]
authors: [vieomics]
image: ./imgs/data-residency-genomics-cover.jpg
---

:::info
Data residency asks where the bytes are stored and processed, and who controls the infrastructure. For genomic data the answer follows the deployment, not the software. Two paths matter: the public platform, which Omicslab operates for research and non-human data, and a self-hosted deployment inside the customer's own network for sensitive data. A third, the air-gapped OMX-1, is the same platform on local hardware. This post explains the split, what each path means for residency, and why the commercial model follows it. It is a technical overview, not legal advice.
:::

## The question behind the question

"Where is the data?" has three parts: where primary data, backups and logs sit; who can move them; and who controls the infrastructure. A genome is large, sensitive and hard to replace, so all three matter at once. A residency statement that answers only the first part — a region name — is incomplete.

## Two networks, two deployments

![Diagram: users on the public internet reach the Omicslab public platform alongside Facebook and email, while a private local network holds OMX-1 with no WAN link, so public users cannot reach it](./imgs/data-residency-public-vs-private.png)

*Figure 1 — What each network can reach. Left: users connect over the public internet, where the Omicslab public platform sits alongside services such as Facebook and email; access needs an account, and the platform runs on shared, multi-tenant infrastructure. Right: a private network — the customer's cloud account, or, as drawn here, a local network with the air-gapped OMX-1. There is no wide-area link in the air-gapped case, so a user on the internet has no path to it. The gap between the panels is a design boundary, not a firewall rule. Diagram: Omicslab.*

**Public network: the shared platform.** The public platform is Omicslab-managed and multi-tenant, built for research and non-human data: microorganisms, plants, animals and environmental samples, simulated or benchmark data, and lawfully published or properly de-identified public datasets. Storage, compute and logs sit in the environment Omicslab operates, and the region is stated in the service description. Sensitive personal data — in particular human genomic or health data of individuals in Vietnam — is out of scope and should not be uploaded.

**Private network: the customer's environment.** When the data is sensitive, the platform is deployed inside the customer's own network: a cloud account the customer holds, or on-premises hardware. The customer chooses the region, holds the data and administers the systems. Omicslab supplies the platform and support within an agreed scope; no data are transferred automatically from that deployment to Omicslab. If the customer provides logs or diagnostics, or authorises access for support, the contract defines what is covered. Where Omicslab staff access servers or view data to operate or troubleshoot the platform, they may act as a processor for that data; a label in a contract does not decide the legal role.

**Air-gapped: OMX-1.** For laboratories that cannot connect to a public network, OMX-1 is an in-house appliance: a local platform with HPC and workstation hardware, deployed on site and isolated from public networks. Its interface is visual, so a laboratory technician can operate it much as they operate the wet-lab instruments they already know, without writing code.

## What each path means for residency

| Path | Who runs the infrastructure | Typical data | Residency determined by |
|---|---|---|---|
| Public platform | Omicslab | Research, non-human, published or de-identified | The environment and region Omicslab operates |
| Self-hosted deployment | The customer, in its cloud account or on-premises | Sensitive human and health data | The customer's own infrastructure choices |
| OMX-1 | The customer, on site | Sensitive data that cannot leave the site | The customer's physical location |

*Table 1 — The three paths and who determines residency in each. In the customer-controlled models, the platform vendor neither selects nor guarantees the region.*

Two cautions follow from the table. First, in a customer-controlled deployment, residency follows the customer's infrastructure: a self-hosted platform can be cross-border if the customer runs it in another region, and a cloud account's backups can sit in a different region from its compute. Second, compute and storage are separate answers; so are primary data, derived data, indexes and backups. Where Omicslab itself provides storage and compute, it can state the region and what it moves. Where the customer provides them, only the customer can.

## Why the split exists

A shared platform keeps the cost per project low because many users share capacity, but that same sharing is why it cannot carry sensitive human data. A private deployment costs more to run because each customer operates its own infrastructure, so the commercial model is a licensed platform and support rather than hosting of the data. OMX-1 covers the case where even a private network connection is not acceptable. The boundary is therefore not a marketing tier; it follows from what each environment can safely hold.

## What to record

Whichever path is used, the data-management record should state where primary data, derived data, indexes and backups are stored, in which jurisdictions, and who can move them. Funding frameworks ask for roughly this: the NIH Genomic Data Sharing Policy requires controlled-access storage and explicit management of where human genomic data resides and how it is shared [3], and the GA4GH Framework treats responsibility as an attribute of the data controller rather than of the software used [4]. A delete step is part of the residency story too: the ability to remove copies, including backups, when a dataset is withdrawn.

:::info
**Choosing a deployment?** The public platform is for research and non-human data. Organisations with sensitive data register first, and the Omicslab team then assists, within an agreed scope, with a self-hosted deployment on the organisation's own infrastructure. [Contact us](/contact) to discuss scope.
:::

## References

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Chapter V — Transfers of personal data to third countries. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Government of Vietnam (2023). Decree No. 13/2023/ND-CP on the protection of personal data. [Van Ban PHP](https://lawnet.vn/en/vb/Decree-13-2023-ND-CP-protection-personal-data-7F15A.html)
- US National Institutes of Health (2024). NIH Genomic Data Sharing Policy (NOT-OD-24-012). [NIH Guide](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-24-012.html)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Cover image: [Blue Marble Eastern Hemisphere](https://commons.wikimedia.org/wiki/File:Blue_Marble_Eastern_Hemisphere.jpg) — NASA images by Reto Stöckli, Wikimedia Commons, Public domain
