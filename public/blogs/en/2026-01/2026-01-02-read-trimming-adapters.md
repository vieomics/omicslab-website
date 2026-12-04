---
slug: read-trimming-adapters
title: "Adapter and quality trimming: what to remove and what not to"
description: "What adapter and quality trimming removes from sequencing reads, where the common defaults come from, and why the trimming settings belong in the methods section."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/read-trimming-adapters-cover.jpg
---

:::info
Raw sequencing reads carry more than the sample's sequence: adapter remnants at read ends, low-quality tails, and reads that are too short to map reliably. Trimming removes some of this material before alignment, but the settings are a choice with trade-offs — trimming less leaves artefacts in the alignments, trimming more discards real data. This post walks through what each step removes and where the common defaults come from.
:::

<!--truncate-->

## Why adapters appear in reads

Library preparation fragments DNA and ligates adapters to the ends. When the inserted fragment is shorter than the read length, the sequencer keeps reading into the adapter, so the tail of the read consists of adapter sequence ([adapter read-through](/en/blogs/adapter-readthrough)). Paired-end kits can also leave adapter reads at the start of a read when the insert is very short.

Adapter content is not a defect of the instrument; it is expected for a fraction of fragments. What matters is whether the remainder of the read is usable after the adapter is cut.

## What quality trimming does

Base quality falls towards the end of many reads ([why quality falls at the 3′ end](/en/blogs/three-prime-quality-drop)), and low-quality bases can cause mismatches, spurious soft-clipping, or wrong placement. Quality trimming cuts reads from the end until the remaining bases pass a threshold, and length filtering then removes reads that have become too short to map.

The trade-off is that quality trimming shortens reads, and very short reads map less specifically — a shortened read can align to several similar locations, or nowhere. The effect on downstream results depends on the analysis: assemblies are sensitive to remaining artefacts, while deep whole-genome variant calling tolerates imperfect tails better. In our experience the difference between two reasonable settings is usually smaller than the difference between reporting and not reporting the settings at all.

## Common tools and their defaults

Several tools cover most pipelines. Their defaults differ, which is one reason two laboratories can trim "the same" way and still get different read lengths.

| Tool | Adapter sequence | Quality trimming by default |
|---|---|---|
| Cutadapt | Must be provided explicitly (`-a`, `-A`) | Off unless requested |
| Trimmomatic | Adapter file required (`ILLUMINACLIP`) | Specified per run (e.g. `LEADING`, `TRAILING`) |
| fastp | Auto-detected for paired-end data | Quality filtering enabled by default |
| Trim Galore | Auto-detects standard Illumina adapters | Enabled by default (Cutadapt `-q`) |

*Table 1 — How four widely used trimming tools handle adapters and quality trimming by default.*

Auto-detection relies on overrepresented sequences or known kit adapters, so it works well for standard kits and can miss non-standard ones. If a library uses unusual adapters, passing the sequence explicitly is the safer option.

## What not to trim

Aggressive trimming has costs. Removing long tails shifts the read-length distribution, which can change insert-size estimates and, for some aligners, scoring. Filtering out reads below a length threshold discards genuine short fragments — in small-RNA libraries those fragments are the signal, so thresholds have to match the library type. And because trimming is cheap to re-run, there is little to gain from extreme settings chosen once and never revisited: the useful check is the FastQC report before and after trimming, not the strictness of the parameters.

## Practice

The example generates reads with a known adapter, so the trimming result is predictable rather than anecdotal. `bin/make_example.py` writes 300 reads of 93 bp: 60 bp of insert followed by 33 bp of the Illumina TruSeq adapter, with a low-quality tail. fastp removes both.

![Workflow: 93 bp reads with an adapter, fastp trimming, 60 bp reads and a report](./imgs/trimming-workflow.svg)

*Figure — The input has a fixed adapter, so the expected output length is known before the run.*

The generated data starts like this — the adapter is the fixed sequence at the 3' end:

```text
@raw_0
TTTCCTCATGCAATTCAAAACCATGTCCGTAATGTAGGCGAAATAGTAAACCATTTTACGAGATCGGAAGAGCACACGTC
+
IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII####################
```

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/read-trimming-fastp
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/raw.fastq
fastp -i data/raw.fastq -o results/trimmed.fastq \
  --adapter_sequence AGATCGGAAGAGCACACGTCTGAACTCCAGTCA \
  --html results/fastp.html --json results/fastp.json
```

Expected numbers, from the fastp JSON:

```text
before_filtering.read1_mean_length   93
after_filtering.read1_mean_length    60
after_filtering.total_reads          300
```

![fastp report: mean length 93 bp before and 60 bp after, adapter counted 300 times](./imgs/trimming-fastp.png)

*Figure — The fastp report for the same file. The adapter table counts 300 occurrences and the mean length falls from 93 to 60 bp.*

All 300 reads survive and the mean length drops by exactly the adapter length. That is the check worth automating: if the length does not change, the adapter was not detected, and the report will show it.

Full example: [read-trimming-fastp](https://github.com/vieomics/solutions/tree/main/read-trimming-fastp).

## On the platform

`nf-core/rnaseq` runs adapter and quality trimming at the start of the workflow, with the trimmer selected by `--trimmer` (`fastp` or `trim_galore`) and FastQC reports produced before and after trimming, so the effect of the settings is visible in the same run. The pipeline, its parameters and its containers are described at [nf-co.re/rnaseq](https://nf-co.re/rnaseq). On Omicslab it runs as an Analysis job, and the trimming behaviour follows the pipeline parameters rather than a hidden pre-processing step.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Martin (2011), *EMBnet.journal* — [doi:10.14806/ej.17.1.200](https://doi.org/10.14806/ej.17.1.200)
- Bolger, Lohse & Usadel (2014), *Bioinformatics* — [doi:10.1093/bioinformatics/btu170](https://doi.org/10.1093/bioinformatics/btu170)
- Chen et al. (2018), *Bioinformatics* — [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Lindgreen (2012), *BMC Research Notes* — [doi:10.1186/1756-0500-5-337](https://doi.org/10.1186/1756-0500-5-337)
- `nf-core/rnaseq` — [nf-co.re/rnaseq](https://nf-co.re/rnaseq)
