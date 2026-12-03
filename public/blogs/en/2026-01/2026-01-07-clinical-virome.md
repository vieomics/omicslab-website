---
slug: clinical-virome
title: "The clinical virome: what sequencing adds"
description: "Sequencing a clinical sample without a virus-specific target reveals the viruses present, including bacteriophages and expected asymptomatic residents, alongside anything unexpected. We describe how virome data are produced and how far a finding can be read."
tags: [viral-genomics, clinical-metagenomics, article]
authors: [vieomics]
image: ./imgs/clinical-virome-cover.jpg
---

:::info
The virome is the collection of viruses associated with a sample — from a surface swab to a tissue specimen. Sequencing it without a virus-specific assay turns the question from "is this virus here?" into "what is here?", which is useful when the pathogen is unknown, and noisy when most of what is found was expected all along. This post describes how virome sequencing is done and what its findings do and do not establish.
:::

## What a virome sample contains

Virome sequencing regularly detects viruses that have nothing to do with disease. Bacteriophages track the bacterial community of the sample, plant-associated viruses reflect diet, and common asymptomatic residents appear in people without symptoms. Reviews of the human virome describe this expected component as a normal part of the picture, assembled over time and shaped by host interactions [1]. Against that background, a disease-relevant finding is usually a virus that is present at a high relative abundance in a diseased sample and absent or rare in matched controls — a pattern that needs more than one sample to establish.

## How the data are produced

Typical processing removes host cells and nucleic acids to enrich the viral fraction, then sequences RNA and DNA virus genomes, either through unbiased metagenomic sequencing or through a capture step. Because the viral part can be a small share of the reads, depth and the choice of depletion method strongly affect what is recoverable. Clinical metagenomic next-generation sequencing has become a defined method with its own literature on performance and reporting [2]; its sensitivity depends on the specimen type, the agent's load and the control material run alongside.

## From detection to interpretation

A sequence classification is a starting point. Metagenomic sequencing can identify an unexpected agent in a sample where standard assays were negative, and case reports of diagnoses made this way are what drew clinical attention to the method [3]. But the reading has to be earned: sequence presence does not establish causation, viability or the meaning of a low-level finding. We treat virome results as hypotheses for the clinician holding the patient's context — findings that are confirmed with a directed assay, interpreted against controls, and reported with the caveats of the method. The same caution applies in the other direction: an absent sequence does not exclude an agent whose load fell below what the specimen and protocol could recover.

| Finding | Reasonable reading |
|---|---|
| A virus at high relative abundance, absent in controls | A candidate worth directed confirmation |
| Phage or plant virus reads only | Expected environmental or dietary component |
| Low-level hits to a known pathogen | Inconclusive; check controls and depth |
| No viral reads | Negative within the recovery limits of the method |

*Table 1 — How we read the common categories of virome sequencing output.*

## On the platform

nf-core/viralrecon supports variant calling and assembly for viral sequencing data, including metagenomic virus samples, and fits the case where one viral genome dominates a specimen [4]. On Omicslab it runs as an analysis job on private datasets with reference and parameter versions recorded with the results.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Liang G, Bushman FD. The human virome: assembly, composition and host interactions. *Nat Rev Microbiol.* 2021;19(8):514–527. [doi:10.1038/s41579-021-00536-5](https://doi.org/10.1038/s41579-021-00536-5)
- Gu W, Miller S, Chiu CY. Clinical Metagenomic Next-Generation Sequencing for Pathogen Detection. *Annu Rev Pathol.* 2019;14(1):319–338. [doi:10.1146/annurev-pathmechdis-012418-012751](https://doi.org/10.1146/annurev-pathmechdis-012418-012751)
- Chiu CY, Miller SA. Clinical metagenomics. *Nat Rev Genet.* 2019;20(6):341–355. [doi:10.1038/s41576-019-0113-7](https://doi.org/10.1038/s41576-019-0113-7)
- `nf-core/viralrecon`: [https://nf-co.re/viralrecon](https://nf-co.re/viralrecon)
