---
slug: adapter-readthrough
title: "Adapter read-through: why adapter sequence appears inside reads"
description: "When the insert is shorter than the read, the sequencer reads into the adapter. Why that happens, how trimming tools detect it, and what the adapter content plot is telling you."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/adapter-readthrough-cover.jpg
---

:::info
Adapters are the platform-specific sequences ligated to both ends of a DNA fragment so it can bind to the flow cell and be sequenced. If the fragment is shorter than the read length, the instrument continues past the insert and reads the adapter. The adapter bases are not genomic, so they are trimmed before alignment.
:::

## The library, in the order the sequencer sees it

A sequencing library is not just the biological insert. Each fragment carries:

- a **P5** and a **P7** adapter end that attach to the flow cell;
- **sequencing primer** binding sites;
- an optional **index** read for demultiplexing;
- the **insert**, which is the part derived from the sample.

![Illumina library molecule showing adapters, primer binding sites, index reads and terminal sequences at each end](./imgs/illumina-library-adapter-structure.jpg)

*Figure 1 — Where the adapter sits in a library molecule. Double-stranded DNA (blue) is fragmented by transposomes (dark purple), and adapters (pink/green), primer-binding sites (purple/yellow), index reads (dark red/light purple) and terminal sequences (cyan/olive) are added at both ends. The sequencer therefore reads adapter and index in addition to the insert, which is why the ends of a read can contain sequence that is not in the reference. The diagram shows a tagmentation-based protocol; ligation-based libraries attach the same functional elements in a different order. From [File:DNA prep for illumina sequencing.jpg](https://commons.wikimedia.org/wiki/File:DNA_prep_for_illumina_sequencing.jpg), DMLapato, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).*

For a paired-end run, read 1 starts from one end of the insert and read 2 from the other. The read length is chosen by the run, while the insert length is a property of the library. When the insert is shorter than the read ([what insert size means](/en/blogs/insert-size)), the polymerase has nothing left to copy and continues into the adapter.

## Why it happens

Adapter read-through is common when:

- the insert size distribution includes fragments shorter than the read length;
- no size selection was performed, or the selection was broad;
- the library was made from degraded RNA or DNA, where short fragments are frequent;
- an amplicon library has a fixed short insert;
- the read length was increased without changing the library.

The proportion of affected reads varies. A small fraction is normal; a large fraction means a meaningful share of each read is not sample sequence.

## Why it matters

Adapter bases are not in the reference. Depending on the aligner, they become mismatches, soft-clipped bases or unaligned tails. That has several consequences:

- the effective read length is shorter than the nominal one;
- variant callers may see clustered mismatches near the read end, which can look like a variant if the region is also covered by other reads;
- assembly and quantification lose usable sequence;
- the run spends cycles sequencing adapter rather than sample.

Trimming removes the adapter, but it cannot recover the sequence that was never read. If most inserts are shorter than the read, the library design is the problem to fix.

## How trimming tools find the adapter

Tools such as Cutadapt, Trimmomatic and fastp use a few complementary strategies (Martin, 2011; Bolger et al., 2014; Chen et al., 2018):

- **exact or near-exact matching** of a known adapter sequence;
- **seed matching**, which finds a short exact seed and then extends the alignment;
- **paired-end overlap analysis**, which uses the fact that read 2 should overlap read 1 when the insert is short;
- **quality-aware trimming**, which removes a low-quality tail even when the adapter is not identified.

Paired-end overlap is often the most sensitive approach for short inserts, because it does not require the adapter sequence to be known exactly. It also helps distinguish a genuine adapter from a random match.

## Reading the adapter content plot

FastQC's adapter content module plots the cumulative percentage of reads with adapter at each position. A curve that rises towards the 3′ end is the expected signature of read-through: more reads reach the adapter as the read gets longer. A flat, high line from early positions suggests a different problem, such as a primer dimer or a library dominated by very short fragments.

After trimming, check the length distribution again. If the trimmed reads are much shorter than expected, or if adapter content remains high, the insert size distribution and the library protocol are worth revisiting before more sequencing is ordered.

## Practice

The script searches three embedded reads for the TruSeq motif `AGATCGGAAGAGC` and reports where each hit starts:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/find_adapter.py
```

Expected output:

```text
motif: AGATCGGAAGAGC (13 bp)

read   read length  adapter position
read1  17           -
read2  43           11
read3  39           1

2/3 reads contain the motif
```

What to look for:

- `read2` hits at position 11 of 43: the insert ran out and the read continued into adapter — read-through.
- `read3` hits at position 1: an adapter dimer, which is a different problem from a short insert.
- Exact matching finds both cases; trimming tools add seed matching and paired-end overlap analysis to catch mismatches and unknown adapters.
- 2/3 is a toy fraction — on real data the adapter content plot shows the affected share growing along the read.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Chen, S., Zhou, Y., Chen, Y. & Gu, J. (2018). fastp: an ultra-fast all-in-one FASTQ preprocessor. *Bioinformatics*, 34, i884–i890. [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Bolger, A. M., Lohse, M. & Usadel, B. (2014). Trimmomatic: a flexible trimmer for Illumina sequence data. *Bioinformatics*, 30, 2114–2120. [doi:10.1093/bioinformatics/btu170](https://doi.org/10.1093/bioinformatics/btu170)
- Martin, M. (2011). Cutadapt removes adapter sequences from high-throughput sequencing reads. *EMBnet.journal*, 17, 10–12. [doi:10.14806/ej.17.1.200](https://doi.org/10.14806/ej.17.1.200)
- Head, S. R., Komori, H. K., LaMere, S. A. et al. (2014). Library construction for next-generation sequencing: overviews and challenges. *BioTechniques*, 56, 61–77. [doi:10.2144/000114133](https://doi.org/10.2144/000114133)

- Cover image: [Agarose gel with DNA ladders on a UV transilluminator](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders_on_a_UV_transilluminator.jpg) — Joseph Elsbernd, Wikimedia Commons, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0), cropped and resized
