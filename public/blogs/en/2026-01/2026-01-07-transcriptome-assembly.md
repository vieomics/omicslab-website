---
slug: transcriptome-assembly
title: "Transcriptome assembly without a reference"
description: "De novo transcriptome assembly for non-model crops: how Trinity builds transcripts from reads, what k-mer and coverage choices change, and how to evaluate an assembly when no reference genome exists to compare against."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/transcriptome-assembly-cover.jpg
---

:::info
When a species has no reference genome — many minor crops, wild relatives and other non-model organisms fall here — RNA-seq reads can still be assembled into a transcriptome. Trinity, published by Grabherr et al. in 2011, made this routine: reads are grouped by k-mer, assembled per group, and transcripts are reconstructed from paired-end overlap. What the method delivers is a set of contigs that correspond to expressed transcripts, without chromosome positions and without a direct measure of how complete the result is. This note covers the decisions that shape that outcome.
:::

## What the assembly decides before you look at output

De novo assembly reconstructs transcripts from read overlap alone, so its quality is decided by the reads themselves: tissue selection determines which genes appear at all, depth determines how much of each transcript is recoverable, and library quality sets the accuracy of the overlap evidence. A mixed-tissue pool — root, leaf, flower, fruit in the same run — is usually the point, because no single tissue expresses more than a fraction of the transcriptome. Reads that are sequenced but poorly trimmed carry more errors into the graph than the assembler can correct downstream.

Pooled tissues and an assembler run at default parameters are still how this is done where no genome exists. Cui and colleagues generated what they describe as the first transcriptome dataset for *Camellia cucphuongensis*, a golden camellia known from Cuc Phuong National Park (Ninh Binh Province) and from Tan Lac and Lac Thuy districts (Phu Tho Province), Vietnam: leaf, stem and root RNA from four wild individuals collected in Cuc Phuong National Park were pooled before library preparation on a HiSeq 4000, Trinity 2.8.5 at default parameters produced 1,731,255 contigs with a contig N50 of 155 bp, and clustering with TGICL reduced these to 118,552 unigenes with an N50 of 683 bp (Cui et al., 2026). What that study then uses is the annotation and the marker set drawn from the unigenes, not the contiguity of the assembly.

## The graph, k-mers and coverage

| Choice | What it changes | Trade-off |
|---|---|---|
| Read trimming and error correction | Number of spurious tips and bubbles in the graph | Aggressive trimming can drop low-abundance isoforms |
| In silico normalisation | Memory use and runtime | Down-samples the most highly expressed transcripts |
| Isoform reconstruction | Number of reported isoforms per locus | Isoform calls are the least stable part of the output |
| Clustering of isoforms | How "genes" are counted downstream | Over- and under-clustering both distort count tables |

*Table 1 — Assembly choices, and what each one changes in the output.*

The de Bruijn graph framework that underlies Trinity is shared with genome assemblers, as Compeau, Pevzner and Tesler summarise: reads are decomposed into k-mers, and transcripts are read out of paths through the graph. Trinity's Inchworm, Chrysalis and Butterfly modules handle this in sequence, and its in silico normalisation step is what makes deep RNA-seq libraries tractable on ordinary hardware. Oases extended the same idea to multiple samples, keeping isoforms from different conditions in one assembly — a behaviour that matters for datasets where expression varies across tissues.

## Evaluating an assembly without a reference

Without a reference there is no direct completeness measure, so assessment falls on proxies. TransRate scores an assembly from the evidence in the reads themselves — how well reads align back, how contiguously, and with what structural consistency — and is designed for exactly the reference-free setting. Mapping rates back to the assembled transcripts, comparing the set against proteins of related species, and checking for bacterial contamination each answer part of the question; none answers all of it. In practice the mapping rate and the distribution of transcript lengths are the two numbers that catch most problems early.

Read length moves those same numbers. Yan et al. benchmarked three long-read de novo assemblers (RATTLE, RNA-Bloom2, isONform) against Trinity run on matched short-read data where it existed, with a reference-guided pipeline used to define truth, over simulated ONT reads, human PCR-cDNA at three depths with sequin spike-ins, human direct RNA, PacBio single-cell data and ONT PCR-cDNA from pea (*Pisum sativum*). They report that long reads generate longer assembled transcripts than short reads in reference-free analysis, that limitations remain compared with the reference-guided approach, and that the assembled sets still carry novel-isoform and novel-gene fractions when scored against the references used as truth (Yan et al., 2026).

![Two rows of assembly metrics from a benchmark: the number of genes and transcripts each assembly reports, with transcripts split into annotated, matched-transcript, novel-isoform and novel-gene categories, and below it the distribution of assembled transcript lengths, for the same five pipelines across six datasets](./imgs/transcriptome-assembly-metrics-yan2026.jpg)

*Figure 1 — Assembled gene and transcript counts by category (top row) and the length distribution of the assembled transcripts (bottom row), for the reference-guided pipeline (bambu), the long-read de novo assemblers (rattle, rnabloom2, isonform) and the short-read assembler trinity, over the six datasets of the benchmark: simulated ONT, human PCR-cDNA with sequin spike-ins, human PCR-cDNA at 12, 30 and 60 million reads, human direct RNA, PacBio single-cell and pea (*Pisum sativum*). Panels A and B of [Figure 3 from Yan et al. (2026), *Genome Biology* 27:102](https://doi.org/10.1186/s13059-026-04001-5), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); image via [PMC13020369](https://pmc.ncbi.nlm.nih.gov/articles/PMC13020369/figure/Fig3/), cropped to the upper two panels and resized to 1300 px wide.*

## Isoforms, redundancy and downstream use

Assembled transcriptomes typically contain more contigs than real genes: paralogous transcripts assemble separately, and genuine isoforms are hard to distinguish from assembly artefacts. Smith-Unna et al. document how metric values respond to both, and how an assembly can look contiguous while carrying fragmented or duplicated isoforms. Downstream, the practical consequence is that differential expression should be computed on a defensible gene-level grouping, and that a longer isoform set is not automatically a better one. The assembly is a starting artefact, and its limitations follow the analysis into expression quantification.

:::info
**Have your own data?** Omicslab runs plant and agricultural genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Grabherr et al. (2011), *Nature Biotechnology* — [doi:10.1038/nbt.1883](https://doi.org/10.1038/nbt.1883)
- Schulz et al. (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts094](https://doi.org/10.1093/bioinformatics/bts094)
- Compeau, Pevzner & Tesler (2011), *Nature Biotechnology* — [doi:10.1038/nbt.2023](https://doi.org/10.1038/nbt.2023)
- Smith-Unna et al. (2016), *Genome Research* — [doi:10.1101/gr.196469.115](https://doi.org/10.1101/gr.196469.115)
- Yan et al. (2026), *Genome Biology* — [doi:10.1186/s13059-026-04001-5](https://doi.org/10.1186/s13059-026-04001-5)
- Cui et al. (2026), *Biodiversity Data Journal* — [doi:10.3897/bdj.14.e186683](https://doi.org/10.3897/bdj.14.e186683)
