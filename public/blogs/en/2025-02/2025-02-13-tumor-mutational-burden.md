---
slug: tumor-mutational-burden
title: "Tumour mutational burden: how it is measured and how far the number travels"
description: "Tumour mutational burden counts somatic mutations per megabase of callable DNA. This post explains what is counted, why panels produce different values, and how the number should be interpreted alongside the assay and the clinical context."
tags: [cancer-genomics, article]
authors: [vieomics]
image: ./imgs/tumor-mutational-burden-cover.jpg
---

:::info
Tumour mutational burden (TMB) is the number of somatic mutations per megabase of callable tumour DNA. The value depends on the territory counted, the filters applied and the assay used. TMB is a continuous biomarker whose interpretation is specific to the assay, the tumour type and the clinical question.
:::

## What is counted

TMB usually counts somatic single-nucleotide variants and small insertions or deletions in coding sequence, divided by the number of megabases that could be assessed. Synonymous variants are normally excluded, germline variants must be removed, and the denominator is the callable territory rather than the size of the gene panel on paper: regions with insufficient coverage are removed before the division.

The territory differs substantially between assays. Whole-exome sequencing assesses roughly 30 Mb of coding sequence. Targeted panels assess between about 0.8 and 1.5 Mb, and whole-genome sequencing can assess far more, although TMB is usually restricted to coding regions.

## How the number is produced

The starting point is a somatic variant call set. A matched tumour-normal pair is preferred because it removes germline variants directly. Tumour-only calling requires a panel of normals and a germline frequency filter. A minimum variant allele frequency is applied, often around 5% for tissue panels, and variants in low-coverage or poorly mappable regions are removed.

Pre-analytical factors matter. Formalin fixation fragments DNA and can produce deamination artefacts that look like C>T mutations, inflating the count. Low tumour purity dilutes tumour reads and lowers the observed TMB. In plasma samples, clonal haematopoiesis can contribute variants that are not tumour-derived, so a white-blood-cell control is needed. The final value should be accompanied by the callable territory and the quality metrics.

## Why panels disagree

Two panels can report different values for the same tumour because they cover different genes, apply different filters and use different denominators. A small panel counts a few hundred mutations, so sampling error is large; a value near a threshold may move substantially between replicates. A large panel or exome gives a more stable estimate.

The Friends of Cancer Research TMB Harmonization Project showed that TMB estimates vary across diagnostic platforms and proposed approaches to calibration. A panel can be calibrated against a reference exome, and the result can be reported as a percentile rather than only as mutations per megabase. Without that calibration, a TMB value from one assay should not be compared directly with a threshold derived from another.

## Interpreting a high or low value

High TMB is associated with benefit from immune checkpoint inhibitors in some tumour types. In the KEYNOTE-158 analysis, a threshold of 10 mutations per megabase was used to define TMB-high solid tumours, and the association was not uniform across cancer types. The result is a statistical association, not a prediction for an individual patient.

![Diagram: mutations in the genome are transcribed and translated; some of the resulting peptides are presented by MHC molecules, and more presented mutations raise the chance of T-cell recognition](./imgs/tmb-mhc-antigen-presentation.jpg)

*Figure 1 — Why mutation count can matter for immunotherapy: tumour mutations are transcribed and translated, and some of the resulting peptides are presented by MHC molecules on the cell surface; with more presented mutations, T-cell recognition becomes more likely. This is the biological basis of the association between high TMB and response to immune checkpoint inhibitors in some tumour types. Source: Wikimedia Commons, [File:TMB-Antigen Association.jpg](https://commons.wikimedia.org/wiki/File:TMB-Antigen_Association.jpg); author Ryanrile, CC BY-SA 4.0.*

Several biological states raise TMB without being equivalent to it. Mismatch-repair deficiency and microsatellite instability produce very high mutation counts, and POLE proofreading defects do the same. Smoking and ultraviolet exposure leave characteristic mutational signatures and increase TMB. Paediatric tumours and many hormone-driven cancers tend to have low TMB. Intratumour heterogeneity means that a single biopsy may not represent the whole tumour.

![Boxplot of TMB values (log scale, mutations per megabase) across TCGA cancer types, from skin cutaneous melanoma down to acute myeloid leukaemia](./imgs/tmb-tcga-cancer-types-boxplot.png)

*Figure 2 — TMB distributions across TCGA tumour types (log scale), calculated with the Friends of Cancer Research harmonisation method (Merino et al., 2020). The values span orders of magnitude between tumour types, which is one reason a single cutoff is not directly transferable between cancer types. Source: Wikimedia Commons, [File:Tmb all samples.png](https://commons.wikimedia.org/wiki/File:Tmb_all_samples.png); author FaezeKe, CC BY-SA 4.0.*

| Component | Why it matters | What to report |
|---|---|---|
| Callable territory | Sets the denominator; small panels are noisier | Megabases actually assessed |
| Variant allele frequency cutoff | Changes which subclonal variants are counted | Threshold and justification |
| Germline and CHIP filtering | Prevents false somatic calls | Matched normal or panel of normals |
| Tumour purity | Low purity dilutes the signal | Purity estimate and method |
| Panel design and version | Determines genes and territory | Assay name, version, calibration |
| Artefact filtering | FFPE damage can inflate the count | Filtering strategy |

*Table 1 — Factors that change a TMB value and the details a report should include.*

## Limits of the number

TMB is not a stand-alone diagnostic or predictive test. A low value does not exclude benefit, and a high value does not guarantee a response. The cutoff is assay-specific and should be validated for the tumour type and the treatment in question. Clinical use also requires local validation, accreditation and compliance with regulation; a research calculation is not a clinical result until then.

A useful report gives the assay, the pipeline version, the callable territory, the threshold and the quality metrics, and states whether the value is a percentile or a raw count. It should note the tumour purity and whether a matched normal was available.

## On the platform

`nf-core/sarek` performs alignment and somatic variant calling, including tumour-normal pairs, and is documented at [nf-co.re/sarek](https://nf-co.re/sarek). TMB itself is a downstream calculation: the filtered somatic variants are counted over a defined callable territory. On Omicslab, sarek runs as an Analysis job, and a TMB value is produced only after the counting rules and denominator have been specified and validated for the assay.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Chalmers et al. (2017), *Genome Medicine* — [doi:10.1186/s13073-017-0424-2](https://doi.org/10.1186/s13073-017-0424-2)
- Merino et al. (2020), *Journal for ImmunoTherapy of Cancer* — [doi:10.1136/jitc-2019-000147](https://doi.org/10.1136/jitc-2019-000147)
- Marabelle et al. (2020), *The Lancet Oncology* — [doi:10.1016/S1470-2045(20)30445-9](https://doi.org/10.1016/S1470-2045(20)30445-9)
- Samstein et al. (2019), *Nature Genetics* — [doi:10.1038/s41588-018-0312-8](https://doi.org/10.1038/s41588-018-0312-8)
- Tate et al. (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
