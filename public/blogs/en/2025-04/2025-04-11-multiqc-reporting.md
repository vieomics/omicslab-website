---
slug: multiqc-reporting
title: "Reading a MultiQC report"
description: "A MultiQC report collects dozens of QC plots from many tools into one HTML page. Knowing which plots to look at first — and which ones only make sense in comparison — turns it from a pile of charts into a usable summary."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/multiqc-reporting-cover.jpg
---

:::info
A sequencing analysis produces QC output from many tools: read statistics, adapter trimming logs, alignment summaries, feature counts. MultiQC gathers those outputs into a single HTML report with one plot per metric, one line per sample (Ewels et al. 2016). The report is not an interpretation — it is the evidence that interpretation starts from. This post describes how one is read, in the order that usually identifies a problem fastest.
:::

## What the report aggregates

A MultiQC report is assembled after the pipeline runs, from the standard output files of each tool. The same report layout appears whether the analysis is assembly, variant calling or expression, because the plots come from the tools rather than the pipeline. Typical sections include per-base read quality from FastQC, adapter and duplication content from trimming tools, alignment rate and insert size from mapping summaries, and per-sample counts from the quantification step. Each plot draws one line per sample, which is what makes outliers visible at a glance.

## Read-level sections first

The first plots to check are at the read level, before any mapping: per-base sequence quality, per-base sequence content, adapter content and duplication. Per-base quality falling at read ends ([why quality falls at the 3′ end](/en/blogs/three-prime-quality-drop)) is normal for short-read data; the useful observation is whether it falls below the threshold the pipeline uses for trimming. Adapter content rising at the end of reads points to inserts shorter than the read length ([adapter read-through](/en/blogs/adapter-readthrough), [insert size](/en/blogs/insert-size)), which matters for expression counting and for assembly. Per-base sequence content showing a strong positional bias can indicate fragmentation or amplification bias rather than random library composition — trimming reports quantify how much was removed, and trimming itself trades read length for uniformity (Del Fabbro et al. 2013).

| Section | Typical source | What an outlier usually means |
|---|---|---|
| Per-base quality | read QC (FastQC) | failing flow cell region, or reads worth trimming |
| Adapter content | trimming log | inserts shorter than read length |
| Alignment rate | mapping summary | wrong reference, contamination, or failed library |
| Per-sample counts | quantification step | unequal library sizes, uneven expression capture |

*Table 1 — Four common report sections, where the data comes from, and the interpretation an outlier suggests first.*

## Consistency beats absolutes

Most plots are more informative as comparisons than as single numbers. A duplication rate of thirty percent is unremarkable in one design and an outlier in another; the plot that matters is whether one sample sits apart from the others. The same applies to alignment rate, insert size distribution and GC content ([GC content and PCR bias](/en/blogs/gc-content-pcr-bias)). Samples processed in different batches are worth colouring separately where the report allows it, because batch structure is easier to see with labels than to reconstruct from memory. Absolute thresholds still matter for pass/fail questions — per-base quality against the trimming cutoff, for instance — but the cross-sample comparison is usually what explains *why* a sample fails.

## What the report does not tell you

MultiQC aggregates the numbers the tools chose to report, and several things worth knowing are absent. Sample identity is not checked: an index misassignment or a swapped label produces a perfectly healthy-looking report. Downstream results — variant concordance, differential expression reproducibility — are not in it. And a metric being high does not mean the analysis worked; coverage can be deep and evenly distributed while still concentrated on the wrong reference. The report is therefore treated as the entry point for a check, not as the check itself, and which sections were reviewed and what was decided from them are recorded.

## Practice

MultiQC is the step that turns several tool reports into one page. The example is deliberately small — one sample, one tool — so the report has nothing to hide behind: you can check every number against the fastp JSON.

![Workflow: fastp output collected by MultiQC into one report](./imgs/multiqc-workflow.svg)

*Figure — MultiQC reads tool outputs; it does not recompute them. That is why a wrong input produces a confident-looking wrong report.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/multiqc-reporting
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/reads.fastq
fastp -i data/reads.fastq -o results/trimmed.fastq \
  --html results/fastp.html --json results/fastp.json \
  --adapter_sequence AGATCGGAAGAGCACACGTCTGAACTCCAGTCA
multiqc results --outdir results/multiqc --force
```

Expected:

```text
results/multiqc/multiqc_report.html
results/multiqc/multiqc_data/
```

![MultiQC report: general statistics and the fastp section for the example run](./imgs/multiqc-report.png)

*Figure — The generated report: General Statistics and the fastp section, both read from the files already in `results/`.*

In the report, open **General Statistics** (300 reads, mean length after trimming) and **FastQC / fastp** sections. Then add a second tool output to `results/` — a `samtools stats` file is enough — rerun only `multiqc results`, and watch the report grow without touching the pipeline.

Full example: [multiqc-reporting](https://github.com/vieomics/solutions/tree/main/multiqc-reporting).

## On the platform

[nf-core/rnaseq](https://nf-co.re/rnaseq) emits its MultiQC report as one of the final outputs, so the read-level and alignment sections described here are available alongside the count tables without extra steps. On Omicslab the report arrives with the Analysis job results, together with the versions of every tool that produced its plots.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ewels P, Magnusson M, Lundin S, Käller M. MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics.* 2016;32(19):3047–3049. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Del Fabbro M, Scalabrin S, Morgante M, Giorgi FM. An extensive evaluation of read trimming effects on Illumina NGS data analysis. *PLOS ONE.* 2013;8(12):e85024. [doi:10.1371/journal.pone.0085024](https://doi.org/10.1371/journal.pone.0085024)
- Patel RK, Jain M. NGS QC Toolkit: a tool for quality control of next generation sequencing data. *PLOS ONE.* 2012;7(2):e30619. [doi:10.1371/journal.pone.0030619](https://doi.org/10.1371/journal.pone.0030619)
