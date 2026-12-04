---
slug: coverage-calculation
title: "Calculating coverage: mean depth, breadth of coverage and what to report"
description: "How mean depth and breadth of coverage answer different questions, how each number is computed, and which metrics a sequencing report should include."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/coverage-calculation-cover.jpg
---

:::info
"Coverage" is used for two different quantities: how many reads pile up at a position on average, and how much of the reference is covered at all. The first is a data-volume statement, the second is a completeness statement, and a single mean depth does not answer either question fully. Projects that report only one number tend to hide the failure mode that matters — regions with reads everywhere but gaps exactly where a gene or amplicon should be.
:::

<!--truncate-->

## Two different questions

Mean depth answers: how much data did this run produce per base? It is the total aligned bases divided by the reference length, and it is the number sequencing proposals are usually written around. The theoretical relationship between sequencing effort and coverage goes back to the model of Lander and Waterman, which also predicts how many gaps a given depth leaves behind.

Breadth of coverage answers: how much of the reference actually received data? It is the fraction of bases covered at least once — or at least ten or twenty times — and it is where unevenness shows up. A sample can reach a healthy mean depth and still leave exons or whole contigs empty, because depth concentrates in repeated or easily amplified regions.

![Per-base coverage across the transcription start site and first exon of the human NCS1 gene](./imgs/ncs1-coverage-along-exon.jpg)

*Figure — Per-base coverage across a 2 kb window around the transcription start site of the human NCS1 gene (chromosome 9:132,933,910-132,935,910) in 198× whole-genome shotgun data: the first 72 bases of exon 1 receive no reads at all, although the mean depth of the data set is 198×. Source: Wikimedia Commons, [File:Coverage graph.jpg](https://commons.wikimedia.org/wiki/File:Coverage_graph.jpg); Ross et al., Genome Biology 2013, CC BY 2.0.*

## How the numbers are computed

Per-base depth is counted directly from the alignments, for example with `samtools depth` from the SAMtools package, or summarised by tools such as Qualimap and mosdepth. The result depends on choices that should be stated: whether duplicate-marked reads are excluded, which mapping quality threshold ([what MAPQ means](/en/blogs/mapping-quality-mapq)) is applied, and whether the calculation runs over the whole reference or a target BED file. Running the same BAM with different filters can move both the mean and the breadth noticeably, so the numbers are only comparable when the settings are comparable.

![Aligned NGS reads stacked against a reference sequence](./imgs/aligned-reads-pileup.png)

*Figure — Aligned reads stacked on a reference: the depth at a column is the number of rows covering it, which is what a per-base count such as `samtools depth` returns; in this example some reads carry G at one position while the rest carry the reference A. Source: Wikimedia Commons, [File:Heterozygous SNV call, from aligned NGS reads.png](https://commons.wikimedia.org/wiki/File:Heterozygous_SNV_call,_from_aligned_NGS_reads.png); author Benno89, CC BY-SA 3.0.*

## What to report

A report is more useful when it separates the two questions. In our experience these are the numbers that answer the questions people actually have about a run:

| Metric | What it answers | Typical source |
|---|---|---|
| Mean depth | How much data per base, on average | `samtools depth` / mosdepth summary |
| Breadth at 1×, 10×, 20× | How much of the target reached a usable threshold | mosdepth thresholds / Qualimap |
| Uncovered bases or contigs | Where the gaps are, by name | Per-base depth filtered to zero |
| Depth standard deviation | How unevenly the data spread across the target | mosdepth / Qualimap |

*Table 1 — Coverage metrics worth reporting and the question each one answers.*

Reporting mean depth alone is where the common misreading starts: a doubling of mean depth can come from a doubling of data, or from reads piling onto the same regions while new regions stay dark. The breadth figures are what distinguish those cases.

## Practice

The coverage example is synthetic on purpose: one 1 kb reference and 300 reads of 100 bp tile it every 10 bp, so the expected mean depth can be computed before running anything — 300 × 100 / 1000 = 30x.

![Workflow: reference and reads, samtools sort and index, mosdepth summary](./imgs/coverage-workflow.svg)

*Figure — The reads tile the reference evenly, so mosdepth should return the arithmetic mean, not an estimate.*

Test data:

```text
>ref
CCGTAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGA

read_0  0  ref  1   60  100M  *  0  0  CCGTAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGAT
read_1  0  ref  4   60  100M  *  0  0  TAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGATCAG
```

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/coverage-mosdepth
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --ref data/ref.fa --sam data/reads.sam
samtools view -b data/reads.sam | samtools sort -o results/reads.bam
samtools index results/reads.bam
mosdepth results/coverage results/reads.bam
```

Expected summary:

```text
chrom  length  bases   mean  min  max
ref    1000    30000   30.00 0    34
total  1000    30000   30.00 0    34
```

`min 0` is real: the reads start every 10 bp and are 100 bp long, so the first and last positions are covered less. Mean coverage hides that; breadth and the distribution are what a report should carry.

Full example: [coverage-mosdepth](https://github.com/vieomics/solutions/tree/main/coverage-mosdepth).

## On the platform

`nf-core/sarek` computes alignment summaries and per-base coverage profiles with samtools stats and mosdepth at the mark-duplicates and recalibration stages, and collects both into a MultiQC report, so mean depth and breadth are produced in the same run as the variant calls. The pipeline, its parameters and its containers are described at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab these coverage summaries appear in the run's QC report, next to the duplication metrics discussed in the previous post.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Lander & Waterman (1988), *Genomics* — [doi:10.1016/0888-7543(88)90007-9](https://doi.org/10.1016/0888-7543(88)90007-9)
- Sims et al. (2014), *Nature Reviews Genetics* — [doi:10.1038/nrg3642](https://doi.org/10.1038/nrg3642)
- Okonechnikov et al. (2016), *Bioinformatics* — [doi:10.1093/bioinformatics/btw115](https://doi.org/10.1093/bioinformatics/btw115)
- Li et al. (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
