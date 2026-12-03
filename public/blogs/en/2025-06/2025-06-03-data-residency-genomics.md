---
slug: data-residency-genomics
title: "Data residency for genomic data: where the bytes actually live"
description: "Residency for genomic data depends on where storage and compute physically sit and on who controls them. This post explains why the question arises for sequence data, how different deployment models place that control, and what to record when the location of data is part of a compliance requirement."
tags: [data-governance, data-residency, article]
authors: [vieomics]
image: ./imgs/data-residency-genomics-cover.jpg
---

:::info
Data residency is the question of where data is physically stored and processed, and it behaves differently for genomic data than for most file types: genome-scale datasets are large, often irreplaceable, and subject to personal-data rules that follow the data rather than the server room. This post reviews why residency questions arise for sequencing data, how the main deployment models place control over storage and compute, and what should be recorded when location is a compliance requirement. It is a technical overview and not legal advice.
:::

## Why residency is asked about for genomes

Three properties of genomics data drive the question. First, size: a human genome at clinical depth is on the order of a hundred gigabytes, and cohorts multiply that, so moving data across borders is a real logistical act, not a click. Second, sensitivity: personal-data regimes such as the GDPR treat genetic data as a protected category, and cross-border transfer rules — GDPR Chapter V — attach to where the data ends up, not where the analysis was initiated [1]. Third, jurisdictional spread: similar obligations arise locally; Vietnam's personal-data protection decree, for example, includes provisions relevant to personal data processed in or moved out of the country [2]. The point is not the legal detail but that location and control questions are asked of genomic data because all three properties are present at once.

## What residency does and does not mean

Residency is often stated as a property of a product ("data stays in the region"). In practice the location of data is a consequence of the infrastructure that stores and processes it. Storage, compute, backups, logs and metadata can sit in different places, and replication or caching can move copies without an explicit export step. A residency commitment therefore means something only when it names the services that hold the data, the regions those services run in, and the party that controls each of them.

This is also why residency claims should be scoped to the party that operates the infrastructure. Where a provider itself provides storage and compute, it can state where its regions are and what it does and does not move. Where the customer brings its own infrastructure or runs a self-hosted deployment, the residency of the data follows the customer's own infrastructure choices, which the provider neither selects nor controls.

## How deployment models place the control

| Model | Who provides storage and compute | Who determines residency | What to verify |
|---|---|---|---|
| Provider-managed cloud | The platform operator, in named regions | The operator, by region selection and policy | Region list, replication and backup regions, cross-border transfer terms |
| Customer's own cloud account (BYOC) | The customer, in the customer's cloud | The customer, by the account and region it chooses | Which regions the account uses, who holds root access, backup location |
| Self-hosted deployment | The customer, on its own infrastructure | The customer, entirely | Physical or cloud location, backups, logs, who administers the systems |
| Public data repositories | Third parties (e.g. NCBI, EGA) | The repository, under its own rules | Deposit terms, access tiers, whether consent covers deposit |

*Table 1 — Deployment models for genomics workloads and how each places control over storage, compute and residency. In the customer-controlled models, residency follows the customer's infrastructure choices, and a platform vendor neither selects nor guarantees it.*

The table rows are not ranked. For a given study, the appropriate model depends on who must be able to answer the residency question to a regulator, funder or ethics committee — and on whether the data should stay under the study team's direct control at all.

## What to record

Whichever model is used, the data-management record should state where primary data, derived data, indexes and backups are stored, in which jurisdictions, and who can move them. Funding frameworks ask for roughly this: the NIH Genomic Data Sharing Policy requires controlled-access storage and explicit management of where human genomic data resides and how it is shared [3], and the GA4GH Framework treats responsibility as an attribute of the data controller rather than of the software used [4]. Two further points are worth writing down: residency of compute and residency of storage are separate answers, and a delete step is part of the residency story — the ability to remove copies, including backups, when a dataset is withdrawn.

:::info
**Handling sensitive genomic data?** Omicslab supports private and self-hosted deployments. [Contact us](/contact) to discuss scope.
:::

## References

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Chapter V — Transfers of personal data to third countries. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Government of Vietnam (2023). Decree No. 13/2023/ND-CP on the protection of personal data. [Van Ban PHP](https://lawnet.vn/en/vb/Decree-13-2023-ND-CP-protection-personal-data-7F15A.html)
- US National Institutes of Health (2024). NIH Genomic Data Sharing Policy (NOT-OD-24-012). [NIH Guide](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-24-012.html)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Cover image: [Blue Marble Eastern Hemisphere](https://commons.wikimedia.org/wiki/File:Blue_Marble_Eastern_Hemisphere.jpg) — NASA images by Reto Stöckli, Wikimedia Commons, Public domain
