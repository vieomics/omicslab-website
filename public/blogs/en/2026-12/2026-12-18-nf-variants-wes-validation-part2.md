---
slug: nf-variants-wes-validation-part2
title: "Validating nf-variants on whole exome sequencing (P2): PRJNA1506792 — germline performance at 100×/200×"
description: "Part 2 of the nf-variants WES validation series: germline variant-calling results on 100×/200× subsets of HG001 from PRJNA1506792 across Illumina, MGI DNBSEQ-T7 and GeneMind, compared with the NA12878 benchmark release."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part2-cover.png
updated: 2026-12-25
citations:
  - https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792
  - https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789
  - https://doi.org/10.5281/zenodo.23984550
  - https://github.com/felixfan/na12878-wes-benchmark
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
Within the nf-variants WES validation series across the three main short-read platforms in Vietnam (Illumina, MGI and GeneMind), Part 2 reports the first results: **100× and 200× subsets of HG001/NA12878 from PRJNA1506792** on Illumina NovaSeq 6000, MGI DNBSEQ-T7 and GeneMind SURFSeq 5000. Part 1 introduced the three-tier validation design and the limits of each dataset.

This is a **germline** benchmark against GIAB HG001 GRCh38 v4.2.1. Because HG001 is a normal germline reference, mosaic or low-allele-fraction somatic claims cannot be drawn from this dataset; that validation belongs to the HD832 FFPE dataset in Part 4.
:::

## 1. Dataset and scope

PRJNA1506792 / SRP723789 contains three PE150 WES runs of HG001 prepared with Agilent SureSelect V6:

- Illumina NovaSeq 6000 — SRR39986369
- MGI DNBSEQ-T7 — SRR39986368
- GeneMind SURFSeq 5000 — SRR39986367

Each platform has a separate library prepared from the same DNA stock at different times. Subsets were generated at target depths of **x100** and **x200** for each platform. Full-depth data (627–742× mean on-target) were not included in this analysis. In this series, **x100** represents the standard WES depth, while **x200** is intended for specific cases that require ultra-deep sequencing.

The truth set is **GIAB HG001 GRCh38 v4.2.1** within the **SureSelect V6 GRCh38** target regions.

:::info
**Cost-efficient short-read platforms in Vietnam.** MGI and GeneMind are increasingly used short-read sequencing platforms in Vietnam and are often more cost-efficient than Illumina in instrument and consumable costs. They are becoming common choices for affordable NGS analysis in Vietnam, and WES is one of the applications where this matters. Lower cost does not replace validation on the intended sample set and target regions; the comparisons in this series are intended as part of that evidence.
:::

## 2. Methods

- **Pipeline:** `nf-variants`, a standard Nextflow pipeline following Nextflow best practices, run on GRCh38.
- **Alignment:** BWA-MEM3.
- **Variant calling:** GATK, FreeBayes, DeepVariant and omxvar (Omicslab's internal variant caller; short for omicslab-variant-caller). Contact Omicslab for workflow configuration details.
- **Benchmarking:** against GIAB HG001 GRCh38 v4.2.1 over the SureSelect V6 target regions.

Comparison caveat: the public benchmark release uses an earlier workflow version; small version differences remain expected.

## 3. Results against GIAB v4.2.1

### 3.1 Benchmark release and all callers at x100 and x200

The per-platform table below compares GATK and DeepVariant with the benchmark release at x100 and x200.

| Platform | Depth | Caller | Our SNP F1 | Release SNP F1 | Our InDel F1 | Release InDel F1 |
|---|---|---|---:|---:|---:|---:|
| Illumina | x100 | GATK | 0.9784 | 0.9796 | 0.8603 | 0.8599 |
| Illumina | x100 | DeepVariant | 0.9887 | 0.9887 | 0.9644 | 0.9642 |
| Illumina | x200 | GATK | 0.9804 | 0.9812 | 0.8740 | 0.8739 |
| Illumina | x200 | DeepVariant | 0.9907 | 0.9907 | 0.9738 | 0.9757 |
| MGI DNBSEQ | x100 | GATK | 0.9797 | 0.9799 | 0.8428 | 0.8426 |
| MGI DNBSEQ | x100 | DeepVariant | 0.9875 | 0.9875 | 0.9601 | 0.9589 |
| MGI DNBSEQ | x200 | GATK | 0.9815 | 0.9817 | 0.8533 | 0.8539 |
| MGI DNBSEQ | x200 | DeepVariant | 0.9903 | 0.9904 | 0.9674 | 0.9650 |
| GeneMind | x100 | GATK | 0.9799 | 0.9812 | 0.9185 | 0.9193 |
| GeneMind | x100 | DeepVariant | 0.9917 | 0.9920 | 0.9852 | 0.9861 |
| GeneMind | x200 | GATK | 0.9803 | 0.9820 | 0.9215 | 0.9213 |
| GeneMind | x200 | DeepVariant | 0.9923 | 0.9923 | 0.9832 | 0.9845 |

All GATK and DeepVariant F1 values differ by at most **0.0024** from the benchmark release. GATK returns to SNP F1 **0.9784–0.9815** and InDel **0.8428–0.9215**; DeepVariant reaches SNP F1 **0.9875–0.9923** and InDel **0.9601–0.9852**.

The following summary compares all four callers averaged across the three platforms, with benchmark release values shown where available.

| Caller | x100 SNP F1 (ours / release) | x100 InDel F1 (ours / release) | x200 SNP F1 (ours / release) | x200 InDel F1 (ours / release) |
|---|---:|---:|---:|---:|
| GATK | 0.9793 / 0.9802 | 0.8739 / 0.8739 | 0.9807 / 0.9816 | 0.8829 / 0.8830 |
| DeepVariant | 0.9893 / 0.9894 | 0.9699 / 0.9697 | 0.9911 / 0.9911 | 0.9748 / 0.9751 |
| FreeBayes | 0.9651 / — | 0.7780 / — | 0.9736 / — | 0.7882 / — |
| omxvar | 0.9830 / — | 0.8928 / — | 0.9847 / — | 0.8998 / — |

“—” indicates that no corresponding benchmark release value from this comparison was available for that caller.

### 3.2 Comparison between all callers at x100 and x200

| Depth | Caller | SNP F1 (min–max, mean) | InDel F1 (min–max, mean) |
|---|---|---:|---:|
| x100 | GATK | 0.9784–0.9799 (0.9793) | 0.8428–0.9185 (0.8739) |
| x100 | DeepVariant | 0.9875–0.9917 (0.9893) | 0.9601–0.9852 (0.9699) |
| x100 | FreeBayes | 0.9592–0.9716 (0.9651) | 0.7387–0.8321 (0.7780) |
| x100 | omxvar | 0.9817–0.9848 (0.9830) | 0.8593–0.9351 (0.8928) |
| x200 | GATK | 0.9803–0.9815 (0.9807) | 0.8533–0.9215 (0.8829) |
| x200 | DeepVariant | 0.9903–0.9923 (0.9911) | 0.9674–0.9832 (0.9748) |
| x200 | FreeBayes | 0.9687–0.9766 (0.9736) | 0.7446–0.8413 (0.7882) |
| x200 | omxvar | 0.9843–0.9855 (0.9847) | 0.8684–0.9375 (0.8998) |

DeepVariant leads on both SNP and InDel. omxvar improves over GATK alone but does not surpass DeepVariant; FreeBayes has good SNP recall but lower precision and substantially lower InDel F1. GeneMind gives the highest values at both depths in this dataset (InDel F1 up to 0.9852 at x100).

### 3.3 Cross-platform concordance and improvement from x100 to x200

Against Illumina as the reference, exact normalized-allele concordance of PASS variant sites (site-level F1):

| Depth | Caller | MGI SNP F1 | MGI InDel F1 | GeneMind SNP F1 | GeneMind InDel F1 |
|---|---|---|---:|---:|---:|
| x100 | GATK | 0.9809 | 0.8544 | 0.9718 | 0.8595 |
| x100 | DeepVariant | 0.9846 | 0.9150 | 0.9836 | 0.9278 |
| x100 | omxvar | 0.9826 | 0.8635 | 0.9780 | 0.8873 |
| x200 | GATK | 0.9835 | 0.8754 | 0.9736 | 0.8775 |
| x200 | DeepVariant | 0.9863 | 0.9230 | 0.9851 | 0.9393 |
| x200 | omxvar | 0.9851 | 0.8843 | 0.9799 | 0.9042 |

SNP concordance across the three platforms is very high at both depths (F1 ~0.97–0.986), while InDel is more sensitive: MGI versus Illumina reaches SNP F1 0.9846–0.9863 and InDel 0.9150–0.9230 with DeepVariant, and GeneMind reaches SNP F1 0.9836–0.9851 and InDel 0.9278–0.9393. This agrees with the observations in the benchmark release: SNPs are stable across platforms, whereas InDel varies more with platform and caller.

Comparing x100 with x200, mean F1 improves for every caller. For SNP, the gain is +0.0014 for GATK, +0.0018 for DeepVariant, +0.0085 for FreeBayes and +0.0017 for omxvar. For InDel, the gain is larger: +0.0090 for GATK, +0.0049 for DeepVariant, +0.0102 for FreeBayes and +0.0070 for omxvar. Cross-platform site-level concordance also improves slightly from x100 to x200, mainly for InDel: against Illumina, MGI InDel F1 increases by +0.0210 for GATK, +0.0080 for DeepVariant and +0.0208 for omxvar, while GeneMind InDel F1 increases by +0.0180, +0.0115 and +0.0169 respectively. SNP concordance changes only slightly (+0.0015 to +0.0026). The cross-platform table reports the callers with matched site-level values available for this comparison.

Across Illumina, MGI and GeneMind, DeepVariant (Google) achieved mean SNP F1 **0.9893–0.9911** and InDel F1 **0.9699–0.9748** at x100/x200, while omxvar (Vieomics) achieved SNP F1 **0.9830–0.9847** and InDel F1 **0.8928–0.8998**. The spread across the three platforms was small for both callers, especially for SNP (DeepVariant range 0.9875–0.9923; omxvar range 0.9817–0.9855 across both depths and all platforms), while InDel varied more. In other words, in this dataset the choice of platform (GeneMind, MGI or Illumina) changed the result less than the choice of caller, and DeepVariant kept a modest SNP advantage over omxvar with a larger InDel gap. These observations support considering cost-effectiveness alongside analytical performance, while still validating each intended assay on the chosen platform.

## 4. Limitations

- **Germline only:** HG001 is a normal reference; there is no tumour/matched normal or truth set for somatic/mosaic variants. The 100×/200× subsets are not used to claim low-VAF somatic sensitivity.
- **One seed:** subsets use a single sampling seed; seed-to-seed variability and full-depth data were not evaluated here.
- **Library design:** the three libraries were prepared separately from the same DNA stock at different times; platform differences include library-preparation and storage effects.
- **Output scope:** this part reports variant calling and GIAB/cross-platform benchmarking; ACMG/AMP annotation and end-to-end reporting were not part of this benchmark pass.
- The public benchmark release on Zenodo/GitHub is a dataset and analysis release; at the time of writing it is not accompanied by a peer-reviewed journal article.

## 5. Conclusion

`nf-variants` reproduces the HG001 benchmark release at both 100× and 200× for GATK and DeepVariant and shows high concordance among Illumina, MGI DNBSEQ-T7 and GeneMind. This provides the baseline for Part 3 (same-library HG001 on hg19) and Part 4 (HD832 FFPE).

## References

- NCBI BioProject PRJNA1506792 and SRA study SRP723789. [BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792), [SRA](https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789)
- na12878-wes-benchmark (v1.1.0). Zenodo. [doi:10.5281/zenodo.23984550](https://doi.org/10.5281/zenodo.23984550)
- GitHub repository: [github.com/felixfan/na12878-wes-benchmark](https://github.com/felixfan/na12878-wes-benchmark)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Part 1 of this series: [Validating nf-variants on WES (P1)](/en/blogs/nf-variants-wes-validation-part1/)
- Part 3 of this series: [Validating nf-variants on WES (P3)](/en/blogs/nf-variants-wes-validation-part3/)
- Part 4 of this series: [Validating nf-variants on WES (P4)](/en/blogs/nf-variants-wes-validation-part4/)
