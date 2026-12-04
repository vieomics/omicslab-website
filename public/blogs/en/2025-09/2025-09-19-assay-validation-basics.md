---
slug: assay-validation-basics
title: "Validating a genomic assay: sensitivity and specificity"
description: "Before a genomic assay is used for reporting, its analytical performance has to be demonstrated on the laboratory's own data. This post explains sensitivity, specificity and related performance characteristics in a sequencing context, and how a validation study is usually structured."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/assay-validation-basics-cover.jpg
---

:::info
Validation is the work that turns an analysis pipeline into an assay someone can rely on. For a genomic assay, the central questions are: which variant types can it detect, at what limits, and how often does it report something that is not there. Sensitivity and specificity answer these questions in numerical terms, but defining what "correct" means for a genomic call takes care — the answer depends on the variant type, the genomic region and the sample type. This post describes the performance characteristics that validation studies usually report and how the underlying experiments are typically designed. It is a practical overview, not a substitute for validation guidance or accreditation requirements.
:::

## What sensitivity and specificity mean here

Analytical sensitivity is the fraction of variants actually present that the assay detects and correctly reports. Analytical specificity is the converse — how often the assay reports a variant that is not there. Both are estimated against a truth set: samples whose variant content is known from an independent method or a reference material. In a sequencing context neither number is a single figure; a validation typically reports them per variant type (single-nucleotide variants, small insertions and deletions, structural variants) and per context, because performance in high-GC regions, homopolymers or repetitive sequence differs from the genome-wide average. A sensitivity measured over 40 samples says little about a region the validation panel did not cover.

![Precision and sensitivity for SNPs and for indels across sequencing panels, instruments and DNA input quantities in an analytical validation of a genomic newborn screening workflow](./imgs/validation-sensitivity-precision.jpg)

*Figure 1 — Why neither number is a single figure, from a validation dataset: precision (left column) and sensitivity (right column) for SNPs and for indels, each estimated across sequencing panels, instruments and DNA input quantities, with one point per replicate. In this validation, SNP sensitivity sits near 97–99% while indel sensitivity falls in the 76–83% range, and precision for indels differs between panels — the same assay returns different numbers depending on the variant type and the configuration tested. From [Hovhannesyan et al. (2025), *International Journal of Neonatal Screening* 11(4):91](https://doi.org/10.3390/ijns11040091), CC BY 4.0; figure file via [PMC12551001](https://pmc.ncbi.nlm.nih.gov/articles/PMC12551001/), used unchanged.*

![The 2×2 table that defines sensitivity and specificity: individuals grouped by true disease status and test result, with the quadrant counts a, b, c, d](./imgs/sensitivity-specificity.svg)

*Figure 2 — Where the numbers come from, in the generic diagnostic-test form: analytical sensitivity is the fraction of truly positive cases the test reports (a/(a+c)) and analytical specificity the fraction of truly negative cases it does not report (d/(b+d)). In an assay validation the rows are not people but samples, regions or variant types whose truth status was established independently — a truth set or reference material — and each truth set yields its own pair of numbers. Diagram: [FeanDoe](https://commons.wikimedia.org/wiki/File:Sensitivity_and_specificity.svg), Wikimedia Commons, CC BY-SA 4.0 (modified from Walber's precision-and-recall diagram), used unchanged.*

## Building a validation panel

The material for validation is usually a set of samples with known variant content: commercial reference materials, cell lines, previously characterised clinical samples, or a combination. Dilution series are used to characterise detection at low variant allele fractions, which matters for mosaic and somatic testing. The number of samples is a compromise between statistical confidence and practicality; published guidance for sequencing panels describes typical panels of dozens of samples chosen to cover the variant spectrum the assay will face. Reference materials with community benchmark calls let laboratories express accuracy against a common truth set rather than a private one.

## Precision, reproducibility and limits

Sensitivity and specificity are point estimates, so validation also characterises their stability. Repeatability measures variation within one run and one operator; reproducibility measures variation across runs, instruments and operators. Robustness experiments probe the edges — lower input amounts, degraded samples, or reagent lots — so that the assay's behaviour under ordinary laboratory friction is known rather than assumed. Finally, the validation defines the assay's stated limits: the minimum input, the minimum variant allele fraction for reliable detection, and the regions or variant types excluded. These limits travel with the assay into its report, in exactly the way discussed for report limitations earlier in this series.

| Characteristic | Question it answers | Typical evidence |
|---|---|---|
| Analytical sensitivity | Which present variants are detected? | Reference material or characterised samples |
| Analytical specificity | How often are calls wrong? | Truth set comparison, orthogonal testing |
| Repeatability | Same run, same operator — how stable? | Replicate samples in one run |
| Reproducibility | Across runs, instruments, operators? | Replicates across runs and sites |
| Limit of detection | Smallest signal still detected? | Dilution series |

*Table 1 — Performance characteristics reported in an assay validation, with the evidence behind each.*

## On the platform

A validation is partly an experiment and partly a documentation exercise, and the two drift apart when analysis results live in ad-hoc locations. On Omicslab, validation runs are analysis jobs on private data: the pipeline version, its parameters and the outputs are stored together, so the results feeding a validation report can be traced to the exact configuration that produced them. Re-running a validation after a pipeline change becomes a comparison between two recorded job sets rather than a reconstruction from memory. Establishing and documenting the assay's performance envelope itself remains the laboratory's responsibility.

:::info
**Setting up a clinical pipeline?** Omicslab supports validation and reporting on private data. [Contact us](/contact) to discuss scope.
:::

## References

- Jennings LJ, Arcila ME, Corless C, et al. Guidelines for validation of next-generation sequencing-based oncology panels: a joint consensus recommendation of the Association for Molecular Pathology and College of American Pathologists. *Journal of Molecular Diagnostics.* 2017;19(3):341–365. [doi:10.1016/j.jmoldx.2017.01.011](https://doi.org/10.1016/j.jmoldx.2017.01.011)
- Gargis AS, Kalman L, Berry MW, et al. Assuring the quality of next-generation sequencing in clinical laboratory practice. *Nature Biotechnology.* 2012;30(11):1033–1036. [doi:10.1038/nbt.2403](https://doi.org/10.1038/nbt.2403)
- Zook JM, Catoe D, McDaniel J, et al. Extensive sequencing of seven human genomes to characterize benchmark reference materials. *Scientific Data.* 2016;3:160025. [doi:10.1038/sdata.2016.25](https://doi.org/10.1038/sdata.2016.25)
- CLSI. EP12: User Protocol for Evaluation of Qualitative Test Performance. Clinical and Laboratory Standards Institute, Wayne, PA.
