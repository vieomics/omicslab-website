---
slug: long-read-rnaseq
title: "Long-read RNA-seq: isoform questions the reads can support"
description: "Nanopore reads span complete transcripts, so a read can be assigned to a full-length structure instead of an exon. What that changes in the question, the analysis and the limits of the data."
authors: [vieomics]
tags: [sequencing, genomics, article]
image: ./imgs/long-read-rnaseq-cover.jpg
---

:::info
Short-read RNA-seq counts genes reliably but rarely resolves which isoform produced a transcript. Nanopore sequencing reads through complete transcripts, so a read can be assigned to a full-length structure — including junctions, retained introns and alternative ends. That moves the question from how much of this gene is present to which isoform is present, and whether it was annotated. The trade is throughput and per-read accuracy, and both shape what the data can support.
:::

## What short reads leave unresolved

A 100–150 bp read from a 3′ library identifies a gene and, with care, an annotated transcript. It does not span the junctions that separate isoforms sharing most of their exons. Quantification therefore distributes ambiguous fragments across known models, which works when the annotation is complete and less well for a novel combination of exons (Stark et al., 2019). Figure 1 shows where a long read changes that: reads that cross several junctions are grouped by the junctions they share and collapsed into isoform models, with annotated and short-read introns used to correct the splice sites (Tang et al., 2020).

![Long nanopore reads aligned across several junctions grouped and collapsed into full-length isoform models](./imgs/long-read-full-length-isoforms.png)

*Figure 1 — From long reads to isoform models. Reads aligned to the genome are corrected at splice junctions, grouped by the junctions they share, and collapsed into isoform structures; the first-pass set is then filtered by coverage to give the high-confidence transcript reference used for the downstream comparisons (b). Each grey bar is one long read, and the gaps within a bar are introns the read crosses, so the junctions that separate isoforms are observed within single reads rather than inferred from pairs of short fragments. The annotated and short-read introns on the right are the references used to correct the junctions. From panel b of Fig. 1 in [Tang et al. (2020), *Nature Communications* 11:1438](https://doi.org/10.1038/s41467-020-15171-6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cropped to that panel. Panel a includes an instrument image that the article states is not covered by its CC BY licence, so it is excluded; no other changes.*

## How Nanopore RNA sequencing works

cDNA libraries reverse-transcribe the RNA and amplify it, and they reach full-length coverage with a moderate error rate. Direct RNA libraries sequence the native poly(A) transcript, which removes reverse-transcription bias and retains base modifications such as m6A, at the cost of lower throughput (Workman et al., 2019). A comparison of native RNA and cDNA on the same material recovered known transcripts from both, with different sensitivity for low-abundance and short transcripts (Soneson et al., 2019).

## What changes in the analysis

Long reads need splice-aware alignment, and the aligner must tolerate indels rather than mismatches alone. From there, transcript discovery and quantification are usually run together, because a novel isoform has to be assembled before it can be counted. The output should be read as two products: known isoforms, which can be compared with short-read estimates, and novel models, which are hypotheses. In a leukaemia dataset, full-length reads showed that a splicing-factor mutation was accompanied by retained introns that short reads had not resolved (Tang et al., 2020).

| Library | What it reads | Main cost |
|---|---|---|
| cDNA | Reverse-transcribed transcripts, amplified | PCR duplicates and conversion bias |
| Direct RNA | Native poly(A) RNA, including modifications | Lower throughput per run |

*Table 1 — Two Nanopore RNA library types and what limits each.*

## Where the limits are

Isoform-level coverage is uneven: a transcript present at a few copies per cell may be supported by a handful of reads — enough to detect it, not enough to quantify it. Length also biases capture, so a long transcript is under-represented relative to its abundance. Comparisons between conditions inherit all of this, and a change in isoform ratio is easier to defend than a change in absolute isoform count.

## On the platform

For samples that also have short reads, the bulk arm runs as `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)), which provides the gene-level quantification to compare against. Long-read transcriptomes run as `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), covering quality control, splice-aware alignment and transcript-level output for Nanopore data.

:::info
**Have your own data?** Omicslab runs RNA-seq analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Workman, R. E. et al. (2019). Nanopore native RNA sequencing of a human poly(A) transcriptome. *Nature Methods*, 16, 1297–1305. https://doi.org/10.1038/s41592-019-0617-2
2. Soneson, C. et al. (2019). A comprehensive examination of Nanopore native RNA sequencing for characterization of complex transcriptomes. *Nature Communications*, 10, 3359. https://doi.org/10.1038/s41467-019-11272-z
3. Tang, A. D. et al. (2020). Full-length transcript characterization of SF3B1 mutation in chronic lymphocytic leukemia reveals downregulation of retained introns. *Nature Communications*, 11, 1438. https://doi.org/10.1038/s41467-020-15171-6
4. Stark, R., Grzelak, M. & Hadfield, J. (2019). RNA sequencing: the teenage years. *Nature Reviews Genetics*, 20, 631–656. https://doi.org/10.1038/s41576-019-0150-2

- Cover image: [Oxford Nanopore Technologies Mk1c](https://commons.wikimedia.org/wiki/File:Oxford_Nanopore_Technologies_Mk1c.jpg) — Rojoxiii, Wikimedia Commons, CC0
