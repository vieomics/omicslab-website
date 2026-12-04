---
slug: hybrid-assembly
title: "Hybrid assembly: combining short and long reads"
description: "Short reads give accuracy and long reads give span. A hybrid assembly uses both, and what it produces depends on the order of combination and on how heavily each data type is trusted."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/hybrid-assembly-cover.jpg
---

:::info
A hybrid assembly combines two read sets that fail in different ways: short reads are accurate but cannot span a repeat, long reads span repeats but carry indel errors. The order in which the two are used decides which failure is corrected and which survives into the final sequence. This post describes the two common orders, what long reads actually repair, and the checks we run before accepting the result.
:::

## What each read type contributes

Illumina reads are short, typically 100–250 bp, with per-base error below 1% and errors concentrated at read ends. Their weakness is span: a repeat longer than the read cannot be crossed, so the assembler stops or collapses it.

Long reads from Oxford Nanopore or PacBio are thousands to tens of thousands of bases, and their error is dominated by small indels, especially in homopolymers. Raw read accuracy has improved substantially with newer chemistries, but a long-read assembly is usually still polished before it is reported.

## Two orders of combination

The short-read-first strategy builds a graph from the accurate reads, then uses long reads to resolve repeats and scaffold across them, and finally polishes with short reads. Unicycler implements this order for bacterial genomes and is the strategy that tolerates low long-read coverage best, because the short-read graph does the structural work.

![Unicycler pipeline diagram: short-read assembly graph, copy-number assignment, short-read and long-read bridging, bridge application, contig merging and short-read polishing](./imgs/unicycler-pipeline.png)

*Figure 1 — The short-read-first order in one picture: SPAdes builds the initial graph (A), copy numbers are assigned to contigs (B), short-read and long-read bridges then resolve the repeats between single-copy contigs (C–D), the bridges are applied in decreasing order of quality (E), the contigs are merged (F) and the finished assembly is polished with short reads (G). The long reads do the structural work only after the short-read graph exists. Figure 1 from [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick et al., PLOS Computational Biology, CC BY 4.0; resized to 1600 px wide, otherwise unchanged.*

The long-read-first strategy assembles from long reads alone — Flye is a common choice — and then polishes the result with short reads, for example with Pilon or Polypolish. It is simpler, keeps long-range structure that a short-read graph may have lost, and depends on having enough long-read depth; with thin coverage, the assembly fragments.

![Line chart of assembly contiguity against long-read depth: NGA50 rises steeply once long-read depth passes about 4×, for a pooled panel and for twelve reference genomes separately](./imgs/hybrid-nga50-vs-long-read-depth.png)

*Figure 2 — Contiguity (NGA50) of hybrid assemblies plotted against long-read depth, averaged across read lengths and read accuracies; the top panel pools all twelve reference genomes and the panels below show them individually. Below roughly 4× the assemblies stay close to the starting contiguity, and the curves climb once enough long-read depth is available — the sense in which a long-read-first assembly depends on depth and fragments when coverage is thin. Figure 5 from [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick et al., PLOS Computational Biology, CC BY 4.0; resized to 1600 px wide, otherwise unchanged.*

| Strategy | Order of steps | Works well when | Main risk |
|---|---|---|---|
| Short-first | short-read graph → long-read bridging → short-read polish | long-read coverage is modest | graph errors persist if long reads are too few |
| Long-first | long-read assembly → short-read polish | long-read coverage is deep | unresolved homopolymer errors, fragmentation |
| Long-read only | long-read assembly → long-read polish | no short reads available | higher residual indel rate |

*Table 1 — Three assembly strategies on the same data, and the condition under which each is reasonable.*

## What the long reads fix

The first gain is structural. rRNA operons occur in multiple near-identical copies, insertion sequences are scattered through the chromosome, and plasmids often share repeats with it. A short-read assembly collapses or splits these regions; a long read that extends beyond the repeat resolves them.

The second gain is at the replicon level. Long reads can keep a plasmid separate from the chromosome and can close circular molecules, which changes both the contig count and the gene content assigned to each replicon. Coverage differences between chromosome and plasmid then become visible instead of being averaged away.

## Where it still fails

Hybrid assembly does not repair missing coverage. A region absent from both read sets stays absent, and a low-coverage plasmid may be dropped by the assembler's filtering. Chimeric long reads — two fragments joined in the library — can produce joins that no short read supports; polishing will not remove them.

Near-identical repeats longer than the long reads remain ambiguous, and assemblers may choose one arrangement arbitrarily. Over-polishing is its own problem: aggressive correction can introduce substitutions in regions where short reads map poorly, so the number of polishing rounds should be recorded.

## Judging the result

We compare the hybrid assembly with the short-read-only assembly on the same data: total length, contig count, N50 ([what it describes](/en/blogs/n50-and-assembly-metrics)) and NGA50 against a reference where one exists, BUSCO completeness, and the fraction of each read set that maps back. Coverage plots across contigs show whether a join is supported along its whole length.

Inspecting the assembly graph, for example with Bandage, is often more informative than any single metric: unresolved repeats appear as tangles, and a circular plasmid appears as a closed loop. When several long-read assemblies are available, a consensus approach such as Trycycler can resolve disagreements between them before polishing.

## On the platform

[nf-core/bacass](https://nf-co.re/bacass) accepts short reads, long reads, or both, and detects the read type per sample. In hybrid mode it offers Unicycler and Dragonflye, and assemblies that include long reads can be polished with Medaka or NanoPolish before QUAST, BUSCO and annotation run. On Omicslab the pipeline runs as an Analysis job, so the assembly, its metrics and the tool versions stay together.

:::info
**Have your own data?** Omicslab runs assembly and annotation on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Wick RR, Judd LM, Gorrie CL, Holt KE. Unicycler: resolving bacterial genome assemblies from short and long sequencing reads. *PLOS Computational Biology.* 2017;13(6):e1005595. [doi:10.1371/journal.pcbi.1005595](https://doi.org/10.1371/journal.pcbi.1005595)
- Kolmogorov M, Yuan J, Lin Y, Pevzner PA. Assembly of long, error-prone reads using repeat graphs. *Nature Biotechnology.* 2019;37(5):540–546. [doi:10.1038/s41587-019-0072-8](https://doi.org/10.1038/s41587-019-0072-8)
- Walker BJ, Abeel T, Shea T, et al. Pilon: an integrated tool for comprehensive microbial variant detection and genome assembly improvement. *PLOS ONE.* 2014;9(11):e112963. [doi:10.1371/journal.pone.0112963](https://doi.org/10.1371/journal.pone.0112963)
- Wick RR, Judd LM, Cerdeira LT, et al. Trycycler: consensus long-read assemblies for bacterial genomes. *Genome Biology.* 2021;22:266. [doi:10.1186/s13059-021-02483-z](https://doi.org/10.1186/s13059-021-02483-z)
