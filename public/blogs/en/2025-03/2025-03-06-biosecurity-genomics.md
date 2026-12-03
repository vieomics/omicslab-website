---
slug: biosecurity-genomics
title: "Biosecurity and genomic surveillance"
description: "Pathogen sequencing has become part of outbreak investigation, from the anthrax letters to Ebola and SARS-CoV-2. This post describes what genomic surveillance has contributed to biosecurity and where its inferences stop being certain."
tags: [environmental-genomics, biosecurity, article]
authors: [vieomics]
image: ./imgs/biosecurity-genomics-cover.jpg
---

:::info
Biosecurity covers a set of practices — prevention of theft, misuse and release, surveillance, and response — and genome sequencing now runs through the middle of that set. Sequenced pathogens and sequenced samples have been used to attribute outbreaks to sources, to distinguish introductions from transmission chains, and to monitor variants as they emerge. None of this turns sequencing into proof, and attribution in particular is probabilistic: it depends on sampling density, on the completeness of reference genomes and on how much is known about what has not been sampled. This post describes the published uses and the assumptions behind them.
:::

## What sequencing contributes to an outbreak investigation

A genome is a record of ancestry as well as a diagnostic. In an outbreak, mutations that accumulate as lineages diversify can be read as a tree, and the shape of that tree answers questions that contact tracing alone struggles with: how many times the pathogen entered the area, which introductions seeded transmission, whether a cluster descends from a known case, and whether apparent changes in case numbers reflect changes in the population sampled. The same data support diagnostic design — primers and assays target genome regions — and can flag resistance determinants or lineage changes worth clinical attention.

This use rests on public health practice that predates SARS-CoV-2. Whole-genome sequencing entered routine public-health bacteriology — for salmonella, tuberculosis, and listeria surveillance — in the 2010s, and its investigative uses developed alongside.

## Attribution in practice

The most-cited biosecurity use of genomics remains the investigation of the 2001 anthrax letters. Whole-genome comparison of the Bacillus anthracis isolates identified a molecular signature in the attack material and supported its relationship to a laboratory strain; the analysis narrowed the investigation rather than closing it, and the outcome was later examined critically in the scientific and legal literature as a demonstration of both the value and the limits of microbial forensics.

Later outbreaks refined the methods. During the West African Ebola epidemic, genome sequencing was deployed in the field on portable instruments within weeks of cases, feeding near-real-time phylogenies into the response. Zika sequencing in Brazil identified how the 2015 epidemic spread through the Americas and how long it circulated cryptically before detection. With SARS-CoV-2, dense global sequencing allowed introductions, escape from travel restrictions, and the growth rate of the Alpha lineage to be estimated within weeks of its detection.

| Question | What genomics contributes | What it cannot do alone |
|---|---|---|
| Where did the pathogen come from | Shared ancestry and molecular signatures narrow candidate sources | Not prove a single origin; sampling gaps distort the tree |
| Introduction or onward transmission | Distinguish introductions from clusters descended from them | Dependent on how densely the population was sampled |
| Is a strain changing | Detect mutations and recombinants as they appear | Not infer phenotype without supporting experiments |
| Whose sample is this | Link isolates to lineages and investigations | Attribution carries stated uncertainty, not certainty |

*Table 1 — Genomic evidence enters investigations as one line of support among others, each with stated uncertainty.*

## The inference is probabilistic

Every phylogenetic claim in an outbreak carries the same dependencies. The tree is built from the sequences that were sampled, and unsampled diversity draws false connections between branches: studies during SARS-CoV-2 showed that regions sequencing less frequently appear as sources of lineages that actually pass through them from elsewhere. Homoplasy — the same mutation arising independently — creates artefacts that must be filtered. And background surveillance must be running before the event: attribution by comparison requires reference material from the candidate source, which is exactly what is often missing in the earliest days.

For these reasons, published genomic epidemiology reports include uncertainty in their attribution statements — "consistent with", "most closely related to" — rather than single-source claims. That wording is not hedging for its own sake; it reflects how the inference is built.

## The dual-use context

Genome sequencing is a public technology, and the same data that support surveillance can inform misuse; that tension is a standing subject in biosecurity policy. The response in practice has been at the policy level — screening frameworks for sequence orders, institutional review of gain-of-function work, responsible data-sharing norms — rather than in the analytics of an individual outbreak. Sequencing as an investigative and surveillance tool is documented in the public health literature; the technical detail published there does not exceed what the corresponding outbreak papers describe, and we have deliberately kept this post at that level.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Read TD, Salzberg SL, Pop M, Shumway M, Umayam L, Ioannidis G, et al. Comparative genome sequencing for discovery of novel polymorphisms in Bacillus anthracis. *Science.* 2002;296(5575):2028–2033. [doi:10.1126/science.1071837](https://doi.org/10.1126/science.1071837)
- Quick J, Loman NJ, Duraffour S, Simpson JT, Severi E, Cowley L, et al. Real-time, portable genome sequencing for Ebola surveillance. *Nature.* 2016;530(7589):228–232. [doi:10.1038/nature16996](https://doi.org/10.1038/nature16996)
- Faria NR, Quick J, Claro IM, Thézé J, de Oliveira JG, Lourenço J, et al. Establishment and cryptic transmission of Zika virus in Brazil and the Americas. *Nature.* 2017;546(7658):406–410. [doi:10.1038/nature22401](https://doi.org/10.1038/nature22401)
- Davies NG, Abbott S, Barnard RC, Jarvis CI, Kucharski AJ, Munday JD, et al. Estimated transmissibility and impact of SARS-CoV-2 lineage B.1.1.7 in England. *Science.* 2021;372(6538):eabg3055. [doi:10.1126/science.abg3055](https://doi.org/10.1126/science.abg3055)
- Grubaugh ND, Saraf S, Gangavarapu K, Watts A, Tan AL, Oidtman RJ, et al. Travel surveillance and genomics uncover a hidden Zika outbreak during the waning epidemic. *Cell.* 2019;178(5):1057–1071. [doi:10.1016/j.cell.2019.07.018](https://doi.org/10.1016/j.cell.2019.07.018)
