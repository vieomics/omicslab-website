---
slug: read-quality-control-fastqc
title: "Read-level quality control with FastQC: what to check before alignment"
description: "Per-base quality, adapter content, duplication and overrepresented sequences describe the reads themselves. How to read a FastQC report before mapping, and when a warning is not a problem."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/read-quality-control-fastqc-cover.jpg
---

:::info
Quality control at read level asks a narrow question: do these reads look like what the library and the run were supposed to produce? FastQC answers with a set of summaries — per-base quality, GC distribution, duplication, adapter content, overrepresented sequences — and leaves the interpretation to the analyst. Running it before alignment is cheaper than diagnosing a failed mapping afterwards, and it helps separate problems that come from the sample, from the library and from the instrument.
:::

## Why read-level QC comes first

Adapters, low-quality tails, contamination and skewed libraries all propagate into alignment, assembly and variant calling. Some are correctable by trimming; others mean the library has to be rebuilt, and no downstream step recovers them. A read-level check before mapping separates the two while a repeat run is still possible.

## The modules that change decisions

Per-base sequence quality shows how accuracy changes along the read ([what a Phred score means](/en/blogs/phred-quality-scores)). A gentle decline towards the 3′ end is expected ([why quality falls at the 3′ end](/en/blogs/three-prime-quality-drop)); a sharp drop early in the read usually points to adapter read-through or a degraded library. Per-sequence quality summarises the distribution across reads, and a small low-quality tail may be tolerable where a shifted whole distribution is not.

GC distribution ([GC content and PCR bias](/en/blogs/gc-content-pcr-bias)) is the module most often misread. A peak that differs from the reference can indicate contamination, but it can equally reflect an AT-rich genome, an amplicon panel or a metagenomic sample. N content and length distribution are more mechanical: unexpected Ns or a length spread that does not match the protocol suggest a basecalling or fragmentation problem rather than biology.

Duplication, overrepresented sequences and adapter content describe the library. High duplication can come from too many PCR cycles or too little input, but it is expected in amplicon and targeted libraries. A single overrepresented sequence is often adapter dimer, ribosomal RNA or phiX spike-in, and adapter content that rises with position is the signature of inserts shorter than the read length.

## Reading a report without over-reading it

FastQC flags a module when a metric departs from a reference range built from many libraries, not from the experiment in hand. The scores are basecaller estimates, and older instruments report binned values, so small differences are not measured effects. Duplication is estimated from a subset of reads, which makes it indicative rather than exact (Andrews, n.d.).

The useful comparison is within the run: one sample with a GC shift among twenty consistent libraries is a different signal from a whole plate with the same shift. Negative controls and the library protocol provide the context that the report itself lacks.

## Trimming is not free

Adapter trimming is usually the safest correction, because adapter sequence is not part of the sample. Quality trimming is less neutral: cutting low-quality tails shortens reads, can remove real variants near the ends, and changes the length distribution that assemblers and quantifiers see. In a systematic evaluation, the effect of trimming on downstream analysis varied by dataset and pipeline, and the gains were often modest (Del Fabbro et al., 2013).

A defensible routine is to trim adapters, apply only mild quality trimming, and compare metrics before and after. If the pre-trimming report is already acceptable, aggressive trimming mostly removes data.

## From per-sample to run-level view

MultiQC aggregates FastQC output across samples and tools, which makes run-level patterns visible: a batch of samples with the same adapter peak, one lane with lower quality, or a library that failed before sequencing (Ewels et al., 2016). Thresholds should be set per project and recorded, since a metagenome and an exome do not share acceptable GC or duplication ranges. Tools such as fastp combine trimming and reporting in one pass, which is convenient but still needs the same interpretation (Chen et al., 2018).

| Module | Warning sign | Common cause | Reasonable response |
|---|---|---|---|
| Per-base quality | Sharp drop early in the read | Adapter read-through, degraded library | Trim adapters and low-quality tails, then re-check |
| GC distribution | Peak shifted from expectation | Contamination, amplicon, or genuinely skewed genome | Compare with reference and negative controls |
| Duplication | Very high duplicate rate | Low library complexity or amplicon design | Check input and cycle number before assuming a fault |
| Overrepresented sequences | One sequence dominates | Adapter dimer, rRNA, phiX spike-in | Identify the sequence, then trim or repeat the library |
| Adapter content | Rises along the read | Insert shorter than read length | Adapter trimming |

*Table 1 — FastQC modules, the patterns worth acting on, and responses that match the cause.*

## Practice

The example in the solutions repository generates its own reads, so there is nothing to download and the arithmetic is checkable. `bin/make_example.py` writes 400 reads of 75 bp; every tenth read carries the Illumina TruSeq adapter, and the base quality drops after position 20. FastQC measures each property separately and MultiQC collects the reports.

![Workflow: generate a synthetic FASTQ, measure it with FastQC, aggregate with MultiQC](./imgs/read-qc-workflow.svg)

*Figure — The three steps of the example. The FASTQ is generated, not downloaded, so the report is reproducible and the numbers can be checked by hand.*

The first records of the generated file look like this — note the adapter in `example_0` and the quality string that starts high and falls:

```text
@example_0
GCTAAAGACAATTACATAACATACACGTCAGCACGAAAGATCGGAAGAGCACACGTCTGAACTCCAGTCA
+
GGGGGGGGGGGGGGGGGGGGGFEDCBA@?>=<;:9876543210/.-,+*)('&%$##############
```

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/read-qc-fastqc
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
python bin/make_example.py --out data/example.fastq
fastqc --outdir results/fastqc data/example.fastq
multiqc results --outdir results/multiqc --force
```

Expected output:

```text
results/fastqc/example_fastqc.html
results/fastqc/example_fastqc.zip
results/multiqc/multiqc_report.html
```

![MultiQC report for the generated run: general statistics and sequence counts](./imgs/read-qc-multiqc.png)

*Figure — The MultiQC report for the example run: one sample, 400 reads, GC 50%, no duplicates.*

![FastQC per-base quality: high at the start, falling after base 20](./imgs/read-qc-fastqc.png)

*Figure — FastQC's per-base quality for the same file. The drop is the injected quality tail; the summary column is what tells you which modules failed.*

In the FastQC report, check three modules: **Per base sequence quality** (high at the start, falling towards the 3' end), **Adapter content** (a visible fraction from the injected reads) and **Sequence duplication** (low, because the inserts are random). MultiQC shows the same modules for the same sample; the difference is that it would show every sample in a run.

The full example, including the generator and the exact task definitions, is at [read-qc-fastqc](https://github.com/vieomics/solutions/tree/main/read-qc-fastqc).

## On the platform

`nf-core/rnaseq` runs FastQC on raw and trimmed reads, performs adapter and quality trimming, and collects the results in a MultiQC report; the workflow and its parameters are documented at [nf-co.re/rnaseq](https://nf-co.re/rnaseq). `nf-core/sarek` applies the same read-level checks before alignment for DNA. On Omicslab the report is produced as part of the Analysis job, so the pre-trimming and post-trimming views remain available together ([Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview)).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Andrews, S. FastQC: a quality control tool for high throughput sequence data. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)
- Ewels, P., Magnusson, M., Lundin, S. & Käller, M. (2016). MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics*, 32, 3047–3048. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Chen, S., Zhou, Y., Chen, Y. & Gu, J. (2018). fastp: an ultra-fast all-in-one FASTQ preprocessor. *Bioinformatics*, 34, i884–i890. [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Del Fabbro, C., Scalabrin, S., Morgante, M. & Giorgi, F. M. (2013). An extensive evaluation of read trimming effects on Illumina NGS data analysis. *PLOS ONE*, 8, e85024. [doi:10.1371/journal.pone.0085024](https://doi.org/10.1371/journal.pone.0085024)

- Cover image: [Agarose gel electrophoresis of DNA](https://commons.wikimedia.org/wiki/File:Agarose_gel_electrophoresis_of_DNA.png) — Ultrabem, Wikimedia Commons, CC0
