---
slug: gdpr-genomics
title: "GDPR and genomic data: what counts as special category data"
description: "Under the GDPR, genetic data is treated as a special category of personal data with its own definition and handling rules. This post walks through the definitions and articles that matter for sequencing data, what they mean in practice for research processing, and where re-identification research informed the debate."
tags: [data-governance, gdpr, article]
authors: [vieomics]
image: ./imgs/gdpr-genomics-cover.jpg
---

:::info
The GDPR regulates personal data in general, but it singles out a small set of categories — including genetic data and biometric data — for stricter treatment. For teams working with human sequencing data in or with the EU, a handful of definitions and articles do most of the work: what counts as genetic data, why the processing is prohibited by default, which research derogations exist, and how cross-border transfers add a second layer. This post walks through those provisions and their practical consequences for sequencing workloads. It is a technical overview and not legal advice; dataset-specific obligations should be confirmed with qualified counsel.
:::

## The definition that starts everything

Article 4(15) defines genetic data as "personal data relating to the inherited or acquired genetic characteristics of a natural person which give unique information about the physiology or the health of that natural person", obtained from a biological sample, in particular through DNA analysis [1]. Three features of that definition matter for practice. It does not require identification — data relating to a person qualifies even if the file carries only a sample code. It covers acquired as well as inherited characteristics. And it is grounded in the analysis method rather than the file format, so raw reads, VCF files and derived reports about a person's genetic characteristics all fall inside it.

Genetic data then appears in Article 9(1) as one of the special categories of personal data whose processing is prohibited by default [1]. What is legal is not an outright ban lifted by nothing, but a set of enumerated exceptions.

## The research exception and its conditions

Article 9(2)(j) allows processing for scientific research under conditions set by Union or Member State law, and it links that permission to Article 89: safeguards that minimise the risk of identification, such as pseudonymisation to the extent possible [1]. In practice, for a sequencing project this translates into the questions a data protection officer will ask — which identifiers remain attached, who can re-link them, whether consent covers the purpose, and what happens to samples and data when the study ends.

Two points from the re-identification literature inform why those safeguards are taken seriously. Homer and colleagues showed in 2008 that an individual's presence in a dataset could be detected from aggregate summary statistics alone [2]; Erlich and Narayanan later catalogued how metadata, genealogy databases and summary data each provide routes back to individuals [3]. None of this work showed that pseudonymised genomes are easily named in every setting, but it did show that "no name attached" is not the same as "not personal data".

## What the framework does not settle

The GDPR is a framework, not a genome-specific protocol. It does not say which pipeline settings make a VCF pseudonymous, how long sequencing data may be kept, or whether a given cohort qualifies for a particular Member State's research regime — those come from national law, ethics committees and study-specific agreements. The international GA4GH Framework for Responsible Sharing of Genomic and Health-Related Data sets out principles in the same direction — accountability, transparency, privacy and security — as a non-binding overlay that institutional policies can adopt [4]. Teams typically end up documenting: legal basis, consent scope, pseudonymisation approach, storage location, access controls, retention and the transfer mechanism where data leaves the EU.

## Where the articles sit for a sequencing dataset

| Provision | What it says | Practical consequence |
|---|---|---|
| Art. 4(15) | Defines genetic data, no identification required | Sample-coded FASTQ/BAM/VCF remain personal data |
| Art. 9(1) | Prohibits processing special categories by default | Needs a legal route before analysis starts |
| Art. 9(2)(j) + Art. 89 | Research exception with safeguards | Pseudonymise where possible; document it |
| Art. 5 | Data minimisation, storage limitation | Sequence data kept beyond the study needs a recorded justification |
| Chapter V (Arts 44–49) | Cross-border transfer conditions | Transfers out of the EU need a transfer mechanism |

*Table 1 — GDPR provisions most often engaged by human sequencing datasets, and what each means operationally.*

:::info
**Handling sensitive genomic data?** Omicslab supports private and self-hosted deployments. [Contact us](/contact) to discuss scope.
:::

## References

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 4(15), 9, 89 and Chapter V. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Homer N, Szelinger S, Redman M, et al. (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- Erlich Y, Narayanan A (2014). Routes for breaching and protecting genetic privacy. *Nature Reviews Genetics*, 15(6), 409–421. [doi:10.1038/nrg3723](https://doi.org/10.1038/nrg3723)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Cover image: [Flag of Europe](https://commons.wikimedia.org/wiki/File:Flag_of_Europe.svg) — Wikimedia Commons, Public domain
