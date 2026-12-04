---
slug: hrd-scar-signatures
title: "Homologous recombination deficiency: scars and signatures"
description: "How homologous recombination deficiency leaves measurable patterns — loss of heterozygosity, telomeric allelic imbalance and large-scale transitions — and how scar scores and signature-based classifiers are built from sequencing data."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/hrd-scar-signatures-cover.jpg
---

:::info
Defects in homologous recombination, the pathway that repairs DNA double-strand breaks accurately, leave persistent patterns across the tumour genome: deletions, allelic imbalances and chromosome-scale rearrangements. These patterns — commonly called genomic scars — can be quantified from copy-number and mutation data and used to infer the repair state of a tumour. This post describes what the scars are, how they are measured from sequencing data, and what such a measurement does and does not establish.
:::

## Why repair defects leave traces

A double-strand break that cannot be repaired by homologous recombination is repaired by error-prone routes or not at all. Over many cell divisions this produces deletions that extend over megabases, unbalanced segments reaching the chromosome ends, and clusters of rearrangements. Cancers with BRCA1 or BRCA2 loss are the classic examples. The important property of these patterns is that they persist after the defect is gone, which is why they are called scars: they record past repair failures rather than a present capability.

## The three scars

| Scar | What it counts | Original assay |
|---|---|---|
| HRD-LOH | Loss of heterozygosity in segments larger than ~15 Mb, excluding whole-chromosome events | SNP arrays |
| Telomeric allelic imbalance (NtAI/TAI) | Allelic imbalance extending to the telomere without crossing the centromere | SNP arrays |
| Large-scale transitions (LST) | Chromosome breaks between adjacent segments of at least ~10 Mb, separated by no more than ~3 Mb | SNP arrays |

*Table 1 — The three genomic scar signatures commonly combined into an HRD score.*

The combined HRD score is typically the unweighted sum of the three components. Each component was first defined and validated on SNP-array copy-number profiles — for instance, the telomeric allelic imbalance measure was reported to predict platinum sensitivity in breast and ovarian cancer datasets — and later ported to sequencing data.

![Distribution of HRD-sum values in BRCA1/2-deficient and BRCA1/2-intact triple-negative breast cancer samples from TCGA](./imgs/hrd-sum-brca-distribution.jpg)

*Figure 1 — What the combined score separates: HRD-sum, the unweighted sum of HRD-LOH, telomeric allelic imbalance and large-scale transitions, computed with the scarHRD package in BRCA1/2-deficient versus BRCA1/2-intact triple-negative breast cancer samples from TCGA. The deficient samples concentrate at the high end of the scale, but the two distributions overlap, so a threshold converts a continuous signal into a call and the overlap is where calls are least stable. From [Sztupinszki et al. (2018), *npj Breast Cancer* 4:16](https://doi.org/10.1038/s41523-018-0066-6), CC BY 4.0; figure file via [PMC6028448](https://pmc.ncbi.nlm.nih.gov/articles/PMC6028448/), used unchanged.*

## From SNP arrays to sequencing

Because SNP arrays have been largely replaced by next-generation sequencing, the scar measures have been re-derived for exome and whole-genome data. The scarHRD package computes the three scores from segmented copy-number data produced by WES or WGS, and the developers report that the sequencing-based versions reproduce the array-based scores in the breast cancer data they analysed. The port is not trivial: sequencing-derived segmentation depends on tumour purity and ploidy estimates, and those estimates feed directly into the score, so the purity model used is part of the result.

![Correlation between SNP-array-based and whole-exome-sequencing-based measurements of NtAI, HRD-LOH, LST and HRD-sum in the same breast cancer samples](./imgs/scarhrd-array-vs-wxs.jpg)

*Figure 2 — The port from arrays to sequencing, measured rather than assumed: for each scar component and for the combined HRD-sum, values computed from SNP-array profiles against values computed from whole-exome segmentation of the same breast cancer samples, with the Pearson correlation and the fit line annotated. The sequencing-derived scores reproduce the array-based ones in this dataset (r between 0.73 and 0.87), which is the evidence the port rests on; the residual scatter is where purity and ploidy estimation differences show up. From [Sztupinszki et al. (2018), *npj Breast Cancer* 4:16](https://doi.org/10.1038/s41523-018-0066-6), CC BY 4.0; figure file via [PMC6028448](https://pmc.ncbi.nlm.nih.gov/articles/PMC6028448/), used unchanged.*

## Mutational signatures as a second route

A parallel approach reads the same repair state from mutation patterns rather than copy number. Alexandrov and colleagues described a breast cancer signature of substitutions associated with homologous recombination defects, now catalogued as SBS3, together with associated rearrangement patterns. HRDetect builds on six such signatures — substitutions, indels and rearrangements — with a weighted model, and its authors reported near-perfect separation of BRCA1/BRCA2-deficient samples in their breast cancer cohort. The two routes are complementary: scar scores summarise copy-number structure, signature models summarise base-level and rearrangement patterns, and they can disagree on individual samples.

## What a scar score does not settle

A high scar score is an inference about a pathway, not a statement about which gene failed or what any treatment will do. Several properties of the input shape the number: purity and ploidy estimates, whole-genome doubling, and the segmentation algorithm all leave marks. Published performance figures were obtained on specific cohorts and assays, and transfers between tumour types and platforms have to be re-established locally. In our experience, scar and signature scores are best treated as one signal among several — alongside BRCA1/2 and other repair-gene status — rather than a classification that stands on its own.

:::info
**Have your own data?** Omicslab runs cancer-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Sztupinszki et al. (2018), *npj Breast Cancer* — [doi:10.1038/s41523-018-0066-6](https://doi.org/10.1038/s41523-018-0066-6)
- Davies et al. (2017), *Nature Medicine* — [doi:10.1038/nm.4292](https://doi.org/10.1038/nm.4292)
- Birkbak et al. (2012), *Cancer Discovery* — [doi:10.1158/2159-8290.CD-11-0206](https://doi.org/10.1158/2159-8290.CD-11-0206)
- Alexandrov et al. (2013), *Nature* — [doi:10.1038/nature12477](https://doi.org/10.1038/nature12477)
