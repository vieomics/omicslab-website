---
slug: nf-variants-wes-validation-part3
title: "Validating nf-variants on whole exome sequencing (P3): CNP0005581 — HG001 on five platforms from one library (hg19)"
description: "Part 3 of the nf-variants WES validation series: one HG001 library split across five Illumina and GeneMind platforms, analysed on hg19 following Sun et al. (2024), benchmarked against GIAB HG001 GRCh37 v4.2.1, with cross-platform concordance."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part3-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
Within the nf-variants WES validation series across the three main short-read platforms in Vietnam (Illumina, MGI and GeneMind), Part 3 validates `nf-variants` on **CNP0005581**, where a single Agilent SureSelect V6 library from HG001/NA12878 was split across **five platforms**: Illumina NovaSeq 6000, Illumina NextSeq 550, and three GeneMind platforms (FASTASeq 300, GenoLab M and SURFSeq 5000).

This is a real clinical-depth dataset and the cleanest platform comparison in the series. To stay faithful to the original study by Sun et al. (2024), the analysis uses **hg19/GRCh37**, the SureSelect V6 GRCh37 target regions and the GIAB HG001 GRCh37 v4.2.1 benchmark. The dataset contains no MGI data and no biological or technical library replicates.
:::

## 1. Dataset and design

CNP0005581 contains five HG001 samples from the same SureSelect V6 library:

| Sample code | Platform | Instrument |
|---|---|---|
| `NS` | Illumina | NovaSeq 6000 |
| `NX` | Illumina | NextSeq 550 |
| `FA` | GeneMind | FASTASeq 300 |
| `GL` | GeneMind | GenoLab M |
| `SF` | GeneMind | SURFSeq 5000 |

- **Reference:** Broad hg19 (GRCh37)
- **Target:** SureSelect V6 GRCh37 target regions
- **Truth set:** GIAB HG001 GRCh37 v4.2.1
- **Depth:** all available primary reads were used without downsampling; total bases correspond to roughly **182–187×** over the V6 target length (on-target depth is lower because of off-target reads)
- **Benchmarking:** against GIAB HG001 GRCh37 v4.2.1

## 2. Methods

- **Pipeline:** `nf-variants`, a standard Nextflow pipeline following Nextflow best practices, run on hg19/GRCh37.
- **Alignment:** BWA-MEM3.
- **Variant calling:** GATK, FreeBayes, DeepVariant and omxvar (Omicslab's internal variant caller; short for omicslab-variant-caller). Contact Omicslab for workflow configuration details.
- **Benchmarking:** against GIAB HG001 GRCh37 v4.2.1 over the SureSelect V6 GRCh37 target regions.

Note: the original paper used a different variant-calling configuration and compared five callers; this analysis uses GATK, FreeBayes, DeepVariant and omxvar. The comparison in section 3.2 is contextual rather than a same-configuration benchmark; the best caller in this analysis is DeepVariant. All figures in Part 3 come from the hg19/GRCh37 run with the SureSelect V6 GRCh37 target above.

## 3. Results against GIAB HG001 GRCh37 v4.2.1

### 3.1 F1 by platform and caller

| Platform (sample) | GATK SNP / InDel | DeepVariant SNP / InDel | FreeBayes SNP / InDel | omxvar SNP / InDel |
|---|---:|---:|---:|---:|
| NS — Illumina NovaSeq 6000 | 0.9214 / 0.7318 | 0.9399 / 0.8479 | 0.9089 / 0.7540 | 0.9284 / 0.8385 |
| NX — Illumina NextSeq 550 | 0.9196 / 0.7319 | 0.9367 / 0.8052 | 0.9108 / 0.7567 | 0.9248 / 0.7883 |
| FA — GeneMind FASTASeq 300 | 0.9226 / 0.7250 | 0.9397 / 0.8523 | 0.9100 / 0.7533 | 0.9283 / 0.8449 |
| GL — GeneMind GenoLab M | 0.9224 / 0.7206 | 0.9396 / 0.8502 | 0.9107 / 0.7448 | 0.9285 / 0.8399 |
| SF — GeneMind SURFSeq 5000 | 0.9186 / 0.7313 | 0.9391 / 0.8476 | 0.9071 / 0.7535 | 0.9278 / 0.8409 |

DeepVariant leads on both SNP (F1 **0.9367–0.9399**) and InDel (**0.8052–0.8523**). omxvar achieves SNP F1 **0.9248–0.9285** and InDel **0.7883–0.8449**; GATK achieves SNP **0.9186–0.9226** and InDel **0.7206–0.7319**. NextSeq 550 has a lower InDel F1 than the other platforms (0.8052 for DeepVariant versus ~0.85), while SNP performance is similar.

### 3.2 Paper callers compared with DeepVariant

| Caller | Source | SNP F1 (mean) | Δ SNP (DeepVariant − paper) | InDel F1 (mean) | Δ InDel (DeepVariant − paper) |
|---|---|---:|---:|---:|---:|
| **DeepVariant** | This analysis | **0.9390** | — | **0.8406** | — |
| GATK-HaplotypeCaller | Sun et al. (2024) | 0.9142 | **+0.0248** | 0.6826 | **+0.1580** |
| VarScan2 | Sun et al. (2024) | 0.9090 | **+0.0300** | 0.6777 | **+0.1630** |
| Strelka2 | Sun et al. (2024) | 0.9080 | **+0.0310** | 0.7635 | **+0.0771** |
| SNVer | Sun et al. (2024) | 0.9019 | **+0.0371** | 0.4077 | **+0.4329** |
| bcftools-mpileup | Sun et al. (2024) | 0.8824 | **+0.0566** | 0.7389 | **+0.1017** |

Mean F1 across the five platforms. Paper caller values are from Sun et al. (2024), Supplementary Table S4; DeepVariant values are from section 3.1. Difference = DeepVariant minus paper caller; positive values indicate higher F1 than the paper caller. Because caller sets and configurations differ, this comparison is contextual rather than a controlled same-configuration benchmark.

:::info
**Conclusion.** Across the five platforms, DeepVariant has the highest SNP and InDel F1 among the callers compared in this dataset, including the five callers reported by Sun et al. (2024). The gap is largest for InDel, particularly against SNVer. Given the different configurations, this supports DeepVariant as the best-performing caller in this analysis rather than a same-configuration benchmark against each paper caller.
:::

## 4. Cross-platform concordance

Against Illumina NovaSeq 6000 (`NS`) as the reference, exact normalized-allele concordance of PASS variant sites:

| Comparison vs Illumina NS | SNP F1 | InDel F1 |
|---|---:|---:|
| NX — Illumina NextSeq 550 | 0.9759 | 0.8612 |
| FA — GeneMind FASTASeq 300 | 0.9842 | 0.9238 |
| GL — GeneMind GenoLab M | 0.9850 | 0.9213 |
| SF — GeneMind SURFSeq 5000 | 0.9836 | 0.9295 |

The three GeneMind platforms show very high SNP concordance with Illumina NovaSeq (F1 **0.9836–0.9850**) and InDel concordance of **0.9213–0.9295**. NextSeq 550 has SNP F1 0.9759 but lower InDel F1 (0.8612) than NovaSeq 6000 in this dataset.

## 5. Limitations

- **One library, no replicates:** platform effects cannot be fully separated from single-library preparation variability; there are no biological or technical replicates.
- **No MGI:** CNP0005581 contains no MGI platform; PRJNA1506792 in Part 2 is the only MGI source in the series.
- **Different callers/configuration from the paper:** the paper compared five different callers; this analysis uses GATK, FreeBayes, DeepVariant and omxvar, so the comparison in section 3.2 is contextual rather than a same-configuration benchmark.
- **Output scope:** this part focuses on variant-calling accuracy and cross-platform concordance; ACMG/AMP annotation and end-to-end reporting are not part of the current hg19 result set.

## 6. Conclusion

On hg19 with the SureSelect V6 GRCh37 target, `nf-variants` gives stable performance across five platforms from one HG001 library. DeepVariant has the highest F1 on every platform; the three GeneMind platforms are highly concordant with Illumina NovaSeq, with InDel being the more sensitive part of the comparison. This is real clinical-depth evidence for consistency when switching platforms.

## References

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0005581](https://db.cngb.org/search/project/CNP0005581/)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Part 1 of this series: [Validating nf-variants on WES (P1)](/en/blogs/nf-variants-wes-validation-part1/)
- Part 2 of this series: [Validating nf-variants on WES (P2)](/en/blogs/nf-variants-wes-validation-part2/)
- Part 4 of this series: [Validating nf-variants on WES (P4)](/en/blogs/nf-variants-wes-validation-part4/)
- Part 5 of this series: [Validating nf-variants on WES (P5)](/en/blogs/nf-variants-wes-validation-part5/)
