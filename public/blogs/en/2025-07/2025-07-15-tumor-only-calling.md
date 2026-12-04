---
slug: tumor-only-calling
title: "Tumour-only variant calling: what it can and cannot tell you"
description: "Tumour-only calling works without a matched normal, but germline variants, purity and copy number all become harder to separate. Here is what the substitutes buy and what they cost."
authors: [vieomics]
tags: [variant-calling, cancer-genomics, article]
image: ./imgs/tumor-only-calling-cover.jpg
---

:::info
Tumour-only calling estimates somatic variants from a single tumour sample, without a matched normal. It is used when normal tissue is unavailable — archival blocks, small biopsies, circulating tumour DNA — and it is common for some targeted panels. A caller will still produce a list of candidate variants. The difficulty is that a proportion of that list is germline, and the data contain no direct internal evidence to separate the two classes. The workarounds reduce the problem; they do not remove it.
:::

## What is lost with the normal

A matched normal answers four questions at once. It shows whether a variant is present in the patient's inherited genome, it measures the local error rate of the same library chemistry, it exposes sample contamination and mix-ups, and it anchors the copy-number baseline used to interpret allele fractions. Tumour-only calling replaces each answer with an assumption, and the assumptions are not equally good.

The most consequential loss is the simplest: without a normal, a germline heterozygous variant and a somatic heterozygous variant in a pure, diploid tumour both sit near an allele fraction of 0.5, and nothing in the sample distinguishes them.

## Germline variants that look somatic

The standard substitute is a population frequency filter. Variants above a threshold in gnomAD or a similar resource are removed as likely germline, and a panel of normals removes recurrent technical artefacts. This works well for common polymorphisms and poorly for rare ones. A pathogenic variant in a cancer predisposition gene may be absent from population databases or present at a frequency below any sensible cutoff, precisely because it is rare and deleterious. Frequency filtering cannot distinguish it from a somatic variant.

Hotspot context helps: recurrent mutations at known positions in COSMIC are more plausibly somatic than a private missense change in the same gene. But hotspot databases are built from tumour samples that were themselves called against normals, and their absence from a database is not evidence of anything.

## Purity makes allele fraction ambiguous

In a paired analysis, the normal sets the expected germline allele fraction at each locus, including loci with copy-number change. In a tumour-only sample, the observed fraction is the product of purity, local copy number and clonal fraction, and these cannot be separated from a single measurement. A variant at 0.5 could be a germline heterozygous site, a clonal somatic variant in a pure diploid region, or a germline heterozygous site raised by a copy gain of the variant allele; a variant at 0.2 could be a subclone in a pure sample or a clonal event in a sample of low purity. Tumour-only copy-number tools can narrow the possibilities, but they inherit the same purity ambiguity.

![Expected variant allele fractions for germline, clonal somatic and subclonal somatic variants across copy-number and purity states](./imgs/tumor-only-vaf-purity-copy-number.jpg)

*Figure — Why one allele fraction does not identify a variant's origin. Each column is a combination of local copy number (CN 1 or 2) and tumour purity (25% or 75%); bars show the allele fraction expected for germline genotypes (blue), clonal somatic variants (red) and subclonal somatic variants (yellow). The ranges overlap between purity and copy-number states, so a single observed fraction is compatible with more than one origin. Cropped from Fig. 1C of [Sun et al. (2018)](https://doi.org/10.1371/journal.pcbi.1005965), *PLOS Computational Biology*, CC BY 4.0.*

## Workarounds and their costs

| Question | With a matched normal | Tumour-only substitute | Residual risk |
|---|---|---|---|
| Inherited or acquired? | Direct comparison at the site | Population frequency and panel of normals | Rare germline variants are retained |
| Local error rate | Measured in the normal | Panel of normals and error model | Library-specific errors survive |
| Contamination | Visible as shared low-level alleles | Estimated from allele-fraction distribution | Read as subclonality |
| Copy number | Paired log-ratio baseline | Tumour-only segmentation | Purity and ploidy remain ambiguous |

*Table 1 — What a matched normal provides and what replaces it in tumour-only calling.*

Each substitute moves the trade-off rather than resolving it. A stringent frequency filter increases specificity and removes real somatic variants at the same time. A permissive one does the reverse. Deep targeted sequencing improves the detection of low-fraction variants but also increases low-fraction artefacts passing a fixed threshold, which is why molecular barcodes and replicate libraries are common in that setting.

## Reporting what the data can support

Tumour-only results are best reported with an explicit confidence tier rather than as a flat list. Variants at known hotspots, at a fraction consistent with the estimated purity, and absent from a panel of normals can be reported as likely somatic. Everything else is a candidate. In a clinical setting, a variant that changes management is normally confirmed by an orthogonal assay, and a suspected germline finding is confirmed from a dedicated germline sample rather than inferred from the tumour.

For circulating tumour DNA the problem is sharper. Low-fraction variants overlap with clonal haematopoiesis, and a blood sample cannot serve as its own normal. Paired white-cell sequencing is the usual control when the assay is intended for that use.

## On the platform

`nf-core/sarek` accepts a samplesheet with a single tumour sample per patient and runs Mutect2 in tumour-only mode, using a panel of normals and a germline resource where they are supplied. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job; the panel of normals and the resource file are inputs to the run, and the report keeps them with the calls.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

`nf-variants` packages this analysis for production across matched normal/tumour, tumour-only and FFPE samples, on Illumina, ONT and MGI, with ACMG/AMP annotation built in. It is not public yet — see [nf-variants](/en/blogs/nf-variants) or [contact](/en/contact).

## References

- Sun et al. (2018), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1005965](https://doi.org/10.1371/journal.pcbi.1005965)
- Jones et al. (2015), *Science Translational Medicine* — [doi:10.1126/scitranslmed.aaa7161](https://doi.org/10.1126/scitranslmed.aaa7161)
- ICGC/TCGA Pan-Cancer Analysis of Whole Genomes Consortium (2020), *Nature* — [doi:10.1038/s41586-020-1969-6](https://doi.org/10.1038/s41586-020-1969-6)
- Tate et al. (2018), *Nucleic Acids Research* — [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
- Benjamin et al. (2019), *bioRxiv* — [doi:10.1101/861054](https://doi.org/10.1101/861054)
