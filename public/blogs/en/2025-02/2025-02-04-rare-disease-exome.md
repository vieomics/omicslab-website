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

## A Vietnamese example: thalassemia

Thalassemia is common in Vietnam: a national review estimated an average carrier rate of 13.8%, with wide variation between ethnic groups (Bach et al., 2022). The common variants are a small set — α-thalassemia deletions such as `--SEA`, `-α3.7` and `-α4.2`; β-thalassemia point mutations such as Hb E, CD41/42, IVS1-5, IVS2-654 and -28; and Hb Constant Spring. That is why targeted gap-PCR or ARMS panels, alongside short-read sequencing, are an efficient first tier for most patients.

![The α- and β-globin gene clusters](./imgs/rare-disease-globin-clusters.png)

*Figure 1 — The α-globin cluster on chromosome 16 and the β-globin cluster on chromosome 11. Common thalassemia deletions remove one or more α-globin genes or part of the β-globin cluster, while point mutations are scattered across the genes. Diagram: [Yuhrt](https://commons.wikimedia.org/wiki/File:Globin_Gene_Cluster.png), Wikimedia Commons, CC BY-SA 3.0.*

The limitation is built into the panel. A PCR assay finds the variants it was designed to find; a rare deletion, a novel breakpoint, a complex rearrangement or a variant outside the panel is not detected, and WES may also miss it because capture is uneven across the globin clusters and a deletion is a copy-number event, not a small variant. A negative first-tier result therefore does not exclude thalassemia when the phenotype and family history remain suggestive.

Long reads change the unit of observation. A single nanopore read can span the α- or β-globin cluster, so a deletion is measured directly and its breakpoint, extent and phase are visible. In a 2026 Thai study, long-read nanopore sequencing detected deletional and non-deletional thalassemia variants with 100% concordance to prior molecular diagnoses and resolved complex cases in the same run (Rujirachaivej et al., 2026). For prenatal diagnosis, where the question is often whether variants are in cis or trans, that is the difference between a common-case panel and a case that needs a different assay.

![Long nanopore reads spanning the α-globin cluster](./imgs/rare-disease-thal-longreads.png)

*Figure 2 — Long nanopore reads across the α-globin cluster. Each horizontal grey bar is one read; deletions such as `--SEA`, `--THAI` and `-α3.7`, and point variants, are visible within a single read, so the breakpoint and phase do not have to be inferred from depth or a PCR panel. From [Rujirachaivej et al. (2026)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/), PeerJ, CC BY 4.0; cropped to panel A.*

Long reads are not the first test for everyone: the common-variant panel is cheaper and faster. The case for them is a second-tier assay when the first tier is negative or discordant, or when a precise breakpoint is needed for prenatal interpretation.

## Practice

The example applies the two filters that carry most of a rare-disease shortlist — population frequency and predicted consequence — to a ten-variant VCF, using only the Python standard library.

![Workflow: input VCF through filter and inheritance to a shortlist table](./imgs/clinical-variant-workflow.svg)

*Figure — The shortlist chain: an annotated VCF goes through frequency and consequence filtering, then through trio inheritance logic, and comes out as a ranked table for review.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run filter
```

Expected output — one row per variant, with the reason a variant was dropped:

| CHROM | POS | REF>ALT | GENE | AF | CONSEQUENCE | DECISION |
|---|---|---|---|---|---|---|
| chr1 | 100124 | A>G | GENE1 | 0.42 | missense_variant | DROP: AF 0.42 > 0.01 |
| chr1 | 124500 | AT>A | GENE2 | 2e-05 | frameshift_variant | KEEP |
| chr2 | 305112 | T>C | GENE3 | 0.003 | synonymous_variant | DROP: synonymous_variant not damaging |
| chr2 | 411800 | G>T | GENE4 | 1e-05 | splice_donor_variant | KEEP |
| chr3 | 512344 | G>T | GENE5 | 0.011 | missense_variant | DROP: AF 0.011 > 0.01 |
| chr3 | 620099 | A>G | GENE6 | 5e-05 | intron_variant | DROP: intron_variant not damaging |
| chr4 | 701233 | C>T | GENE7 | 8e-06 | stop_gained | KEEP |
| chr4 | 812456 | T>A | GENE8 | 0.0002 | missense_variant | KEEP |
| chr5 | 903777 | A>T | GENE9 | 0.004 | 5_prime_UTR_variant | DROP: 5_prime_UTR_variant not damaging |
| chr5 | 950102 | G>C | GENE10 | 3e-05 | missense_variant | KEEP |

*Expected output of `pixi run filter` — `kept 5 of 10 variants (AF <= 0.01, damaging consequence)`.*

- Both filters are doing work: the frequency cutoff removes common polymorphisms (AF 0.42 and 0.011), the consequence set removes synonymous, intronic and UTR variants no matter how rare they are.
- `chr3:512344` sits at AF 0.011, just above the 0.01 cutoff — thresholds are choices, so the cutoff used should travel with the list it produced.
- What survives is a shortlist, not a diagnosis: each KEEP row still needs annotation, phenotype matching and ACMG/AMP assessment.
- Everything runs offline on standard-library Python, so every number in the table can be checked by hand.

Full example: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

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
- Bach, K. Q., Nguyen, H. T. T., Nguyen, T. H., Nguyen, M. B. & Nguyen, T. A. (2022). Thalassemia in Viet Nam. *Hemoglobin*, 62–65. [doi:10.1080/03630269.2022.2069032](https://doi.org/10.1080/03630269.2022.2069032)
- Rujirachaivej, P., Phermthong, G., Rattanakoch, P. et al. (2026). Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing. *PeerJ*, 14, e21605. [PMC13475388](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/)
