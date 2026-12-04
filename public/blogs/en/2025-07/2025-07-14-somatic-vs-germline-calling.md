---
slug: somatic-vs-germline-calling
title: "Somatic and germline variant calling: why the workflows differ"
description: "How a germline call differs from a somatic one, why a matched normal changes the statistics, and where the two workflows still share the same steps."
authors: [vieomics]
tags: [variant-calling, cancer-genomics, article]
image: ./imgs/somatic-vs-germline-calling-cover.jpg
---

:::info
A germline variant is inherited and is expected in every cell of the individual, so it should appear in roughly half or all of the reads from a diploid region. A somatic variant arose in one cell lineage and is present only in the reads that came from that lineage, which may be a small fraction of the tumour. Both classes are found from the same alignments, often with the same caller, but the question is different: germline calling asks whether a variant is present, while somatic calling asks whether it is present above the error floor of a sample that is a mixture of tumour and normal cells. Most of the practical differences between the two workflows follow from that.
:::

## Two different null hypotheses

Germline calling tests against a null of no variant, with the expectation that a heterozygous site sits near an allele fraction of 0.5 and a homozygous site near 1.0. Deviations are explained by sequencing error, mapping ambiguity, copy-number variation or contamination, and cohort-level filters use relatedness and Hardy–Weinberg expectations to remove the rest.

Somatic calling has a different null. Every site is expected to carry the patient's germline genotype, and the caller looks for a second, tumour-specific allele on top of it. An allele fraction of 0.02 may be meaningful in a deep tumour sample, while the same value in a germline sample is usually noise. The thresholds are not interchangeable.

![Mutation patterns: a mutation inherited through the germline is present in every cell; de novo mutations appear in the child; somatic mutations arise after fertilisation and affect only a fraction of cells](./imgs/mutation-germline-de-novo-somatic.png)

*Figure — Inherited, de novo and somatic mutation patterns. An inherited or de novo variant is present in every cell of the child — the roughly 50% or 100% allele fraction a germline caller expects — while a somatic mutation arises after fertilisation and is present in only a fraction of cells, the situation a tumour-only or paired tumour–normal caller has to resolve. Source: Wikimedia Commons, [File:Mutation inherited, de novo, somatic.png](https://commons.wikimedia.org/wiki/File:Mutation_inherited,_de_novo,_somatic.png); Donald Freed, Eric L. Stevens and Jonathan Pevsner, CC BY-SA 4.0.*

## Why a matched normal changes the test

With a matched normal, the caller compares the same site in two samples from the same individual. A variant seen in both is filtered as germline; a variant seen only in the tumour is a somatic candidate. The normal also provides a local estimate of the error rate, which allows low allele fractions to be called at all, and it supports orientation-bias and contamination filters.

Without a normal, that comparison has to be replaced by a population resource (for example gnomAD), a panel of normals built from other samples, and a model of the sequencing error spectrum. Each substitute removes some germline calls and also removes some real somatic ones.

## Purity, ploidy and allele fraction

For a heterozygous somatic single-nucleotide variant, the expected allele fraction is approximately ([what VAF means](/en/blogs/variant-allele-frequency))

`VAF ≈ purity / (purity × local copy number + 2 × (1 − purity))`

At 30% tumour purity and a diploid locus this gives about 0.15; at 10% purity it gives about 0.05, close to the error floor of many library preparations. A deletion lowers the denominator and raises the fraction, an amplification raises both terms, and loss of heterozygosity can push a germline heterozygous site towards 1.0. A somatic allele fraction therefore cannot be interpreted without an estimate of purity and local copy number, which is why paired copy-number tools such as ASCAT or FACETS are usually run alongside the caller.

## What the two workflows share

Up to the variant call, the steps are largely the same: alignment, duplicate marking, base-quality recalibration and the definition of active regions. The divergence is in genotyping and filtering. Germline pipelines genotype each sample in a GVCF and combine samples before filtering. Somatic pipelines call each pair independently, apply a panel of normals, estimate contamination and orientation bias, and often intersect two callers to control the false-positive rate.

| Property | Germline | Somatic |
|---|---|---|
| Expected allele fraction | Near 0.5 or 1.0 | Any value, often 0.05–0.3 |
| Comparison sample | Cohort, for joint genotyping | Matched normal, or panel of normals |
| Main confounder | Relatedness, batch structure | Purity, ploidy, subclonality |
| Typical filters | Hard filters or VQSR; Mendelian checks | Panel of normals, orientation bias, FFPE artefacts |
| Downstream use | Carrier status, population genetics | Driver and passenger events, tumour mutational burden |

*Table 1 — How the two calling problems differ in their assumptions and controls.*

## Reading the output

A somatic VCF and a germline VCF are not comparable line by line. The somatic file usually carries filters that describe the evidence for a tumour-specific allele, not the probability that the site is variable in the patient. Two somatic pipelines applied to the same pair can produce overlapping but not identical lists, and the overlap depends more on purity and depth than on the caller's name.

For clinical interpretation, a somatic call that informs a decision is normally confirmed by an orthogonal method, and germline findings are reported only from an assay designed for that purpose. A tumour-only list should not be read as a germline screen.

## On the platform

`nf-core/sarek` runs both paths from one samplesheet: germline calling with HaplotypeCaller and joint genotyping, and paired somatic calling with Mutect2 or Strelka when the samplesheet marks tumour and normal status. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the mode follows from the sample status column rather than from a separate workflow.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

`nf-variants` packages this analysis for production across matched normal/tumour, tumour-only and FFPE samples, on Illumina, ONT and MGI, with ACMG/AMP annotation built in. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Cibulskis et al. (2013), *Nature Biotechnology* — [doi:10.1038/nbt.2514](https://doi.org/10.1038/nbt.2514)
- Koboldt et al. (2012), *Genome Research* — [doi:10.1101/gr.129684.111](https://doi.org/10.1101/gr.129684.111)
- Saunders et al. (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts271](https://doi.org/10.1093/bioinformatics/bts271)
- DePristo et al. (2011), *Nature Genetics* — [doi:10.1038/ng.806](https://doi.org/10.1038/ng.806)
- Benjamin et al. (2019), *bioRxiv* — [doi:10.1101/861054](https://doi.org/10.1101/861054)
