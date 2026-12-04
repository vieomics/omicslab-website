---
slug: when-long-reads-matter
title: "When long reads are worth the cost"
description: "Long reads resolve repeats, structural variants and full-length transcripts that short reads leave ambiguous. Whether the gain justifies the cost depends on the genome, the question and the analysis budget."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/when-long-reads-matter-cover.jpg
---

:::info
Long reads are usually described by their length, but the property that matters is continuity: how far a single molecule can be followed without interruption. Continuity determines whether a repeat can be crossed, whether two variants can be placed on the same haplotype, and whether a transcript is observed whole. The cost is real — a higher price per gigabase, different input requirements and heavier computation — and it is worth paying only when the question depends on continuity.
:::

## What length buys

A short read observes a fragment; a long read observes a molecule. Everything that follows is a consequence of that difference. A read longer than a repeat can anchor unique sequence on both sides, so the repeat and its variation become measurable rather than inferred. Two variants covered by one read are known to be on the same molecule, which is phasing by observation rather than by statistical estimation. A read that spans a transcript from end to end reports its exon structure directly (Logsdon et al., 2020).

Nanopore signal also changes with base modifications, so methylation can be read from native DNA without bisulfite conversion and placed on the same molecule as the sequence.

## Questions where continuity changes the answer

Structural variation is the clearest case. Short-read callers infer deletions, duplications and inversions from depth, split reads and discordant pairs, and their sensitivity falls in segmental duplications and tandem repeats. A long read can cross the breakpoint and report the junction sequence, which is why long-read assemblies closed regions that had remained incomplete for years (Nurk et al., 2022).

![Structural rearrangements inferred from read pairs mapped at unexpected distances or orientations](./imgs/mate-pair-rearrangement-detection.svg)

*Figure 1 — How short reads infer structural variation: a deletion, insertion or translocation is signalled by read pairs whose mapped distance or orientation no longer matches the reference — the inference step that a long read crossing the breakpoint replaces with direct observation. Diagram: [Philippe Hupé](https://commons.wikimedia.org/wiki/File:Identification_of_genome_rearrangements_using_mate-pair_sequencing.svg), from Barillot et al., "Computational Systems Biology of Cancer" (CRC Press, 2012), Wikimedia Commons, CC BY-SA 3.0.*

Repeat expansions are a second case: the size of the expansion is the clinically relevant measurement, and a read that spans the whole repeat measures it directly. Phasing, allele-specific expression, full-length isoform structure, and the assignment of methylation to a specific allele all depend on the same property.

## Where short reads still win

For SNP and indel discovery at population scale, short reads remain the cheaper and better-validated measurement. Depth is inexpensive, base accuracy per read is high, and the error models are well characterised. Somatic detection at low allele fractions is a depth problem before a length problem: long-read sequencing deep enough to see a 1% variant is expensive, and per-read errors make discrimination harder.

Expression quantification and routine genotyping are similar: long reads can do these tasks, but not more cheaply, and the analysis is less standardised. Long-read consensus accuracy has improved, with circular consensus reads reported above Q20, but depth still governs low-frequency detection (Wenger et al., 2019).

## The cost beyond per gigabase

Price per gigabase is only the first term. Long-read libraries often need more input DNA, and some protocols cannot start from the few nanograms a short-read library accepts. Flow cells come in different sizes, so batching matters: a small project may pay for unused capacity.

Computation is the second term. Basecalling is GPU-bound, assemblies need large memory, and alignment of reads tens of kilobases long is slower per read. Storage grows with read length, and the analytical stack — variant callers, phased assemblies, methylation models — changes faster than the short-read equivalent (Amarasinghe et al., 2020). Budget for validation against a truth set, not only for sequencing.

![Typical long-read analysis pipelines: basecalling, quality control, error correction, assembly, alignment and downstream analyses](./imgs/long-read-analysis-pipeline.jpg)

*Figure 2 — Typical long-read analysis pipelines for SMRT and nanopore data: basecalling, quality control, error correction, assembly, alignment and downstream analyses. From [Amarasinghe et al. (2020)](https://doi.org/10.1186/s13059-020-1935-5), CC BY 4.0.*

## A practical decision rule

One question covers most cases: does the answer require following a segment longer than a short read, or linking two positions that no single short fragment covers? If not, short reads are likely sufficient and cheaper. If so, long reads measure the thing directly, and the remaining choice is technology and depth.

For projects that need both, the sensible design is hybrid rather than a choice: short reads for depth and variant discovery, long reads for structure, phasing and assembly. Running both on the same sample, even at modest long-read depth, gives a check neither data type provides alone and makes the limits of each visible.

| Question | Short reads | Long reads | Watch |
|---|---|---|---|
| SNV and indel discovery | Strong and cheap at depth | Workable, higher cost per call | Consensus accuracy and coverage |
| Structural variation | Inferred; weak in repeats | Breakpoints observed directly | Alignment across repeats |
| Repeat expansions | Sizing unreliable | Repeat spanned and measured | Read length relative to repeat |
| Phasing and allele-specific expression | Statistical inference | Direct from single molecules | Heterozygous coverage |
| Full-length isoforms | Assembly from fragments | Transcript observed whole | Throughput per sample |

*Table 1 — Questions where the choice between short and long reads changes what can be measured.*

## On the platform

Long-read DNA and RNA analyses run as `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), covering quality control, alignment, and transcript-level output for Nanopore data. For bacterial isolates, `nf-core/bacass` ([nf-co.re/bacass](https://nf-co.re/bacass)) combines long-read assembly with annotation and quality checks. On Omicslab the pipeline, reference and parameters are recorded with the Analysis job, so the depth and technology behind a structural call remain visible.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)
- Wenger, A. M. et al. (2019). Accurate circular consensus long-read sequencing improves variant detection and assembly of a human genome. *Nature Biotechnology*, 37, 1155–1162. [doi:10.1038/s41587-019-0217-9](https://doi.org/10.1038/s41587-019-0217-9)
- Nurk, S. et al. (2022). The complete sequence of a human genome. *Science*, 376, 44–53. [doi:10.1126/science.abj6987](https://doi.org/10.1126/science.abj6987)
- Amarasinghe, S. L. et al. (2020). Opportunities and challenges in long-read sequencing data analysis. *Genome Biology*, 21, 30. [doi:10.1186/s13059-020-1935-5](https://doi.org/10.1186/s13059-020-1935-5)

- Cover image: [Nanopores](https://commons.wikimedia.org/wiki/File:Nanopores_(8364931326).jpg) — Robertson / NIST, Wikimedia Commons, Public domain
