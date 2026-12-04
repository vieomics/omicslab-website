---
slug: gc-content-pcr-bias
title: "GC content and PCR bias in short-read sequencing"
description: "GC-rich and GC-poor fragments do not always amplify with equal efficiency. What the GC distribution in a QC report can and cannot tell you, and why coverage sometimes follows GC."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/gc-content-pcr-bias-cover.jpg
---

:::info
GC content is the share of guanine and cytosine bases in a sequence. PCR does not copy every fragment with exactly the same efficiency, and the direction of that bias depends on the polymerase, buffer, cycle number and amount of input. The result can be coverage that follows GC instead of biology.
:::

## What GC content measures

GC content is the number of G and C bases divided by the total number of bases, usually reported as a percentage. It is normally calculated over a window — a gene, an exon, a 1 kb bin — because a whole-genome value hides the variation that matters locally. A read inherits the GC content of the fragment it came from, so a pile of reads over a GC-rich region will itself be GC-rich.

GC content varies widely between genomes and between regions of a single genome. That variation is real, and a shifted GC distribution is not by itself evidence of a problem.

## Why PCR can favour one end of the range

Library amplification goes through repeated rounds of denaturation, primer annealing and extension. GC-rich templates have stronger base stacking and tend to form more secondary structure, which can make denaturation and extension less efficient. AT-rich templates separate more easily, but their primers can anneal less stably. The net effect is not a simple rule that "GC-rich always amplifies worse": Aird et al. (2011) found under-representation at both ends of the GC range depending on the polymerase and buffer, and Benjamini and Speed (2012) describe GC bias as a common, measurable distortion rather than an exceptional failure.

The practical consequence is that the bias is protocol-specific. A library prepared with a different polymerase, a different number of cycles, or a PCR-free protocol may show a different pattern on the same DNA.

## How the bias appears in data

Three observations are worth separating:

1. **A shifted GC distribution in FastQC.** The module compares the sample to a theoretical distribution. A shift can reflect a real AT-rich or GC-rich genome, an amplicon panel, or a metagenome; it is a prompt to compare, not a diagnosis.
2. **Coverage that correlates with GC.** Binning the reference into windows and plotting mean depth against window GC often shows a curve rather than a flat line. The shape of that curve is more informative than a single correlation coefficient.
3. **Local dropouts.** High-GC exons or GC-poor intergenic regions may be covered far below the genome average while the overall mean looks acceptable. This is one reason breadth of coverage is reported alongside mean depth.

![Regional coverage against GC content in three panels, showing negative, flat and positive slopes](./imgs/gc-coverage-vs-gc-content.jpg)

*Figure 1 — Coverage plotted against GC content in three panels. Each point is a genomic window and the line is the fitted relationship between regional coverage (normalised to the mean) and the GC content of the window; the legends give slopes of −3.82, 0.04 and 3.71. In the first panel coverage falls as GC rises, the second is almost flat, and the third rises with GC, so the direction and strength of the bias are properties of the library and its protocol. That is why a curve is best compared across samples from the same run rather than corrected on the assumption that GC-rich always amplifies worse. From [File:GC plot slope.jpg](https://commons.wikimedia.org/wiki/File:GC_plot_slope.jpg), Mindaugas, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).*

Duplication can co-occur with GC bias — inefficient fragments may be over-amplified to compensate — but one does not prove the other.

## What to check before correcting

Before applying a correction, it helps to establish whether the pattern is technical:

- compare the sample's GC distribution with the reference and with the other libraries in the same run;
- plot depth against GC in windows and check whether the curve is consistent across samples;
- inspect negative controls and the library protocol, especially the number of PCR cycles;
- check whether a PCR-free library from the same material shows the same pattern.

Tools such as `computeGCBias` and `correctGCBias` in deepTools implement a correction, but a correction is a model. If the reference GC content is wrong, or the bias is actually biological, the correction can remove signal rather than noise. Report the correction and its parameters, and check whether variant calls or expression estimates change after it.

## What it does not mean

A GC shift is not automatically contamination, and a flat GC profile is not automatically clean. Amplicon sequencing, metagenomic samples and organisms with extreme base composition all produce non-default distributions. The useful question is whether the observed GC pattern matches what the library and the sample were expected to produce.

## Practice

Four embedded 10 bp reads have deliberately different composition, and the script reports GC per read and for the whole set:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/gc_content.py
```

Expected output:

```text
read   length  GC  GC%
read1  10      6   60.0%
read2  10      0   0.0%
read3  10      6   60.0%
read4  10      5   50.0%

overall: 17/40 bases GC = 42.5%
```

What to look for:

- Per-read GC spans 0–60% while the overall value is 42.5%: the mean hides the spread, in both directions.
- The reads are the same length and differ only in composition, so the spread comes from the sequences, not the lengths.
- A distribution shifted from the expectation is a prompt to compare with the reference and the other libraries, not a contamination diagnosis.
- PCR bias acts on fragments before they become reads, so reads over a GC-rich region inherit that region's GC.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Aird, D., Ross, M. G., Chen, W.-S. et al. (2011). Analyzing and minimizing PCR amplification bias in Illumina sequencing libraries. *Genome Biology*, 12, R18. [doi:10.1186/gb-2011-12-2-r18](https://doi.org/10.1186/gb-2011-12-2-r18)
- Benjamini, Y. & Speed, T. P. (2012). Summarizing and correcting the GC content bias in high-throughput sequencing. *Nucleic Acids Research*, 40, e72. [doi:10.1093/nar/gks001](https://doi.org/10.1093/nar/gks001)
- Ross, M. G., Russ, C., Costello, M. et al. (2013). Characterizing and measuring bias in sequence data. *Genome Biology*, 14, R51. [doi:10.1186/gb-2013-14-5-r51](https://doi.org/10.1186/gb-2013-14-5-r51)
- Ramírez, F., Dündar, F., Diehl, S., Grüning, B. A. & Manke, T. (2014). deepTools: a flexible platform for exploring deep-sequencing data. *Nucleic Acids Research*, 42, W187–W191. [doi:10.1093/nar/gku365](https://doi.org/10.1093/nar/gku365)

- Cover image: [PCR machine](https://commons.wikimedia.org/wiki/File:PCR_machine.jpg) — Tinojasontran, Wikimedia Commons, public domain
