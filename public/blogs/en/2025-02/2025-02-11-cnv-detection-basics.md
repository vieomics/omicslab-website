---
slug: cnv-detection-basics
title: "Copy-number variants from short reads: signals, callers and limits"
description: "Short-read sequencing infers copy-number variants indirectly, from read depth, read pairs or split reads. This post describes the three signals, the assumptions callers make, and why a copy-number call needs confirmation before it reaches a report."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/cnv-detection-basics-cover.jpg
---

:::info
A copy-number variant (CNV) is a gain or loss of a DNA segment. Short reads do not measure copy number directly; they provide depth, read-pair and split-read signals from which a caller infers it. Each signal has a different resolution and different blind spots, and a call is a hypothesis until confirmed by an orthogonal method.
:::

## What a copy-number variant is

CNVs are usually defined as gains or losses larger than 50 base pairs, although clinical arrays and sequencing pipelines resolve different size ranges. They include deletions, duplications and amplifications, and they can be germline or somatic. A balanced inversion or translocation changes the arrangement of the genome without changing copy number, so depth-based CNV callers do not see it even though it is a structural variant.

In cancer, a region can have the reference total copy number and still be abnormal because one allele is lost and the other gained; total-depth methods cannot distinguish those states without allele fractions.

## Three signals in short-read data

Read depth is the most direct signal: the number of reads aligning to a region is roughly proportional to the number of copies present. After normalisation for GC content ([GC bias](/en/blogs/gc-content-pcr-bias)), mappability and capture efficiency, a deletion appears as a drop and a duplication as a rise. Depth resolution depends on coverage: an exome gives one or a few targets per exon, while WGS gives near-continuous coverage.

Read pairs add a second signal. When the distance between paired reads is larger or smaller than expected, or when their orientation is wrong, the pair may span a deletion, duplication or inversion. Split reads add a third: a read that aligns in two pieces across a breakpoint can locate it at base-pair resolution. Paired-end and split-read callers are therefore better at breakpoints, while depth callers are better at measuring the copy number of a segment.

![Reads aligned to a reference showing read-count, read-pair and split-read signatures for deletions, insertions, inversions and tandem duplications](./imgs/sv-signatures-read-count-pairs-split.jpg)

*Figure — The signatures that short-read signals leave for four classes of structural variant. Rows are a deletion (A), a novel-sequence insertion (B), an inversion (C) and a tandem duplication (D); columns are read count (RC), read pairs (RP), split reads (SR) and de novo assembly (AS). Read count changes the level of a whole segment, while pairs and split reads mark the junction, which is why depth callers measure copy number and pair or split-read callers locate breakpoints. From [Tattini et al. (2015)](https://doi.org/10.3389/fbioe.2015.00092), *Frontiers in Bioengineering and Biotechnology*, CC BY 4.0; file via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Signatures_of_SVs_in_various_detection_methods.jpg).*

| Signal | What it measures | Typical resolution | Main blind spot |
|---|---|---|---|
| Read depth | Copies relative to a reference | Exon or kilobase, depending on design | Balanced events, low purity, low-level mosaicism |
| Read pairs | Distance and orientation of paired reads | Approximate breakpoint | Small events, repeats, low coverage |
| Split reads | Alignment breakpoint | Base-pair, when a read spans it | Needs coverage across the junction |

*Table 1 — The signals used to infer copy-number and structural variants from short reads.*

## Callers and their assumptions

Depth-based callers such as CNVkit model coverage against a reference and are widely used for exome and panels. GATK gCNV builds a cohort-level model of read depth and is intended for germline calling. CNVnator uses depth from WGS. Paired-end and split-read callers such as Delly and Manta detect deletions, duplications, inversions and translocations.

Each caller assumes something about the sample. Germline callers assume a diploid genome and a matched reference; tumour callers need a matched normal or a panel of normals to separate somatic changes from germline and technical noise. Absolute copy number in a tumour also requires purity and ploidy estimates. A caller that reports a log2 ratio has not reported a copy number until those steps are done.

## Where the calls fail

Mappability is the first constraint. Segmental duplications, centromeric repeats and low-complexity sequence attract reads from several loci, making depth and breakpoints unreliable. GC-rich or AT-rich regions are unevenly covered. In exome data, a deletion that removes a single exon may be visible as a depth drop, but a small duplication within an exon often is not, and breakpoints are rarely resolved.

Tumour samples add purity, heterogeneity and ploidy. A subclonal deletion in a sample with 30% tumour content produces a small depth change that may fall below the caller's threshold. FFPE material introduces fragmentation and deamination artefacts that can mimic gains and losses. In plasma, the tumour fraction may be low enough that a CNV is invisible at standard depth.

## Confirming before reporting

Chromosomal microarray remains a first-tier test for developmental delay and congenital anomalies and is a useful orthogonal check for large CNVs. MLPA and quantitative PCR can confirm a specific exon-level deletion or duplication. Long-read sequencing is increasingly used for complex rearrangements and repeat-rich regions.

A report should state the reference assembly, caller and version, coordinates and size, estimated copy number, quality metrics and whether the call was confirmed. Classification follows ACMG/ClinGen technical standards and depends on gene content, inheritance and phenotype. A depth change in a single exon is not sufficient on its own, particularly when the exon is GC-rich or the coverage is low.

## On the platform

`nf-core/sarek` includes CNVkit for depth-based copy-number analysis and Manta or Delly for structural variants, depending on the configuration, so the calls are produced alongside small-variant calling. The pipeline is documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job; the output still needs review, filtering against population data and orthogonal confirmation before any clinical interpretation.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Talevich et al. (2016), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1004873](https://doi.org/10.1371/journal.pcbi.1004873)
- Rausch et al. (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts378](https://doi.org/10.1093/bioinformatics/bts378)
- Zhao et al. (2013), *BMC Bioinformatics* — [doi:10.1186/1471-2105-14-S11-S1](https://doi.org/10.1186/1471-2105-14-S11-S1)
- Miller et al. (2010), *American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2010.04.006](https://doi.org/10.1016/j.ajhg.2010.04.006)
- Riggs et al. (2020), *Genetics in Medicine* — [doi:10.1038/s41436-019-0686-8](https://doi.org/10.1038/s41436-019-0686-8)
