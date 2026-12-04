---
slug: ont-assembly-flye
title: "Flye and Oxford Nanopore reads: assembling a genome that short reads cannot close"
description: "Long reads span repeats that break short-read assemblies. Flye turns them into contigs, but the assembly needs polishing and its quality depends on coverage and read length."
tags: [sequencing, nextflow, article]
authors: [vieomics]
image: ./imgs/ont-assembly-flye-cover.jpg
citations:
  - "https://doi.org/10.1038/s41587-019-0072-8"
  - "https://doi.org/10.1038/s41592-020-00971-x"
  - "https://doi.org/10.1371/journal.pcbi.1007339"
---

:::info
Flye is a de novo assembler built for long reads. It uses the length of Nanopore reads to walk across repeats, then resolves the graph with coverage. The output is contigs, not a finished genome: polishing and quality control are part of the workflow, not optional extras.
:::

## Why long reads change the problem

A short-read assembler sees repeats shorter than the read length as ambiguity. A 10–20 kb Nanopore read can pass through those repeats and keep the flanking sequence connected. That is the whole argument for long-read assembly: not higher per-base accuracy, but continuity.

Flye builds an assembly graph from overlaps, simplifies it, and outputs contigs [1]. For metagenomes, metaFlye extends the same idea to mixed communities [2].

## What the assembly still needs

- **Polishing.** Nanopore reads carry indel errors. Consensus polishing with the same reads, or with short reads if available, corrects most of them.
- **Coverage.** Too little coverage leaves gaps; too much increases cost without guaranteeing a better graph.
- **Read length.** A run with many short fragments behaves closer to a short-read library than the read length suggests.
- **QC.** Completeness, contiguity (N50, [what it describes](/en/blogs/n50-and-assembly-metrics)) and the number of contigs should be reported with the assembly, together with the tool versions.

![Short reads aligned above a long-read assembly, with the error inside one of two repeat copies left uncovered when each read is placed at a single best location](./imgs/polishing-read-alignments.png)

*Figure 1 — Short reads aligned to a long-read assembly: the assembly sequence runs along the bottom with its three errors highlighted, and the brackets mark two copies of the same repeat. With one alignment per read (A) the error inside the repeat has no coverage, because reads pile up on the error-free copy; with all alignments per read (B) every error is covered. Polishing a Nanopore assembly therefore needs repeat-aware alignments, and resolving that repeat in the first place needs a read long enough to span it. Figure 1 from [Polypolish: short-read polishing of long-read bacterial genome assemblies](https://doi.org/10.1371/journal.pcbi.1009802), Wick & Holt, PLOS Computational Biology, CC BY 4.0; resized to 1600 px wide, otherwise unchanged.*

## Where it fits

Long-read assembly is the right tool when the question depends on structure: closed bacterial genomes, plasmids, repeat expansions, or regions that short reads collapse. It is a poor fit for a quick species check, where a marker or a read-based classifier is cheaper.

The practical workflow is short: basecall, filter by quality and length, assemble with Flye, polish, then evaluate. Each step is a container and can run as one Nextflow job; the expensive step is the assembly itself, and its memory use grows with the graph.

## On the platform

Long-read assembly is packaged in `nf-core/bacass`, which runs Flye for Nanopore input and polishing before assembly QC ([nf-co.re/bacass](https://nf-co.re/bacass)).

:::info
**Have Nanopore data?** Omicslab runs basecalling, assembly and polishing on GPU and CPU instances. [Contact us](/contact) to plan a run.
:::

## References

1. Kolmogorov M, Yuan J, Lin Y, Pevzner PA (2019). Assembly of long, error-prone reads using repeat graphs. *Nature Biotechnology* 37:540–546. [doi:10.1038/s41587-019-0072-8](https://doi.org/10.1038/s41587-019-0072-8)
2. Kolmogorov M, Bickhart DM, Behsaz B, et al. (2020). metaFlye: scalable long-read metagenome assembly using repeat graphs. *Nature Methods* 17:1103–1110. [doi:10.1038/s41592-020-00971-x](https://doi.org/10.1038/s41592-020-00971-x)
3. Wick RR, Holt KE (2019). Polypolish: short-read polishing of long-read bacterial genome assemblies. *PLOS Computational Biology* 18:e1009802. [doi:10.1371/journal.pcbi.1007339](https://doi.org/10.1371/journal.pcbi.1007339)
