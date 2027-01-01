---
slug: nf-variants-wes-validation-part5
title: "Validating nf-variants on whole exome sequencing (P5): GeneMind SURFSeq 5000 on par with Illumina NovaSeq 6000 in germline WES variant calling"
description: "Part 5 of the nf-variants WES validation series: the five-platform HG001 library from CNP0005581 realigned to GRCh38 and benchmarked with the Part 2 criteria; GeneMind SURFSeq 5000 is on par with Illumina NovaSeq 6000, and the Part 3 hg19 F1 difference is examined through the truth set and evaluation protocol."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part5-cover.png
updated: 2027-01-01
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://www.nist.gov/programs-projects/genome-bottle
  - https://github.com/Illumina/hap.py
---

:::info
Part 5 of the `nf-variants` WES validation series returns to the **CNP0005581** dataset from Part 3: one Agilent SureSelect V6 library from HG001/NA12878 split across five platforms — Illumina NovaSeq 6000 (`NS`), Illumina NextSeq 550 (`NX`), and GeneMind FASTASeq 300 (`FA`), GenoLab M (`GL`) and SURFSeq 5000 (`SF`).

Part 3 followed Sun et al. (2024) on **hg19/GRCh37** and reported lower absolute F1 than Part 2. Part 5 realigns the same reads to **GRCh38** and benchmarks them with the **Part 2 criteria** (GRCh38, SureSelect V6 GRCh38 target, GIAB HG001 GRCh38 v4.2.1 truth, hap.py `vcfeval`). The matched comparison places GeneMind SURFSeq 5000 within 0.05 percentage points of Illumina NovaSeq 6000 on both SNP and InDel F1 in this single library.
:::

## 1. Why a matched comparison is needed

Part 2 benchmarked HG001 WES from PRJNA1506792 on GRCh38 and found that platform differences were smaller than caller differences. Part 3 kept the hg19/GRCh37 design of Sun et al. (2024) for CNP0005581 and reproduced the paper closely: the five-platform mean GATK-HC SNP F1 was **0.9209** (paper 0.9142) and InDel F1 was **0.7281** (paper 0.6826).

The absolute F1 values in Part 2 and Part 3, however, come from different reference builds, truth releases, target BEDs and hap.py settings. Part 5 asks a narrower question: when the Part 3 reads are aligned to GRCh38 and evaluated with the Part 2 protocol, does the platform conclusion hold, and does GeneMind SURFSeq 5000 perform on par with Illumina NovaSeq 6000?

## 2. Dataset and design

| Sample code | Platform | Instrument | Role in this comparison |
|---|---|---|---|
| `NS` | Illumina | NovaSeq 6000 | Reference platform |
| `NX` | Illumina | NextSeq 550 | Comparison |
| `FA` | GeneMind | FASTASeq 300 | Comparison |
| `GL` | GeneMind | GenoLab M | Comparison |
| `SF` | GeneMind | SURFSeq 5000 | Comparison |

- **Input:** the five Part 3 hg19 CRAMs from one SureSelect V6 HG001 library (about 182–187× over the V6 target length before on-target adjustment).
- **Reference:** Broad GRCh38 (`Homo_sapiens_assembly38.fasta`).
- **Target:** Agilent SureSelect Human All Exome V6 GRCh38 target BED, padding 0.
- **Truth:** GIAB HG001 GRCh38 v4.2.1.
- **Caller:** DeepVariant 1.10.0 (`WES` model).
- **Evaluation:** hap.py 0.3.15 with `--engine vcfeval`, GIAB truth confident BED (`-f`) and SureSelect V6 GRCh38 target BED (`-T`), matching the Part 2 protocol.

## 3. Methods

### 3.1 Why realign rather than lift over

GIAB truth sets and Agilent target BEDs are defined separately for GRCh37 and GRCh38, and their evaluated truth totals differ. Lifting over hg19 calls would move coordinates but keep alignment and variant-representation choices made on hg19, and a lifted-over target BED would not be the same as the GRCh38 design file.

The matched rerun therefore started from the same reads: hg19 CRAM → BAM/FASTQ → BWA-MEM3 on the GRCh38 alt-aware index → dupblaster → mako → DeepVariant 1.10.0 `WES`. This keeps the input reads constant and changes the reference build, target BED, truth set and evaluation protocol together.

## 4. Results

### 4.1 Five platforms against GIAB HG001 GRCh38 v4.2.1

| Platform (sample) | SNP recall / precision | SNP F1 | InDel recall / precision | InDel F1 |
|---|---:|---:|---:|---:|
| `NS` — Illumina NovaSeq 6000 | 97.95% / 99.63% | 0.9878 | 94.45% / 97.61% | 0.9600 |
| `NX` — Illumina NextSeq 550 | 97.27% / 99.33% | 0.9829 | 83.07% / 96.04% | 0.8908 |
| `FA` — GeneMind FASTASeq 300 | 97.90% / 99.59% | 0.9873 | 94.08% / 97.40% | 0.9571 |
| `GL` — GeneMind GenoLab M | 97.87% / 99.54% | 0.9870 | 94.05% / 97.31% | 0.9565 |
| `SF` — GeneMind SURFSeq 5000 | 98.03% / 99.63% | **0.9882** | 94.65% / 97.50% | **0.9605** |
| **Five-platform mean** | **97.80% / 99.54%** | **0.9867** | **92.06% / 97.17%** | **0.9450** |

*Table 1 — DeepVariant 1.10.0 (`WES`) on the five CNP0005581 samples realigned to GRCh38, evaluated with the Part 2 protocol. Evaluated truth totals: 46,230 SNPs and 3,496 InDels.*

In this library, GeneMind SURFSeq 5000 (`SF`) has SNP F1 **0.9882** and InDel F1 **0.9605**, compared with **0.9878** and **0.9600** for Illumina NovaSeq 6000 (`NS`). The differences are 0.04 and 0.05 percentage points in favour of `SF`; with one library and no replicates, this is best read as **on par**, not as evidence that one platform is better than the other. The other two GeneMind platforms (`FA`, `GL`) are also within 0.0012 SNP F1 and 0.0040 InDel F1 of `NS`. NextSeq 550 (`NX`) has similar SNP F1 (0.9829) but lower InDel F1 (0.8908), mainly through lower InDel recall (83.07%).

### 4.2 Consistency with Part 2

| Platform | Part 5 sample | Part 2 comparator | Δ SNP F1 | Δ InDel F1 |
|---|---|---|---:|---:|
| NovaSeq 6000 | `NS` | Illumina 100× | −0.08 pp | −0.44 pp |
| NovaSeq 6000 | `NS` | Illumina 200× | −0.28 pp | −1.38 pp |
| SURFSeq 5000 | `SF` | GeneMind 100× | −0.35 pp | −2.47 pp |
| SURFSeq 5000 | `SF` | GeneMind 200× | −0.41 pp | −2.26 pp |

*Table 2 — Part 5 matched rerun compared with Part 2 DeepVariant results. Δ = Part 5 − Part 2; negative values indicate a lower F1 in the Part 5 matched rerun.*

The matched rerun stays within **0.41 percentage points for SNP F1** and **2.47 points for InDel F1** of Part 2. In Part 2, DeepVariant reached SNP F1 0.9887/InDel 0.9644 for Illumina at 100× and 0.9907/0.9738 at 200×; GeneMind SURFSeq 5000 reached 0.9917/0.9852 at 100× and 0.9923/0.9832 at 200×. The small negative deltas in the Part 5 rerun are consistent with differences between a single real clinical-depth library and the separate Part 2 libraries, plus the GRCh37-to-GRCh38 realignment; they do not change the caller or platform ranking.

### 4.3 Concordance with Illumina NovaSeq 6000

The matched GRCh38 rerun in this analysis reports per-platform accuracy against GIAB, not a new site-level cross-platform concordance table. For context, Table 3 collects concordance measurements from Part 3 (hg19, same library) and Part 2 (GRCh38, separate libraries) for DeepVariant.

| Dataset and build | Comparison | SNP site F1 | InDel site F1 |
|---|---|---:|---:|
| Part 3, hg19, same library | `SF` vs `NS` | 0.9836 | 0.9295 |
| Part 2, GRCh38, 100× | GeneMind vs Illumina | 0.9836 | 0.9278 |
| Part 2, GRCh38, 200× | GeneMind vs Illumina | 0.9851 | 0.9393 |

*Table 3 — Site-level concordance of PASS calls (normalized-allele F1). Values are from the Part 3 and Part 2 analyses; they are not from the matched GRCh38 rerun.*

Across these analyses, GeneMind SURFSeq 5000 and Illumina NovaSeq 6000 show similar accuracy against GIAB and similar site-level concordance, with InDel concordance lower than SNP concordance as in the rest of the series.

## 5. Why the Part 3 hg19 F1 was lower

The same five libraries and the same `nf-variants` workflow give markedly different absolute F1 depending on the benchmark build and protocol:

| Metric | Part 3 hg19 | Part 5 GRCh38 matched |
|---|---:|---:|
| DeepVariant SNP F1 range | 0.9367–0.9399 | 0.9829–0.9882 |
| DeepVariant InDel F1 range | 0.8052–0.8523 | 0.8908–0.9605 |
| DeepVariant five-platform mean SNP / InDel F1 | 0.9390 / 0.8406 | 0.9867 / 0.9450 |
| GATK-HC five-platform mean SNP / InDel F1 | 0.9209 / 0.7281 | — |

*Table 4 — The same CNP0005581 libraries under the hg19/GRCh37 benchmark used in Part 3 and the GRCh38/Part 2-matched benchmark used in Part 5. The GATK-HC row is shown only for the hg19 protocol; GATK was not part of the matched GRCh38 rerun.*

The matched rerun shows that the lower hg19 F1 is not a caller or pipeline regression: the same reads and DeepVariant model recover Part 2-level performance once evaluated on GRCh38 with the Part 2 protocol. Two things differ at the same time — the truth set/evaluation target and the evaluation protocol.

### 5.1 What differs in the truth set

To quantify the truth-set difference, the public GIAB HG001 GRCh37 and GRCh38 v4.2.1 benchmark BEDs were intersected with the corresponding SureSelect V6 target BEDs used in this series. Interval counts and lengths are shown in Table 5; evaluated truth totals are the hap.py totals recorded in the two benchmark records.

| Metric | GRCh37 (hg19) | GRCh38 | Comparison |
|---|---:|---:|---|
| SureSelect V6 target intervals / length | 243,190 / 60.46 Mb | 243,559 / 60.51 Mb | GRCh38 +0.08% length |
| Truth confident BED intervals / length | 636,862 / 2.50 Gb | 648,870 / 2.51 Gb | GRCh38 +0.42% length |
| Target ∩ truth BED intervals / length | 225,365 / 54.51 Mb | 226,786 / 54.76 Mb | GRCh38 +0.46% length |
| Fraction of target inside truth BED | 90.17% | 90.50% | GRCh38 +0.33 pp |
| Evaluated truth SNPs | 47,165 | 46,230 | GRCh37 +935 (+2.0%) |
| Evaluated truth InDels | 3,950 | 3,496 | GRCh37 +454 (+13.0%) |
| InDel share of evaluated truth | 7.73% | 7.03% | GRCh37 +0.70 pp |

*Table 5 — Truth-set and target-region metrics for the two benchmarks. The GRCh37 target ∩ truth region is slightly smaller, but contains more truth SNPs and substantially more truth InDels; the hg19 truth set also has a higher InDel share. BED interval counts and lengths were calculated from the public GIAB HG001 v4.2.1 benchmark BEDs and the SureSelect V6 target BEDs; evaluated truth totals are from the hap.py benchmark records.*

The hg19 benchmark therefore evaluates slightly fewer target bases (54.51 versus 54.76 Mb) against **935 more truth SNPs (+2.0%) and 454 more truth InDels (+13.0%)**, with a higher InDel share (7.73% versus 7.03%). A larger truth burden can reduce recall and changes how indel representation is compared, especially where the two builds place an indel differently.

However, the truth-set difference alone does not account for the whole F1 gap. In the hg19 GATK-HC record, where recall and precision are available, recall remained relatively high while precision was much lower:

- SNP: recall **96.47%**, precision **88.17%** (NovaSeq 6000 `NS`).
- InDel: recall **86.66%**, precision **63.33%** (NovaSeq 6000 `NS`).

That pattern points to additional query calls being counted as false positives, not only missed truth variants. Several protocol differences contribute to that in the hg19 comparison: the hg19-index alignment context lacks the alt-aware GRCh38 index used in the Part 2-matched rerun; the evaluation settings recorded for the two analyses differ — the Part 2-matched rerun used padding 0, explicit `-f` truth BED, `-T` target BED and `--engine vcfeval`, while the hg19 record lists `--pass-only` without those explicit flags, and the current pipeline's default benchmark path pads target intervals — and the target BED and confident BED differ between builds. We have not partitioned the exact contribution of each factor here; the matched rerun measures their combined effect.

### 5.2 What this means for comparing parts

The hg19 result remains useful for a different question: it reproduces Sun et al. (2024) closely on the same hg19 setup. It should not be compared directly with Part 2 GRCh38 values, because that mixes reference builds, truth releases, target BEDs and evaluation settings. The valid cross-part comparison is the Part 5 GRCh38 matched rerun, which returns to Part 2-level accuracy and supports the platform conclusion.

## 6. Limitations

- **One library, no replicates:** all five samples come from one HG001 library split across platforms. Platform effects cannot be fully separated from single-library variation, and the 0.04–0.05 percentage-point difference between `SF` and `NS` cannot establish equivalence or superiority.
- **One sample and one caller in the matched rerun:** the Part 5 GRCh38 comparison uses HG001 and DeepVariant only. GATK, FreeBayes and omxvar were not rerun under the matched GRCh38 protocol; Part 3 hg19 results for those callers are not directly comparable.
- **No MGI:** CNP0005581 contains no MGI data; PRJNA1506792 in Part 2 remains the only MGI source in the series.
- **Truth-set and protocol effects are combined:** Table 5 quantifies the truth-set differences, but their individual contributions relative to hap.py flags, target padding and hg19 alignment context were not separated.
- **Scope:** these are germline small-variant results on a single reference sample (HG001). They do not establish low-VAF/somatic performance, ACMG/AMP annotation performance, or clinical validity.

## 7. Conclusion

When the CNP0005581 libraries from Part 3 are realigned to GRCh38 and evaluated with the Part 2 criteria, `nf-variants` with DeepVariant returns to Part 2-level accuracy: five-platform mean SNP F1 **0.9867** and InDel F1 **0.9450**. In this single library, GeneMind SURFSeq 5000 is on par with Illumina NovaSeq 6000 — SNP F1 **0.9882 versus 0.9878** and InDel F1 **0.9605 versus 0.9600** — and the other GeneMind platforms are close as well. The lower absolute F1 reported in Part 3 is explained by the hg19/GRCh37 benchmark context: the hg19 truth set contains more truth variants, especially InDels (+13.0%), and the evaluation protocol differs. Part 3 stays valid as a reproduction of Sun et al. (2024); Part 5 provides the matched GRCh38 comparison with Part 2.

## References

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0005581](https://db.cngb.org/search/project/CNP0005581/)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Illumina. hap.py vcfeval benchmarking tool. [github.com/Illumina/hap.py](https://github.com/Illumina/hap.py)
- Part 1 of this series: [Validating nf-variants on WES (P1)](/en/blogs/nf-variants-wes-validation-part1/)
- Part 2 of this series: [Validating nf-variants on WES (P2)](/en/blogs/nf-variants-wes-validation-part2/)
- Part 3 of this series: [Validating nf-variants on WES (P3)](/en/blogs/nf-variants-wes-validation-part3/)
- Part 4 of this series: [Validating nf-variants on WES (P4)](/en/blogs/nf-variants-wes-validation-part4/)
