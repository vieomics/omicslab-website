---
slug: amr-gene-detection
title: "Detecting antimicrobial resistance genes from assembled genomes"
description: "AMRFinderPlus and similar tools compare a genome with curated resistance databases. This post covers how a call is made, why a detected gene is not a phenotype, and when a call is validated at read level."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/amr-gene-detection-cover.jpg
---

:::info
AMR gene detection tools compare predicted proteins or contigs with curated resistance databases. They are fast and useful for surveillance, but a detected gene is a statement about sequence similarity, not about the minimum inhibitory concentration of the isolate. This post describes how the search works and the situations in which a call is validated.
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

*Table 1 — How the common categories of AMR search result are read.*

## What a gene search does not show

Gene presence does not capture expression, porin loss, efflux regulation or novel alleles below the reporting threshold. It also does not show whether a gene is on a plasmid or in the chromosome, which matters for the risk of transfer; that question needs a separate plasmid analysis. Where a susceptibility result is available, it is compared with the genotype, and a disagreement is reported as a finding rather than smoothed over.

## Practice

Fourteen search hits against a small resistance table are filtered at 90% identity and 80% coverage, then reduced to one call per gene.

![Workflow: assembled contigs searched against an AMR database, hits filtered by identity and coverage, one call reported per gene](./imgs/amr-detection-workflow.svg)

*Figure — Every step from contigs to a reported call removes hits for a different reason, and the reason belongs with the result.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run amr
```

Expected output:

```text
gene         contig     identity  coverage  intrinsic
-----------  ---------  --------  --------  ---------
blaTEM-1     contig_1   100.0     98        no
blaCTX-M-15  contig_2   97.5      96        no
tet(W)       contig_5   93.0      88        no
vanA         contig_7   99.8      95        no
ampC         contig_8   99.0      100       yes
mcr-1        contig_10  98.6      93        no
msrA         contig_11  94.4      90        no

rejected_gene  reason
-------------  ------------------
blaOXA-1       identity 72.4 < 90
tet(A)         coverage 62 < 80
mecA           identity 88.9 < 90
sul1           coverage 45 < 80
qnrS1          coverage 79 < 80
fosA           identity 84 < 90

summary: 14 raw hits -> 8 pass thresholds -> 7 reported (1 duplicate removed)
intrinsic, expected in this species: ampC
```

- Six hits fail a threshold, three on identity and three on coverage, which is why both numbers are recorded for every hit.
- `blaTEM-1` is found on two contigs and reported once, from the contig with 100% identity; without that step the gene count would be inflated by an assembly artefact.
- `ampC` clears both thresholds and is still flagged intrinsic: a perfect hit is not automatically evidence of acquired resistance.
- The thresholds are the defaults of this example. A real result reports them together with the database version, because a different cut-off changes which genes appear.

Full example: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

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
