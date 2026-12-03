---
slug: amr-gene-detection
title: "Detecting antimicrobial resistance genes from assembled genomes"
description: "AMRFinderPlus and similar tools compare a genome with curated resistance databases. This post covers how a call is made, why a detected gene is not a phenotype, and when we validate at read level."
tags: [bacterial-genomics, antimicrobial-resistance, functional-annotation, article]
authors: [vieomics]
image: ./imgs/amr-gene-detection-cover.jpg
---

:::info
AMR gene detection tools compare predicted proteins or contigs with curated resistance databases. They are fast and useful for surveillance, but a detected gene is a statement about sequence similarity, not about the minimum inhibitory concentration of the isolate. This post describes how the search works and the situations in which we validate a call.
:::

## What these tools search

AMRFinderPlus searches the NCBI Reference Gene Catalog and also reports selected point mutations, with curated thresholds for identity and coverage. ResFinder 4.0 maps acquired genes and chromosomal mutations to predicted resistance phenotypes. CARD and RGI form another widely used resource. The databases differ in scope and curation, so the tool name alone does not identify what was searched; the database version belongs in the result.

## Reading a call

A full-length hit at high identity is reasonably interpreted as a gene with the annotated function. A partial hit at a contig end is not: the gene may be complete in the genome and broken by assembly. Internal stop codons and frameshifts suggest a pseudogene, although short-read errors can produce the same pattern. Intrinsic genes, such as chromosomal *ampC* in some species, are expected findings and should not be reported as acquired resistance.

| Call | Reasonable reading |
|---|---|
| Full-length, high identity | Likely a functional resistance gene |
| Partial, at a contig boundary | Inconclusive; check the reads |
| Intrinsic species gene | Expected, not evidence of acquisition |

*Table 1 — How we read the common categories of AMR search result.*

## What a gene search does not show

Gene presence does not capture expression, porin loss, efflux regulation or novel alleles below the reporting threshold. It also does not show whether a gene is on a plasmid or in the chromosome, which matters for the risk of transfer; that question needs a separate plasmid analysis. Where a susceptibility result is available, we compare it with the genotype, and a disagreement is reported as a finding rather than smoothed over.

## On the platform

AMR screening, together with virulence factors and biosynthetic gene clusters, can be run with [nf-core/funcscan](https://nf-co.re/funcscan). On Omicslab the workflow runs as an analysis job, and the database version is kept with the hits so that a result can be reproduced later.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Feldgarden M, Brover V, Gonzalez-Escalona N, et al. AMRFinderPlus and the Reference Gene Catalog facilitate examination of the genomic links among antimicrobial resistance, stress response, and virulence. *Sci Rep.* 2021;11(1):12728. [doi:10.1038/s41598-021-91456-0](https://doi.org/10.1038/s41598-021-91456-0)
- Bortolaia V, Kaas RS, Ruppe E, et al. ResFinder 4.0 for predictions of phenotypes from genotypes. *J Antimicrob Chemother.* 2020;75(12):3491–3500. [doi:10.1093/jac/dkaa345](https://doi.org/10.1093/jac/dkaa345)
- Alcock BP, Huynh W, Chalil R, et al. CARD 2023: expanded curation, support for machine learning, and resistome prediction at the Comprehensive Antibiotic Resistance Database. *Nucleic Acids Res.* 2023;51(D1):D690–D699. [doi:10.1093/nar/gkac920](https://doi.org/10.1093/nar/gkac920)
- `nf-core/funcscan`: [https://nf-co.re/funcscan](https://nf-co.re/funcscan)
