---
slug: genomic-data-privacy
title: "Genomic data privacy: what identifies a person"
description: "A genome is personal data even before a name is attached to it. This post reviews which parts of a dataset can link sequence data back to an individual, what re-identification studies have demonstrated, and which identifiers matter when sequencing data is shared, and which deployment fits which data."
tags: [data-governance, article]
authors: [vieomics]
image: ./imgs/genomic-data-privacy-cover.jpg
---

:::info
A genome sequence does not carry a name, and yet it behaves like an identifier. Regulatory texts treat it that way — the GDPR defines "genetic data" as personal data relating to inherited characteristics — and a series of re-identification studies has shown how sequence data can be traced back to individuals from surprisingly little context. This post reviews what in a sequencing dataset can identify a person, how those identifications have been demonstrated, and which parts of a data release carry most of the risk. It is written as a technical overview, not as legal advice.
:::

## Why a genome is an identifier

A genome is shared, but not evenly. Relatives share large fractions of their variation, so a profile placed in a dataset identifies not only its donor but also family members who never consented. A genome also lasts: unlike a leaked password or a credit card number, it cannot be replaced, so any disclosure is effectively permanent. These two properties — partial sharing and irreversibility — are why privacy frameworks single out genetic data rather than treating it as ordinary research data.

In everyday practice the identification risk does not usually come from the sequence itself. It comes from the metadata attached to it: names, dates of birth, sample codes, collection sites, disease status, and the folder structure that ties files together.

## What has been demonstrated

The concern is not theoretical. Homer and colleagues showed in 2008 that a person's presence in a large genome-wide dataset could be detected from summary statistics alone, using only a genotyping chip of that person's DNA — a result that led NIH to restrict access to aggregate genotype data [1]. Gymrek and colleagues later recovered surnames from short tandem repeats in publicly posted genomes by cross-referencing a recreational genealogy database, then combined the surname with age and state to identify individuals [2]. Erlich and Narayanan surveyed these routes and concluded that several apparently innocuous release formats — summary statistics, metadata, and raw reads — each carry re-identification pathways [3].

These studies were performed on datasets and under assumptions specific to each paper; their reach varies. But together they establish the pattern that matters for data management: identifiers accumulate around the sequence, and removing one layer rarely removes the risk.

## Where identifiers actually sit

| Element | Example | Why it matters |
|---|---|---|
| Direct identifiers | Name, national ID number, email | Remove before any sharing; presence makes the dataset personal data outright |
| Quasi-identifiers | Date of birth, postcode, collection date | Combinations are unique in most cohorts even when each field is coarse |
| Sample-level codes | Sample ID, subject code, plate and well position | Codes used consistently across files can be re-linked with auxiliary knowledge |
| Clinical metadata | Phenotype, diagnosis, family relationships | Small strata (one affected sibling pair) narrow candidate sets quickly |
| Derived outputs | Allele frequencies, summary statistics, QC plots | Aggregate results have been enough to detect an individual's presence [1] |

*Table 1 — Elements of a genomics dataset that can link sequence data to a person, with the mechanism for each.*

The table suggests a practical division of labour: direct identifiers are a deletion problem, quasi-identifiers and metadata are a study-design problem, and derived outputs are a disclosure-control problem. Treating all three with the same rule tends to produce either datasets too coarse to be useful or releases more permissive than intended.

## What control regimes expect

The GDPR's definition of genetic data — personal data relating to the inherited or acquired genetic characteristics of a natural person — places all of the elements above inside the protected category, whether or not a name is present [4]. For teams working with human sequencing data, the operational consequences are consistent across frameworks: minimise what is attached to the sequence, keep sample codes separated from identity wherever the study design allows, restrict who can join auxiliary tables back onto sample codes, and record those decisions in the data-management plan. None of these steps makes the data anonymous in a formal sense; the realistic goal is to keep the re-identification pathways — those demonstrated in the literature and the ones specific to a given cohort — difficult and auditable.

## Where the analysis runs

The identifiers above decide not only which fields to strip, but which deployment is appropriate for the data.

**The public platform is for research and non-human data.** Microorganisms, plants, animals and environmental samples, simulated or benchmark data, and lawfully published or properly de-identified public datasets can be analysed there. Sensitive personal data — in particular human genomic or health data of individuals in Vietnam — is out of scope and should not be uploaded. That boundary is a condition of use, not a setting that can be switched off.

**Sensitive data is handled in a self-hosted deployment.** An organisation that needs to analyse human genomic or health data registers first as an organisation; the Omicslab team then assists, within the agreed scope, with the organisation's deployment on its own infrastructure. The platform is the management layer, the organisation performs the deployment, operates it and holds the data, and no data are transmitted from that deployment to Omicslab automatically. The organisation may choose to provide specific logs or diagnostics, or authorise access for support, and the contract sets out what that covers. Where Omicslab staff access servers or view data to operate or troubleshoot the platform, they may act as a processor for that data; a label in a contract does not decide the legal role.

**OMX-1 is the air-gapped local option.** It is an in-house product: a local platform with HPC and workstation hardware, deployed on site and isolated from public networks. Its interface is visual — samples are added and runs started by drag and drop — so a laboratory technician can operate it much as they operate the wet-lab instruments they already know, without writing code. Isolation removes the network path; it does not remove the need for access control, backups and audit logs inside the laboratory, which remain with the organisation.

:::info
**Handling sensitive genomic data?** Organisations register first; the Omicslab team then assists, within the agreed scope, with a self-hosted deployment of the platform on the organisation's own infrastructure. [Contact us](/contact) to discuss scope.
:::

## References

- Homer N, Szelinger S, Redman M, et al. (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- Gymrek M, McGuire AL, Golan D, Halperin E, Erlich Y (2013). Identifying personal genomes by surname inference. *Science*, 339(6117), 321–324. [doi:10.1126/science.1229566](https://doi.org/10.1126/science.1229566)
- Erlich Y, Narayanan A (2014). Routes for breaching and protecting genetic privacy. *Nature Reviews Genetics*, 15(6), 409–421. [doi:10.1038/nrg3723](https://doi.org/10.1038/nrg3723)
- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 4(15) and 9. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

- Cover image: [CBP chemist reads a DNA profile](https://commons.wikimedia.org/wiki/File:CBP_chemist_reads_a_DNA_profile.jpg) — James Tourtellotte, U.S. Customs and Border Protection, Wikimedia Commons, Public domain
