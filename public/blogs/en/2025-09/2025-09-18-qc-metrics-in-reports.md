---
slug: qc-metrics-in-reports
title: "Which QC metrics belong in a clinical report"
description: "Coverage, base quality and sample-level checks describe how a sequencing result was produced. This post lists the QC metrics that most often appear in clinical reports, what each one does and does not tell the reader, and how thresholds should be read."
tags: [clinical-genomics, sequencing, article]
authors: [vieomics]
image: ./imgs/qc-metrics-in-reports-cover.jpg
---

:::info
A sequencing result is only as trustworthy as the run behind it, and quality-control metrics are how that run is made visible. Reports differ in how much QC they disclose: some show a compact metrics block, others summarise it in one sentence. This post lists the metrics that most often belong in a clinical report, describes what each one can and cannot tell the reader, and suggests how to read the thresholds that accompany them. The emphasis here is on sequencing-based germline assays; other modalities have their own metric sets.
:::

## Coverage and base quality

Coverage is the metric readers ask about first, and for good reason: variant calling depends on it. A report typically states mean depth and the fraction of targeted bases covered at a threshold — commonly 10× for germline panels and 20× or higher where the laboratory's validation supports it. The distribution matters as much as the mean: uniform coverage across the target region is harder to achieve than a high average, and a mean can hide poorly covered exons. Base quality is usually summarised as the percentage of bases above Q30 ([what Q30 means](/en/blogs/phred-quality-scores)), which describes sequencing chemistry performance rather than the accuracy of any individual call.

![Per-base quality distribution across a 75-cycle read, as summarised in a FastQC report](./imgs/qc-per-base-quality-boxplot.jpg)

*Figure 1 — The form in which base quality usually reaches the reader: at each of 75 cycles the interquartile box of the quality distribution, whiskers to the 10th and 90th percentiles, the mean as the line, and shaded bands that the report labels very good, reasonable and poor. A single percentage of bases above Q30 in a report is a summary of a plot like this one, and it discards the fall toward the last cycles that the plot makes visible. Plot: [Mindaugas](https://commons.wikimedia.org/wiki/File:FastQC_graph.jpg), Wikimedia Commons, CC BY-SA 3.0 (own work; FastQC output, used unchanged).*

## Sample-level checks

Beyond the sequence itself, several checks verify that the sample behaved as expected. Contamination estimates — often from fingerprint SNPs or heterozygosity balance — indicate whether another sample's DNA is present. Sex check consistency compares the reported sex with what the sequence data suggests. For tumour assays, metrics such as insert size, duplication rate and on-target percentage describe library quality. None of these checks alone disqualifies a sample; their value is in being recorded consistently so that a failed or marginal run is traceable to the numbers that flagged it.

## What thresholds mean

Thresholds in a report come from the laboratory's validation, not from a universal table. A laboratory might validate that its assay detects heterozygous variants down to a given coverage, and set its reporting threshold there with margin. That means two numbers matter for the reader: the metric achieved for the sample, and the threshold the laboratory commits to. A sample that meets the threshold is within the tested performance envelope; a sample that misses it needs interpretation of what was and was not detected. Where validation documentation for a specific coverage level is thin, thresholds are sometimes inherited from published guidance rather than demonstrated locally — a practice that is common but worth knowing about when reading the methods section.

| Metric | What it describes | Where it can mislead |
|---|---|---|
| Mean depth | Average coverage over targets | Hides uneven or uncovered exons |
| Bases above coverage threshold | Fraction of targets adequately covered | Depends on which threshold is stated |
| Bases above Q30 | Sequencing chemistry performance | Not the accuracy of an individual call |
| Contamination estimate | Presence of other-sample DNA | Estimates vary by method used |
| Duplication and insert size | Library preparation quality | Interpretation differs between assay types |

*Table 1 — Common report QC metrics, and the caution attached to each.*

![Coverage along an interval spanning the first exon of NCS1, with near-zero depth inside an otherwise covered window](./imgs/qc-coverage-depth-profile.jpg)

*Figure 2 — The caution in the first two rows of Table 1, drawn from data: coverage estimated along an interval containing the first exon and intron of NCS1 in a study of bias in sequence data. Depth exceeds 120× on both flanks, falls to near zero across part of the window and returns unevenly; a mean over this interval would describe neither the gap nor the exon. The figure comes from a comparison of bisulfite methods, so the shape itself is assay-specific; what transfers to a report is the mismatch between a mean and the profile behind it. From [Ross et al. (2013), Genome Biology 14:R51](https://doi.org/10.1186/gb-2013-14-5-r51), CC BY 2.0; image file from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Coverage_graph.jpg).*

## Limits of the numbers

QC metrics describe the run and the sample handling; they do not by themselves establish that every variant call is correct, nor that the clinical interpretation is sound. A run can pass every metric and still miss a variant type the assay was not designed for, which is why the limitations section of a report carries weight alongside the metrics block. External quality assessment schemes and reference materials give laboratories a way to check their metric interpretation against other laboratories, but the reported values remain assay-specific. This overview reflects common practice rather than a requirement, and laboratories should document their own thresholds in validation rather than in a post like this one.

:::info
**Setting up a clinical pipeline?** Omicslab supports validation and reporting on private data. [Contact us](/contact) to discuss scope.
:::

## References

- Gargis AS, Kalman L, Berry MW, et al. Assuring the quality of next-generation sequencing in clinical laboratory practice. *Nature Biotechnology.* 2012;30(11):1033–1036. [doi:10.1038/nbt.2403](https://doi.org/10.1038/nbt.2403)
- Rehm HL, Bale SJ, Bayrak-Toydemir P, et al. ACMG clinical laboratory standards for next-generation sequencing technologies and practices in the diagnostic laboratory environment. *Genetics in Medicine.* 2013;15(9):733–747. [doi:10.1038/gim.2013.92](https://doi.org/10.1038/gim.2013.92)
- Zook JM, Catoe D, McDaniel J, et al. Extensive sequencing of seven human genomes to characterize benchmark reference materials. *Scientific Data.* 2016;3:160025. [doi:10.1038/sdata.2016.25](https://doi.org/10.1038/sdata.2016.25)
