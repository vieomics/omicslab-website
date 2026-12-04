---
slug: rare-disease-exome
title: "Exome sequencing for rare disease: from raw reads to a shortlist of variants"
description: "Whole-exome sequencing is a common first-tier test for suspected rare genetic disorders. This post follows the steps from sequencing data to a shortlist of candidate variants, summarises reported diagnostic yields, and notes where the exome remains blind."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/rare-disease-exome-cover.jpg
---

:::info
For a patient with a suspected rare genetic disorder, whole-exome sequencing concentrates sequencing reads on the protein-coding regions of the genome, where a large share of known disease variants for Mendelian conditions have been found. Early clinical cohorts reported diagnoses for roughly a quarter to a third of referred patients, and the yield has risen as pipelines, gene–disease knowledge and cohort sizes have grown. The exome does not cover every variant class, so a negative result does not close the case.
:::

## Why the exome is a starting point

The exome — the coding sequence of protein-coding genes plus selected splice and untranslated regions — is often estimated at 1–2% of the genome. Most disease genes established for Mendelian disorders carry pathogenic variants in these coding regions, so the exome captures the variant class that is most likely to explain a Mendelian phenotype, at a sequencing cost far below whole-genome sequencing.

This preference is empirical rather than principled: coding variants are easier to interpret because their effect on the protein can often be predicted, whereas non-coding variant interpretation still relies on weaker evidence. When a clinical question points to non-coding, structural or repeat-related causes, whole-genome sequencing may be the better first test.

## From reads to a shortlist

An exome analysis for rare disease follows a conventional chain of steps. Reads are aligned to a reference genome; variants are called and joint-called across family members where available; callers for copy-number changes from read depth are sometimes run alongside small-variant calling; and results are annotated against gene models, population frequency databases and phenotype-driven gene rankings. From there, filtering narrows the list: rare in the population, predicted damaging, present in genes plausibly connected to the phenotype, and consistent with the patient's inheritance pattern.

Each candidate is then assessed under published criteria such as ACMG/AMP guidelines for sequence variants (Richards et al., 2015). The final report typically describes a small number of candidate findings, plus any incidental findings covered by the laboratory's stated secondary-findings policy.

Omicslab's `nf-variants` pipeline (repository `vieomics/nf-variants`) packages this chain as one all-in-one workflow: variant calling across normal, tumour, tumour-only and FFPE inputs; Illumina, Oxford Nanopore and MGI data; and ACMG/AMP annotation and classification in the same run. It is the production counterpart of the open-source pipelines and is not public yet — the [nf-variants page](/en/blogs/nf-variants) describes its scope, and [contact](/en/contact) is the route for early evaluation.

## What the early cohorts reported

Diagnostic yield is the number most often quoted, and the early numbers were consistent with each other. A first clinical series at Baylor reported a diagnosis in about a quarter of referred patients with suspected Mendelian disorders (Yang et al., 2013). A clinical exome programme at UCLA reported a similar diagnostic rate in a large consecutive series (Lee et al., 2014). Broader clinical rollout across phased cohorts reported comparable figures with wide variation by phenotype (Retterer et al., 2016). These yields were achieved in referred, often long-undiagnosed populations; they should not be read as a promise for every patient, since phenotype selection, family structure and pipeline versions all shift the numbers.

## What the exome does not see

The exome's blind spots follow from its design. Deep intronic and regulatory variants are largely absent, so splice-disrupting intronic variants and promoter changes go unnoticed unless they are specifically hunted. Structural variants are only partially inferable from capture depth, and balanced rearrangements, repeat expansions and epigenetic marks are not covered at all. Exon-level coverage is uneven, and low-coverage exons are where single-exon events are most easily missed.

Because gene–disease knowledge keeps growing, the standard practice is to reanalyse negative exomes after some years; new diagnoses are regularly found in previously negative cases, particularly for newly established disease genes. Reanalysis from the stored data is one of the practical advantages of sequencing-based testing over single-gene assays.

| Stage | Purpose | Common pitfalls |
|---|---|---|
| Alignment | Place reads on the reference genome | Poor mapping in repeats and paralogous regions |
| Variant calling | Detect SNVs and small indels | Coverage gaps at GC-rich exons; caller disagreement |
| Copy-number calling | Detect exon-level deletions and duplications | Breakpoints imprecise; single-exon events unreliable |
| Annotation and filtering | Rank variants against frequency and phenotype | Over-filtering can discard real findings |
| Interpretation | Classify candidates under ACMG/AMP criteria | VUS rate stays high; knowledge changes over time |

*Table 1 — Stages of a rare-disease exome analysis, with the pitfalls that most often cause missed or ambiguous results.*

## On the platform

`nf-core/raredisease` implements this chain — alignment, small-variant and structural-variant calling, annotation and phenotype-aware prioritisation — as a documented, versioned workflow for rare-disease sequencing. The pipeline and its parameters are described at [nf-co.re/raredisease](https://nf-co.re/raredisease). As with any pipeline, laboratory validation against its own data and reporting requirements remains necessary before clinical use.

`nf-variants` is the all-in-one production alternative for the same analysis: sample type and platform are inputs to one workflow, and ACMG/AMP annotation is part of the output rather than a separate downstream step.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Yang et al. (2013), *New England Journal of Medicine* — [doi:10.1056/NEJMoa1306555](https://doi.org/10.1056/NEJMoa1306555)
- Lee et al. (2014), *JAMA* — [doi:10.1001/jama.2014.14604](https://doi.org/10.1001/jama.2014.14604)
- Richards et al. (2015), *Genetics in Medicine* — [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- Retterer et al. (2016), *Genetics in Medicine* — [doi:10.1038/gim.2015.148](https://doi.org/10.1038/gim.2015.148)
