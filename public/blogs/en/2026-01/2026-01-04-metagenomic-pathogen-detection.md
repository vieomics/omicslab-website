---
slug: metagenomic-pathogen-detection
title: "Detecting pathogens with metagenomics"
description: "Metagenomic sequencing can find known and unexpected pathogens in one pass, but a detection is a sequence-similarity statement before it is anything else. We describe how read-based and assembly-based detection work and how we weigh a result."
tags: [viral-genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenomic-pathogen-detection-cover.jpg
---

:::info
Metagenomic sequencing sequences everything in a sample and asks afterwards what is there, so it can detect pathogens that were never targeted. This post describes the two main routes — read-based classification and assembly-based reconstruction — and the checks we apply before treating a report as a detection rather than an artefact.
:::

## Read-based detection

The first pass is usually taxonomic classification of reads against a database: tools such as Kraken 2 or Centrifuge assign each read to a taxon, and coverage of a pathogen's genome is summarised as counts. The result depends heavily on the database, its size and its contents, so the database version belongs with the output. Spurious hits are common: low-complexity regions, conserved genes and mislabelled reference sequences all produce reads that classify plausibly but mean little. A single read or a handful of reads assigned to a genus is a hint, not a detection.

## From reads to genomes

Where reads are abundant enough, assembly can reconstruct contigs and, with sufficient coverage, near-complete genomes or metagenome-assembled genomes (MAGs). Binning tools such as MetaBAT 2 group assembled contigs into genomes by coverage and composition [1], and workflows such as metaWRAP combine binning, refinement and assessment steps [2]. How well the software reproduces truth is not an open question but a benchmarked one — the CAMI evaluation measured assembly, binning and profiling tools against simulated and real communities with known composition [3]. Going from reads to a genome changes the kind of evidence: a reconstructed genome lets us check genes, mutations and completeness in ways read counts cannot.

## Weighing a detection

We treat a metagenomic detection as stronger when several independent signals agree: reads that map across most of a genome rather than one locus, coverage that is consistent with a real organism rather than contamination, and presence in the corresponding negative control at much lower levels. Taxonomic assignment does not by itself say anything about viability, abundance relative to load, or relevance to the clinical question. Those interpretations need separate evidence — a quantitative assay, culture, or clinical context — and sequencing does not replace them.

| Signal | Reasonable reading |
|---|---|
| Reads distributed over most of a genome | A plausible detection of that organism |
| A few reads on one locus | A hint; check the database and the region |
| Present at equal levels in the negative control | Probably contamination or reagent-associated |
| Assembled genome with uniform coverage | Strong sequence evidence; biology still needs other assays |

*Table 1 — How we read the common categories of metagenomic detection output.*

## On the platform

nf-core/mag covers this second route — host read filtering, assembly, binning and genome refinement — for metagenomic samples [4]. On Omicslab it runs as an analysis job on private datasets, with the database versions recorded alongside the results so that a detection can be traced to what was actually searched.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Kang DD, Li F, Kirton E, et al. MetaBAT 2: an adaptive binning algorithm for robust and efficient genome reconstruction from metagenome assemblies. *PeerJ.* 2019;7:e7359. [doi:10.7717/peerj.7359](https://doi.org/10.7717/peerj.7359)
- Uritskiy GV, DiRuggiero J, Taylor J. MetaWRAP — a flexible pipeline for genome-resolved metagenomic data analysis. *Microbiome.* 2018;6(1):158. [doi:10.1186/s40168-018-0541-1](https://doi.org/10.1186/s40168-018-0541-1)
- Sczyrba A, Hofmann P, Belmann P, et al. Critical Assessment of Metagenome Interpretation — a benchmark of metagenomics software. *Nat Methods.* 2017;14(11):1063–1071. [doi:10.1038/nmeth.4458](https://doi.org/10.1038/nmeth.4458)
- Chiu CY, Miller SA. Clinical metagenomics. *Nat Rev Genet.* 2019;20(6):341–355. [doi:10.1038/s41576-019-0113-7](https://doi.org/10.1038/s41576-019-0113-7)
- `nf-core/mag`: [https://nf-co.re/mag](https://nf-co.re/mag)
