---
slug: n50-and-assembly-metrics
title: "N50 and assembly metrics: what the numbers describe"
description: "N50 is a weighted median contig length, not an average and not a quality score. How to read it alongside L50, total length and reference-based metrics such as genome fraction."
authors: [vieomics]
tags: [fundamental, genomics]
image: ./imgs/n50-and-assembly-metrics-cover.jpg
---

:::info
N50 answers one question: how long are the contigs that hold half of the assembly? Sort the contigs from longest to shortest, add their lengths until the running total reaches 50% of the assembly, and the length of the contig that crosses that point is the N50. It rewards long contigs and says nothing about whether they are correct.
:::

## A worked example

Suppose an assembly has four contigs of 4, 3, 2 and 1 kb, for a total of 10 kb. Half of the total is 5 kb. Adding from the longest:

- 4 kb → 4 kb (40%);
- 3 kb → 7 kb (70%), which passes 50%.

The contig that crosses the halfway point is the 3 kb contig, so N50 = 3 kb. The L50 is 2, the number of contigs needed to reach half of the assembly.

This is why N50 is described as a weighted median. It is not the mean contig length (which would be 2.5 kb here) and it is not the median of the contig lengths (also 2.5 kb); it weights each contig by its length, so a few long contigs dominate.

## What N50 rewards and what it hides

Because the metric is weighted by length, joining two contigs or removing many short ones both raise N50. Removing short contigs also lowers the total assembly length, which is why N50 should never be reported alone. A filtered assembly can have a better N50 and a worse genome fraction than the unfiltered one.

N50 also says nothing about base accuracy, structural correctness or completeness. An assembly can have a high N50 and still contain a misjoin that fuses two chromosomes. That is what reference-based checks are for.

## The metrics worth reporting together

| Metric | What it describes | Typical caveat |
| --- | --- | --- |
| Total length | Sum of all contig lengths | Compare with the expected genome size |
| Number of contigs | Fragmentation | Can be reduced by filtering |
| N50 / L50 | Contiguity, length-weighted | Insensitive to errors |
| Largest contig | Longest continuous piece | One contig can dominate |
| Genome fraction | Share of the reference covered | Requires a reference |
| Mismatches / indels | Base-level agreement | Requires a reference |

QUAST reports these together and adds reference-based counts when `-r` is supplied (Gurevich et al., 2013). Without a reference, it still reports N50 and lengths, but not genome fraction or mismatch rates — the numbers that say whether the contigs are right.

## Reading a report in context

A bacterial isolate with a 5 Mb genome and an N50 of 2.5 Mb is a different result from a metagenome assembly with the same N50. Compare assemblies of similar genome size, similar sequencing technology and similar filtering. For a small synthetic example, an N50 of 2,500 bp across two contigs is expected; for a finished bacterial genome it would indicate heavy fragmentation.

The same caution applies to completeness tools. BUSCO percentages and N50 answer different questions: one asks whether expected genes are present, the other asks how the sequence is arranged. Neither replaces the other, and neither replaces a reference comparison when one is available.

## Practice

The script builds the four-contig assembly from the worked example — 4, 3, 2 and 1 kb — and computes N50 and L50:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/n50.py
```

Expected output:

```text
contigs:      4
total length: 10000 bp
largest:      4000 bp
N50:          3000 bp
L50:          2 contigs (half of the assembly is 5000 bp)
```

What to look for:

- N50 is 3000 bp and L50 is 2: the running total passes 5 kb at the 3 kb contig, the arithmetic shown above.
- Total length and contig count travel with N50 — dropping the short contigs would raise N50 and lower the total.
- The mean contig length is 2500 bp, below the N50: N50 is length-weighted, not an average.
- Nothing here says the contigs are correct; genome fraction and mismatch counts need a reference.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Gurevich, A., Saveliev, V., Vyahhi, N. & Tesler, G. (2013). QUAST: quality assessment tool for genome assemblies. *Bioinformatics*, 29, 1072–1075. [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Salzberg, S. L., Phillippy, A. M., Zimin, A. et al. (2012). GAGE: a critical evaluation of genome assemblies and assembly algorithms. *Genome Research*, 22, 557–567. [doi:10.1101/gr.131383.111](https://doi.org/10.1101/gr.131383.111)
- Miller, J. R., Koren, S. & Sutton, G. (2010). Assembly algorithms for next-generation sequencing data. *Genomics*, 95, 315–327. [doi:10.1016/j.ygeno.2010.03.001](https://doi.org/10.1016/j.ygeno.2010.03.001)

- Cover image: [Whole genome sequencing process](https://commons.wikimedia.org/wiki/File:Whole_genome_sequencing_process.jpg) — Centers for Disease Control and Prevention, Wikimedia Commons, public domain
