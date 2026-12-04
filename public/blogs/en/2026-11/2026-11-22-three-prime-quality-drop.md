---
slug: three-prime-quality-drop
title: "Why base quality falls at the 3′ end of Illumina reads"
description: "The quality decline at the end of a read is a property of sequencing by synthesis, not a sign that the run failed. What causes it, when it is abnormal, and why trimming is a trade-off."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/three-prime-quality-drop-cover.jpg
---

:::info
On many Illumina runs the per-base quality is highest near the start of the read and declines towards the 3′ end. This is expected behaviour of sequencing by synthesis: each cycle adds signal decay and a small fraction of clusters fall out of phase. The slope varies with the instrument, the chemistry and the library, so the shape of the curve matters more than a single value.
:::

## The chemistry in one paragraph

Illumina sequencing uses reversible terminators: in each cycle one fluorescently labelled base is incorporated per cluster, imaged, then the terminator and dye are removed so the next cycle can proceed. The signal is therefore cumulative. A cluster that fails to incorporate a base, or fails to cleave the terminator, falls behind the others, and the camera begins to read a mixture of positions rather than one position. That is phasing and pre-phasing (Kircher et al., 2009).

As cycles increase, the in-phase fraction decays and the signal-to-noise ratio falls. The basecaller notices this and lowers its confidence, which appears as a downward slope in the per-base quality plot.

![Per-base quality across a 75 bp Illumina read, highest at the start and falling towards the 3-prime end](./imgs/fastqc-per-base-quality.jpg)

*Figure 1 — A per-base quality profile from a 75 bp short-read run: mean Phred score at each cycle (blue line), median and quartiles (yellow boxes) and the 10th–90th percentile range (whiskers), placed against the instrument's quality bands. Quality is highest in the first cycles and falls towards the 3′ end, the shape expected from phasing, signal decay and reduced cluster resolution; the widening spread shows that some reads lose quality much faster than others. From [File:FastQC graph.jpg](https://commons.wikimedia.org/wiki/File:FastQC_graph.jpg), Mindaugas, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).*

## What the slope includes

Several effects add to the same curve:

- **Phasing and pre-phasing.** Incomplete incorporation or cleavage accumulates over cycles; the basecaller estimates these rates and corrects for them, but the correction is not perfect.
- **Signal decay.** Fluorophores can bleach or fail to be fully removed; older chemistries and longer reads are more affected.
- **Cluster density and focus.** Dense or poorly focused clusters are harder to resolve, and the effect can grow as the run proceeds.
- **Library composition.** GC-rich templates, secondary structure and homopolymers can slow incorporation and reduce signal quality at specific positions.

The relative contribution depends on the platform and the run, so a slope that is normal on one instrument may be unusual on another.

## What is normal and what is not

A gradual decline over the read is common. A sharp drop at a fixed position, a drop that affects only one colour channel, or a read that starts low and stays low are different signals:

- a sharp drop often coincides with the end of the insert and adapter read-through;
- a colour-specific problem suggests a channel or chemistry issue rather than biology;
- uniformly low quality from the first cycle points to the run setup or the library, not to the later cycles.

Comparing samples within the same run is more informative than comparing against a remembered threshold. One sample with a steeper slope among otherwise similar libraries deserves a look at its library and its insert size.

## Why trimming is a trade-off

Trimming the low-quality tail removes bases that are more likely to be wrong, which can improve alignment and reduce false variants. It also shortens the read, and shorter reads are harder to map uniquely, especially in repetitive regions. A Q20 or Q30 threshold is therefore a choice about which errors matter for the question, not a universal fix.

If the decline starts unusually early, trimming treats the symptom. The library, the loading concentration or the instrument run is the place to look, and a repeat run may be cheaper than compensating downstream.

## Practice

Four embedded 8 bp reads fall from Q40 to Q20 towards their 3′ ends, and the script averages every position across the reads:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/quality_profile.py
```

Expected output:

```text
pos  mean Q
1    40.0
2    40.0
3    40.0
4    35.0
5    35.0
6    35.0
7    30.0
8    30.0

4 reads x 8 bp, overall mean Q 35.6
```

What to look for:

- The profile is highest at the start and declines towards the 3′ end — the shape expected from phasing and signal decay.
- The decline is stepped here because only two of the four reads drop; on real data it is gradual and the spread between reads widens with it.
- A sharp drop at a fixed early position would point at adapter read-through, not at the general slope.
- The overall mean (35.6) hides where the decline happens; the per-position profile is the thing to plot and to compare between samples.

Full example: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## References

- Bentley, D. R., Balasubramanian, S., Swerdlow, H. P. et al. (2008). Accurate whole human genome sequencing using reversible terminator chemistry. *Nature*, 456, 53–59. [doi:10.1038/nature07517](https://doi.org/10.1038/nature07517)
- Fuller, C. W., Middendorf, L. R., Benner, S. A. et al. (2009). The challenges of sequencing by synthesis. *Nature Biotechnology*, 27, 1013–1023. [doi:10.1038/nbt.1585](https://doi.org/10.1038/nbt.1585)
- Kircher, M., Stenzel, U. & Kelso, J. (2009). Improved base calling for the Illumina Genome Analyzer using machine learning strategies. *Genome Biology*, 10, R83. [doi:10.1186/gb-2009-10-8-r83](https://doi.org/10.1186/gb-2009-10-8-r83)
- Ledergerber, C. & Dessimoz, C. (2011). Base-calling for next-generation sequencing platforms. *Briefings in Bioinformatics*, 12, 489–497. [doi:10.1093/bib/bbq077](https://doi.org/10.1093/bib/bbq077)

- Cover image: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en)
