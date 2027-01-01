---
slug: nf-variants-wes-validation-part4
title: "Validating nf-variants on whole exome sequencing (P4): HD832 FFPE — tumour-only panel sensitivity and replicate concordance (hg19)"
description: "Part 4 of the nf-variants WES validation series: the HD832 Horizon OncoSpan FFPE reference across nine Illumina and GeneMind runs, tumour-only analysis on hg19 following Sun et al. (2024), evaluation against the Horizon/ddPCR truth set, and biological versus technical replicate comparisons."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part4-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0003701/
---

:::info
Within the nf-variants WES validation series across the three main short-read platforms in Vietnam (Illumina, MGI and GeneMind), Part 4 validates `nf-variants` on the **HD832 Horizon OncoSpan FFPE** reference material from project CNP0003701. This is a tumour FFPE reference, not a germline sample, and its truth set covers only a small part of the exome: **234 SNPs and 23 InDels** within the SureSelect V8 target regions, plus **24 variants confirmed by ddPCR** with allele fractions from 1% to 100%.

The analysis keeps **hg19/GRCh37** and the SureSelect V8 hg19 target, as in the original study by Sun et al. (2024), and runs the FFPE/tumour-only path of `nf-variants` on nine runs across three platforms.
:::

## 1. Dataset and design

| Sample group | Platform | Number of runs |
|---|---|---:|
| `GenoLab_M` | GeneMind GenoLab M | 4: `R1`, `R2_1`, `R2_2`, `R2_3` |
| `Novaseq_6000` | Illumina NovaSeq 6000 | 4: `R1`, `R2_1`, `R2_2`, `R2_3` |
| `NextSeq_550` | Illumina NextSeq 550 | 1: `R1` |

- **Sample:** HD832 Horizon Discovery OncoSpan FFPE
- **Reference:** Broad hg19 (GRCh37)
- **Target:** Agilent SureSelect Human All Exome V8 hg19 target regions (V8 refers to the Agilent SureSelect V8 capture kit, not a caller version)
- **Input:** public hg19 data from CNP0003701
- **Design:** two biological replicates (`R1` and `R2`) plus technical replicates of the `R2` library (`R2_1`, `R2_2`, `R2_3`) on GeneMind GenoLab M and Illumina NovaSeq 6000

## 2. Methods

The analysis uses the FFPE/tumour-only path of `nf-variants`, a standard Nextflow pipeline following Nextflow best practices, on hg19:

- **Variant calling:** GATK-HC, GATK Mutect2, DeepSomatic, FreeBayes and omxvar (somatic; Omicslab's internal variant caller, short for omicslab-variant-caller). Contact Omicslab for workflow configuration details.
- **Evaluation:** the input data are WES; the truth set is a targeted panel within the SureSelect V8 regions. Comparison is against the 257 truth variants (234 SNP, 23 InDel) in those regions and the 24 ddPCR variants. Because the truth set is a targeted panel, calls outside the 257 variants are not equivalent to genome-wide false positives; the metrics below are **detection sensitivity on the panel**, not genome-wide precision, and InDel recall is based on only 23 truth InDels. DeepVariant was not part of this FFPE comparison; DeepSomatic is the somatic caller from Google included here.

## 3. GATK-HC results (SureSelect V8 target)

| Sample | SNP /234 (ours) | SNP /234 (paper) | InDel /23 (ours) | InDel /23 (paper) | ddPCR /24 (ours) | ddPCR /24 (paper) |
|---|---:|---:|---:|---:|---:|---:|
| GenoLab_M_R1 | 227 (0.9701) | 230 (0.9829) | 19 (0.8261) | 19 (0.8261) | 15 (0.6250) | 18 (0.7500) |
| GenoLab_M_R2_1 | 222 (0.9487) | 226 (0.9658) | 20 (0.8696) | 20 (0.8696) | 14 (0.5833) | 16 (0.6667) |
| GenoLab_M_R2_2 | 221 (0.9444) | 223 (0.9530) | 18 (0.7826) | 20 (0.8696) | 13 (0.5417) | 16 (0.6667) |
| GenoLab_M_R2_3 | 226 (0.9658) | 228 (0.9744) | 21 (0.9130) | 20 (0.8696) | 16 (0.6667) | 17 (0.7083) |
| NextSeq_550_R1 | 227 (0.9701) | 228 (0.9744) | 21 (0.9130) | 20 (0.8696) | 17 (0.7083) | 17 (0.7083) |
| Novaseq_6000_R1 | 228 (0.9744) | 230 (0.9829) | 20 (0.8696) | 19 (0.8261) | 15 (0.6250) | 17 (0.7083) |
| Novaseq_6000_R2_1 | 230 (0.9829) | 230 (0.9829) | 22 (0.9565) | 22 (0.9565) | 20 (0.8333) | 20 (0.8333) |
| Novaseq_6000_R2_2 | 228 (0.9744) | 227 (0.9701) | 21 (0.9130) | 21 (0.9130) | 17 (0.7083) | 16 (0.6667) |
| Novaseq_6000_R2_3 | 227 (0.9701) | 228 (0.9744) | 21 (0.9130) | 22 (0.9565) | 17 (0.7083) | 19 (0.7917) |

Each cell shows the number of detected truth variants and sensitivity in parentheses; denominators are in the column headers.

- **Nine-sample mean:** SNP **0.9668** (paper 0.9734); InDel **0.8841** (paper 0.8841); ddPCR **16.0/24 = 0.6667** (paper 17.33/24 = 0.7222).
- `Novaseq_6000_R2_1` matches the paper exactly for SNP, InDel and ddPCR.
- GATK-HC is reported mainly for sensitivity comparison on the truth panel and should not be read as genome-wide precision.

### 3.1 GATK-HC metric summary

| Metric | Our nine-sample mean | Paper nine-sample mean | Δ (ours − paper) | Our range | Paper range |
|---|---:|---:|---:|---:|---:|
| SNP sensitivity | 0.9668 | 0.9734 | **−0.0066** | 0.9444–0.9829 | 0.9530–0.9829 |
| InDel sensitivity | 0.8841 | 0.8841 | **0.0000** | 0.7826–0.9565 | 0.8261–0.9565 |
| ddPCR sensitivity | 0.6667 | 0.7222 | **−0.0556** | 0.5417–0.8333 | 0.6667–0.8333 |

| Platform | Runs | SNP (ours / paper) | InDel (ours / paper) | ddPCR (ours / paper) |
|---|---:|---:|---:|---:|
| GeneMind GenoLab M | 4 | 0.9573 / 0.9690 | 0.8478 / 0.8587 | 0.6042 / 0.6979 |
| Illumina NovaSeq 6000 | 4 | 0.9754 / 0.9776 | 0.9130 / 0.9130 | 0.7188 / 0.7500 |
| Illumina NextSeq 550 | 1 | 0.9701 / 0.9744 | 0.9130 / 0.8696 | 0.7083 / 0.7083 |

## 4. omxvar somatic results (SureSelect V8 target)

### 4.1 Individual callers and omxvar (nine-sample mean)

| Caller / tool | SNP recall | InDel recall | ddPCR | Mean PASS calls/sample |
|---|---:|---:|---:|---:|
| omxvar (somatic) | 0.9777 | 0.8599 | 0.8194 | 56,293 |
| GATK-HC (for reference) | 0.9668 | 0.8841 | 0.6667 | 111,891 |
| GATK Mutect2 | 0.9378 | 0.6957 | 0.7870 | 46,325 |
| FreeBayes | 0.8770 | 0.7246 | 0.3750 | 32,420 |
| DeepSomatic (Google) | 0.7460 | 0.2464 | 0.6435 | 36,324 |

:info:
**Reading the FFPE comparison.** These numbers are panel-based detection sensitivity on HD832 FFPE WES data, not a whole-exome or head-to-head ranking of tools. The truth set contains only 234 SNPs, 23 InDels and 24 ddPCR variants; InDel recall is based on a very small denominator, and FFPE/tumour-only low-allele-fraction variants are difficult to call. Callers also differ in purpose and configuration — for example, DeepSomatic is a general somatic caller, whereas omxvar is being developed mainly for FFPE/tumour-only data — and this analysis did not tune each tool identically. The table should therefore be read under these evaluation criteria and not used to overstate or generalize any tool's performance on full WES or other datasets.
:::

omxvar (somatic) reaches SNP recall 0.9777, InDel recall 0.8599 and ddPCR 0.8194 with about 56,293 PASS calls per sample. A broader configuration raises recall to SNP **0.9839**, InDel **0.9324** and ddPCR **0.8287**, but more than doubles the call count to **121,411** per sample. In this evaluation omxvar therefore remains the best-balanced option; broader configurations would require stricter filtering first.

### 4.2 omxvar per sample

At the individual-sample level, omxvar achieves:

- **SNP:** 224–232/234 (0.957–0.991; mean 0.9777)
- **InDel:** 19–21/23 (0.826–0.913; mean 0.8599)
- **ddPCR:** 18–22/24 (0.750–0.917; mean 0.8194)

## 5. Replicate concordance

Direct comparison of PASS records between the omxvar VCFs of each replicate, using the `chrom, pos, ref, alt` key after the pipeline's normalization step. `Site F1` is computed over all PASS variants; `truth-hit F1` is computed only over the intersection of truth variants detected in both runs:

| Platform | Pair | Type | Site F1 | Truth-hit F1 | Shared truth |
|---|---|---|---:|---:|---:|
| GeneMind GenoLab M | R1 vs R2_1 | biological | 0.8287 | 0.9819 | 244/257 |
| GeneMind GenoLab M | R2_1 vs R2_2 | technical | 0.8277 | 0.9754 | 238/257 |
| GeneMind GenoLab M | R2_2 vs R2_3 | technical | 0.8423 | 0.9817 | 241/257 |
| GeneMind GenoLab M | R2_1 vs R2_3 | technical | 0.8245 | 0.9817 | 242/257 |
| Illumina NovaSeq 6000 | R1 vs R2_1 | biological | 0.8834 | 0.9901 | 249/257 |
| Illumina NovaSeq 6000 | R2_1 vs R2_2 | technical | 0.8841 | 0.9940 | 249/257 |
| Illumina NovaSeq 6000 | R2_2 vs R2_3 | technical | 0.8853 | 0.9920 | 247/257 |
| Illumina NovaSeq 6000 | R2_1 vs R2_3 | technical | 0.8816 | 0.9900 | 247/257 |

Summary by platform:

| Platform | Pairs | Site F1 mean (range) | Truth-hit F1 mean (range) | Shared truth |
|---|---:|---:|---:|---:|
| GeneMind GenoLab M | 4 | 0.8308 (0.8245–0.8423) | 0.9802 (0.9754–0.9819) | 238–244/257 |
| Illumina NovaSeq 6000 | 4 | 0.8836 (0.8816–0.8853) | 0.9915 (0.9900–0.9940) | 247–249/257 |

Both platforms have 238–249/257 truth variants detected in both runs of a pair. On NovaSeq 6000, technical pairs have `truth-hit F1` 0.9900–0.9940 versus 0.9901 for the biological pair; on GenoLab M, technical pairs reach 0.9754–0.9819 versus 0.9819. The differences are very small and not consistently directional: the current data do not clearly reproduce the claim that technical replicates perform better than biological replicates, and more replicates would be needed to test it. NextSeq 550 has only one run, so no replicate comparison was possible.

## 6. Limitations

- **Partial truth set:** the 257 truth variants + 24 ddPCR variants cover only a small fraction of the exome; precision is not genome-wide precision.
- **FFPE/tumour-only, no matched normal:** results are subject to FFPE context, low allele fractions and the absence of germline control from a matched normal sample.
- **GATK-HC comparison:** the GATK-HC results are not equivalent to the paper's filtered GATK-HC VCF.
- **Input:** the analysis used the public hg19 input data from the original study.
- **Unbalanced platform design:** only one NextSeq 550 run; the dataset contains no MGI data.

## 7. Conclusion

HD832 shows that `nf-variants` operates on a challenging FFPE sample, with high truth-variant and ddPCR detection sensitivity when using omxvar somatic. On hg19 with the SureSelect V8 target, GATK-HC matches the paper's InDel sensitivity and comes close for SNP/ddPCR; omxvar somatic reaches higher ddPCR recall but trades off a larger call count. This is the final validation step showing that the pipeline can handle both germline and FFPE tumour data.

For GeneMind specifically, GATK-HC on this HD832 FFPE dataset shows slightly lower sensitivity than Illumina NovaSeq 6000 — SNP 0.9573 vs 0.9754, InDel 0.8478 vs 0.9130 and ddPCR 0.6042 vs 0.7188 — consistent with the direction reported in the original paper. With omxvar somatic, GeneMind retains high truth-hit F1 (0.9802) but lower site-level replicate concordance than NovaSeq (0.8308 vs 0.8836). GeneMind therefore remains a viable option for WES in this series, while these FFPE results support validating it on the intended assay — especially for InDel and low-allele-fraction/ddPCR targets — rather than assuming equivalence with Illumina in every context.

## References

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0003701](https://db.cngb.org/search/project/CNP0003701/)
- Part 1 of this series: [Validating nf-variants on WES (P1)](/en/blogs/nf-variants-wes-validation-part1/)
- Part 2 of this series: [Validating nf-variants on WES (P2)](/en/blogs/nf-variants-wes-validation-part2/)
- Part 3 of this series: [Validating nf-variants on WES (P3)](/en/blogs/nf-variants-wes-validation-part3/)
- Part 5 of this series: [Validating nf-variants on WES (P5)](/en/blogs/nf-variants-wes-validation-part5/)
