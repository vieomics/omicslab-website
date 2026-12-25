---
slug: nf-variants-wes-validation-part1
title: "Validation nf-variants on whole exome sequencing (P1): HG001, HD832 and the GIAB gold standard across Illumina, MGI and GeneMind"
description: "Part 1 of the nf-variants WES validation series: two reference samples (HG001/NA12878 and HD832) from three public datasets on Illumina, MGI and GeneMind platforms, benchmarked against the GIAB v4.2.1 gold standard and a Horizon OncoSpan/ddPCR truth set — what each dataset can and cannot establish."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part1-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://db.cngb.org/search/project/CNP0003701/
  - https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792
  - https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789
  - https://doi.org/10.5281/zenodo.23984550
  - https://github.com/felixfan/na12878-wes-benchmark
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
`nf-variants` is the Omicslab pipeline that runs variant analysis from alignment and variant calling through ACMG/AMP annotation to a results report on public WES data. It is implemented as a standard Nextflow pipeline following Nextflow best practices. This series focuses on whole exome sequencing across the three main short-read sequencing platforms commonly used in Vietnam — Illumina, MGI and GeneMind (a newer platform option in the Vietnamese market) — aiming to show that data from these platforms are highly concordant under one workflow and can be used interchangeably when quality requirements are met.

When input data meet quality requirements and an analysis has already been published, `nf-variants` also reproduces comparable results, demonstrating reliable independent validation capability.

Part 1 focuses on three points:

1. **How Omicslab approaches validation:** from raw reads to the final variant list, under one workflow with the reference build matched to each original dataset (GRCh38 for PRJNA1506792; hg19/GRCh37 for CNP0005581 and HD832).
2. **Validation datasets aligned with international practice:** public data with accession numbers, the GIAB v4.2.1 benchmark and internationally used comparison criteria.
3. **Scope and limitations:** what each dataset can and cannot establish; detailed accuracy and concordance results are reserved for Part 2 onward.
:::

## 1. Validating the nf-variants pipeline for whole exome sequencing of short reads

A pipeline validation is only as strong as the data behind it and the measures that connect the input data to the final variant list. For `nf-variants`, a credible validation needs public data with accession numbers that a reader can inspect independently, truth sets at several levels of stringency, and quantitative metrics that track reliability from raw reads through alignment and variant calling to annotation.

No single project compares all three platforms — Illumina, MGI and GeneMind — on the same library. The series therefore uses three datasets that complement one another under one workflow, with the reference genome build matched to each original dataset: GRCh38 for PRJNA1506792 and hg19/GRCh37 for CNP0005581 and HD832 to stay faithful to the original studies, while noting the limits each dataset places on the conclusions that can be drawn. The approach has three validation tiers, shown below and in Figure 1.

![Three-tier validation design: GIAB truth set, cross-platform concordance, and difficult samples with end-to-end QC](./imgs/nf-variants-wes-validation-three-tiers.png)

*Figure 1 — Three-tier validation design. Tier 1 compares HG001/NA12878 with GIAB v4.2.1; tier 2 uses Illumina as the reference point for MGI and GeneMind; tier 3 evaluates FFPE material, low-allele-frequency variants and replicate variability on HD832, tracking quality metrics from raw reads to report.*

### 1.1 Comparison with a stringent gold-standard truth set

Assess variant-calling accuracy on HG001/NA12878 against Genome in a Bottle (GIAB) v4.2.1. How closely `nf-variants` reproduces the truth set directly strengthens confidence in the variant-calling step.

### 1.2 Cross-platform concordance

Use Illumina as a practical reference point to see whether the same sample gives a similar variant set on MGI and GeneMind, and thereby assess **consistency when switching platforms**.

:::tip
**Reducing platform dependence.** MGI and GeneMind are reasonable options to consider because of **lower instrument and consumable costs** and **local distributors in Vietnam**. However, **lower cost does not replace evidence of accuracy**: each assay still needs validation on the intended sample set and target regions.
:::

### 1.3 Challenging samples and end-to-end confidence metrics

Assess how the pipeline handles FFPE material, low-allele-frequency variants and replicate variability with the HD832 reference material, and track quality metrics from input data and target regions through to the final variant list to identify how sample quality or coverage limits confidence.

For background on WES and regions that capture can miss, see [WGS vs WES](/en/blogs/wgs-vs-wes); for the characteristics of each instrument family, see [Comparing sequencing platforms](/en/blogs/ngs-platforms-comparison).

## 2. The GIAB gold standard and the HG001 datasets

### 2.1 What GIAB v4.2.1 gives us

The Genome in a Bottle Consortium defines high-confidence regions of the HG001/NA12878 genome where multiple technologies and call sets agree. The v4.2.1 benchmark is distributed for both GRCh38 and GRCh37/hg19, providing the truth variants and the callable regions needed to compute precision, recall and F-score for small variants. It is the reason HG001 is the anchor for this series: a variant call can be scored against a defined standard rather than against another caller's output.

The construction of these benchmarks is reviewed in [The GIAB pilot study](/en/blogs/giab-pilot-study-benchmark-development); the general logic of comparing a pipeline with a truth set is covered in [Benchmarking pipelines](/en/blogs/benchmarking-pipelines).

### 2.2 PRJNA1506792 / SRP723789: ultra-deep HG001 across Illumina, MGI and GeneMind

**What the public record reports.** This NCBI SRA project holds three HG001 runs prepared with Agilent SureSelect V6 and PE150 sequencing: Illumina NovaSeq 6000 (SRR39986369, 110.4 Gb), MGI DNBSEQ-T7 (SRR39986368, 121.8 Gb) and GeneMind SURFSeq 5000 (SRR39986367, 127.3 Gb). The study abstract reports a mean on-target depth of 627–742× across the three runs, 359.5 Gb in total, and a BioSample shared by the three runs (SAMN62149305). An associated public benchmark release on GitHub and Zenodo (v1.1.0, DOI 10.5281/zenodo.23984550) evaluates 450 runs across depth, caller, CPU/GPU implementation and reference build against GIAB v4.2.1. To the best of our knowledge at the time of writing, that release has not been accompanied by a peer-reviewed journal article; the accession and the release should be cited on their own terms.

**What this series will reproduce and extend.** This is the benchmark dataset used first in the series, and the only source of MGI data. Because the runs are ultra-deep, the series will subset them to matched target depths — about **100× and 200× for germline benchmarking, depth checks and difficult sites** — before making cross-platform comparisons. Because HG001 is a normal germline reference, the germline benchmark uses GIAB v4.2.1; low-allele-fraction/somatic assessment belongs to the HD832 FFPE dataset in Part 4 (or a controlled spike-in experiment), not to pure HG001. The full-depth runs will be kept for depth-titration and for concordance checks on difficult sites. Omicslab will run `nf-variants` across all three platform runs and report both agreement with GIAB and agreement between platforms. Later parts will test whether the behaviour seen on these subsets holds in real, non-ultra-deep datasets.

**Limitation.** The three libraries were prepared separately from the same DNA stock at different times by Novogene, with mean insert sizes of 240–255 bp recorded in the SRA metadata. Platform differences in this dataset therefore include library-preparation and storage-history effects and cannot be read as platform effects alone. There is one run per platform and no replicate library.

### 2.3 CNP0005581: HG001 on five platforms from one library

**What Sun et al. reported.** Sun et al. (2024, *Frontiers in Genetics*) constructed one Agilent SureSelect V6 library from HG001 and split it across five platforms: GeneMind GenoLab M, SURFSeq 5000 and FASTASeq 300, and Illumina NovaSeq 6000 and NextSeq 550. The accession CNP0005581 holds ten FASTQ files (about 30.58 GB), with mean depth reported as approximately 115–118×. The authors aligned the reads to hg19 and evaluated five callers against GIAB v4.2.1 with hap.py. They reported that the analysis pipeline had a larger influence on the results than the sequencing platform; SNP F-scores across platforms were close (bcftools-mpileup ranged from 0.8738 to 0.8856), while indel F-scores varied more by caller (an average of about 40% for SNVer against about 76% for Strelka2).

**What this series will reproduce and extend.** This is the real clinical-depth dataset (not ultra-deep) used to validate the platform behaviour seen in the ultra-deep subset benchmark. It also gives the cleanest platform comparison in the series, because the same library was split across the instruments. Omicslab will process the public reads through `nf-variants` on hg19/GRCh37 as in the original paper and compare calls with GIAB v4.2.1 (GRCh37), rather than only using the published calls. The series will report per-platform accuracy and cross-platform concordance for `nf-variants`, and will include the end-to-end ACMG/AMP annotation and report output that the original analysis did not assess.

**Limitation.** The dataset has a single library and no biological or technical replicates, and it contains no MGI data.

## 3. HD832: FFPE tumour reference beyond GIAB

### 3.1 What Sun et al. reported

The second accession from Sun et al., CNP0003701, contains nine WES runs from the HD832 Horizon OncoSpan reference material, a formalin-fixed, paraffin-embedded tumour-derived standard, prepared with Agilent SureSelect V8. The runs comprise GeneMind GenoLab M ×4, Illumina NovaSeq 6000 ×4 and Illumina NextSeq 550 ×1, covering two biological replicates and technical replicates of one library (R2 re-sequenced three times on GenoLab M and NovaSeq 6000). The authors aligned the data to hg19 and applied seven variant-calling pipelines. They reported that SNVer and VarScan2 detected the most high-confidence variants, that technical replicates agreed better than biological replicates, and that the platform had less influence than the pipeline. The truth set available for HD832 is partial: 234 SNPs and 23 indels within the V8 target regions, plus 24 variants confirmed by ddPCR, with allele fractions spanning 1% to 100%.

### 3.2 What this series will reproduce and extend

HD832 is an extension beyond GIAB rather than a second germline benchmark. It is also a real FFPE dataset at clinical depth, not an ultra-deep dataset: the ultra-deep HG001 subset benchmark runs first, and HD832 then validates how the pipeline behaves on real FFPE material. Omicslab will run the `nf-variants` FFPE/tumour-only path on the public reads using the hg19/GRCh37 reference and SureSelect V8 hg19 target as in the original paper, evaluate its calls against the Horizon and ddPCR sets, and repeat the biological-versus-technical replicate comparison on the GeneMind and Illumina runs. The low-VAF and FFPE context is the reason to include the dataset: it exercises conditions closer to clinical tumour testing than HG001 does.

**Limitation.** HD832 is a tumour FFPE reference, not a germline sample, and its truth set covers only a small fraction of the exome. Results from it are not pooled with the GIAB results. The platform design is also unbalanced, with only one NextSeq 550 run.

## 4. From the published analyses to the nf-variants validation

### 4.1 Datasets at a glance

| Dataset | Sample and design | Platforms | Reference | Depth | Truth set and role | Main caveat |
|---|---|---|---|---|---|---|
| [PRJNA1506792 / SRP723789](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792) | HG001/NA12878; three separate libraries from one DNA stock | Illumina NovaSeq 6000; MGI DNBSEQ-T7; GeneMind SURFSeq 5000 | GRCh38 | 627–742× mean on-target | GIAB v4.2.1 (GRCh38); benchmark first — subset to 100×/200× across three platforms | Libraries prepared at different times; no replicates |
| [CNP0005581](https://db.cngb.org/search/project/CNP0005581/) | HG001/NA12878; one SureSelect V6 library split across platforms | GeneMind GenoLab M, SURFSeq 5000, FASTASeq 300; Illumina NovaSeq 6000, NextSeq 550 | hg19/GRCh37 | ~115–118× | GIAB v4.2.1 (GRCh37); real clinical-depth validation (same library, GeneMind vs Illumina) | Single library; no replicates; no MGI |
| [CNP0003701](https://db.cngb.org/search/project/CNP0003701/) | HD832 OncoSpan FFPE; one library with biological and technical replicates | GeneMind GenoLab M ×4; Illumina NovaSeq 6000 ×4; Illumina NextSeq 550 ×1 | hg19/GRCh37 | ~118–143× | Horizon OncoSpan + ddPCR (partial); real FFPE/tumour-only and replicate validation | Tumour FFPE; partial truth set; no MGI |

*Table 1 — Summary of the three datasets used in the validation series.*

Across the three projects the series covers two reference samples, three public accessions, 17 sequencing runs, six instruments and three platform vendors. The datasets do not include long-read data, and this series is not a structural-variant or copy-number benchmark.

### 4.2 What the papers establish — and what remains open

The published analyses support three observations that frame this work:

- **Pipeline effect is larger than platform effect:** Sun et al. reported that caller choice had a larger effect on WES results than the sequencing platform for the callers they tested; **SNP F-scores were close across platforms**, while **indel F-scores were more sensitive to the pipeline**.
- **Replicate agreement:** in HD832, **technical replicates agreed better than biological replicates**.
- **Depth, caller and implementation:** the ultra-deep NA12878 benchmark release shows that **depth, caller choice and CPU/GPU implementation affect calls evaluated against GIAB v4.2.1**, and records a **library-preparation and storage caveat** for cross-platform comparisons.

| Aspect | Reported result | What this series will test |
|---|---|---|
| Pipeline versus platform (Sun et al.) | **Pipeline had a larger effect than platform**; SNP F-scores were close, indels were more sensitive to the caller | Does one harmonised `nf-variants` workflow (with reference build matched to each source dataset) give similar concordance across GeneMind, Illumina and MGI? |
| Replicates (HD832) | **Technical replicates agreed better than biological replicates** | Does `nf-variants` preserve this ordering on the FFPE/tumour-only path? |
| Depth and implementation (HG001 benchmark release) | **Depth, caller and CPU/GPU affected results** against GIAB v4.2.1; there is a **library and storage caveat** | At matched depths (100×/200×), what does `nf-variants` report with annotation and reporting included? |
| Final output | The studies stop at variant lists and F-scores | `nf-variants` adds ACMG/AMP classification and a report within the same workflow |

*Table 2 — Summary of the published findings and the gaps this series addresses.*

What remains open is how `nf-variants` performs on these raw data under one harmonised workflow, with the appropriate reference build for each dataset (GRCh38 for PRJNA1506792; hg19/GRCh37 for CNP0005581 and HD832), across all three platform vendors including MGI, at matched clinical depths, and with the annotation and reporting steps included where applicable. The following parts of the series will report those measurements.

### 4.3 How Omicslab will reproduce and extend the work

- **Input:** process the public reads with `nf-variants`; keep the hg19/GRCh37 design of the original paper for CNP0005581 and HD832, and use GRCh38 for PRJNA1506792 per the public benchmark release.
- **Reference build:** use the reference build matching each original dataset — GRCh38 for PRJNA1506792, and hg19/GRCh37 for CNP0005581 and HD832 — rather than imposing one build; benchmark against the corresponding GIAB v4.2.1 (GRCh38 or GRCh37) and the Horizon set for HD832.
- **Pipeline:** one `nf-variants` workflow from alignment through annotation and report, in place of several independent callers per study.
- **Cross-platform:** add the MGI DNBSEQ-T7 arm and compare at matched depths — 100× and 200× for germline benchmarking, depth checks and difficult sites; low-allele-fraction/somatic validation is performed on HD832 FFPE (or a controlled spike-in experiment).
- **Replicates:** repeat the biological-versus-technical replicate comparison on HD832 with `nf-variants`.
- **Output:** add ACMG/AMP classification and report output where applicable, alongside variant-call accuracy and F-scores.

### 4.4 Limitations and roadmap

This series is limited to short-read WES small-variant analysis. It introduces no new wet-lab data, and the raw reads were generated by other groups. Any comparison of platforms from the CNP datasets is confounded by the design limits noted above, and the ultra-deep dataset confounds platform with library preparation and storage history. Results will be reported with those limits attached.

The next parts follow this sequence: **Part 2** benchmarks the ultra-deep HG001 subset on GRCh38 at 100×/200× across Illumina, MGI and GeneMind; **Part 3** validates the same-library HG001 split across GeneMind and Illumina on hg19/GRCh37 at real clinical depth; and **Part 4** validates on the real FFPE HD832 dataset on hg19/GRCh37 and replicate concordance.

:::info
**Evaluate nf-variants on your panel.** `nf-variants` is available for evaluation and deployment. [Contact us](/en/contact) to discuss the panel target, reference genome and validation set. For the pipeline overview, see [nf-variants](/en/blogs/nf-variants).
:::

## References

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). WES projects CNP0005581 and CNP0003701. [CNP0005581](https://db.cngb.org/search/project/CNP0005581/), [CNP0003701](https://db.cngb.org/search/project/CNP0003701/)
- NCBI. BioProject PRJNA1506792 and SRA study SRP723789: deep whole-exome sequencing of NA12878 (HG001) on three sequencing platforms. [BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792), [SRA](https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789)
- na12878-wes-benchmark (v1.1.0). Reproducible germline variant-calling benchmark: deep WES of NA12878 (HG001) on three platforms from one DNA aliquot. Zenodo. [doi:10.5281/zenodo.23984550](https://doi.org/10.5281/zenodo.23984550)
- GitHub repository for the NA12878 WES benchmark: analysis code and processed results. [github.com/felixfan/na12878-wes-benchmark](https://github.com/felixfan/na12878-wes-benchmark)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
