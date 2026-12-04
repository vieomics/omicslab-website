---
slug: multiplexing-index-hopping
title: "Multiplexing and index hopping"
description: "Pooling libraries with index sequences makes one sequencing run serve many samples. Index hopping is the failure mode of that economy: some reads end up attributed to the wrong sample."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/multiplexing-index-hopping-cover.jpg
---

:::info
Most sequencing runs process more than one library at a time. Each library carries an index sequence — a short barcode added during library preparation — and the sequencer records that index with every read, so reads can be sorted back to their samples afterwards. Index hopping is the known failure of this arrangement: a fraction of reads ends up carrying the wrong index, and therefore joins the wrong sample. This post describes how index design affects that risk and which checks are run on pooled runs.
:::

## Why libraries are pooled

Per-base cost on short-read instruments has fallen, but a large share of each run's cost is fixed: the reagents, the run time and the data processing are largely independent of how many libraries sit in the flow cell. Pooling libraries — multiplexing — spreads that fixed cost across samples. A run that sequences ten indexed libraries at one-fifth depth each is usually cheaper per sample than ten separate runs, provided the reads can be assigned back reliably.

## Index design and what it changes

The index strategy is chosen when the library is built, not at the instrument. Single indexing gives each library one 6–12 base tag; it is simple and works on most platforms, but it leaves the sample open to cross-talk. Dual indexing gives each library two tags, one at each end of the molecule, and requires both to match — reads that carry a combination never used in the pool can be identified and removed. Unique dual indexes go further: every library in the pool gets a distinct pair, which allows misassigned reads to be assigned to their true sample, not just discarded.

| Strategy | Tags per library | Detects cross-talk | Reassigns misassigned reads |
|---|---|---|---|
| Single index | one | no | no |
| Dual index | two, reused pairs allowed | partially, via unmatched combinations | no |
| Unique dual index | two, all pairs distinct | yes | yes, where the pair identifies the source |

*Table 1 — Common index strategies and what each one can do about reads that carry the wrong index.*

![Diagram of a library molecule with i5 and i7 index regions added at opposite ends during two PCR steps](./imgs/index-structure-i5-i7.png)

*Figure 1 — Where an index sits on a molecule, in one amplicon protocol. PCR1 adds the ITS2 primer pair, a sample-specific combination of i5 and i7 index regions (one pair per well of a 96-well plate), the sequencing-primer binding site and the adapter binding site; PCR2 adds a plate-level pair of i5 and i7 indexes and the flow-cell binding site. The exact layout differs between kits, but the property demultiplexing relies on is the same: the index is read from the end of the molecule, separately from the insert. From Guenay-Greunke et al. (2021), [*Scientific Reports* 11:19510](https://doi.org/10.1038/s41598-021-98018-4), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); resized to 1400 px wide, otherwise unchanged.*

## Index hopping and how it arises

The term index hopping describes reads whose two indexes come from different libraries — one tag from the molecule actually on the flow cell, the other from another sample in the pool. On patterned flow cells, free adapter molecules carrying indexes from earlier libraries can remain in the loading solution and attach elsewhere; studies of this mechanism report misassignment rates from under one percent to a few percent, depending on chemistry, pooling and laboratory handling (Kircher et al. 2012; Sinha et al. 2017). The same effect can also arise from sample carry-over during library preparation, which is a laboratory variable rather than an instrument one.

![Schematic of pooled libraries with sample index barcodes, read and molecule count matrices showing phantom molecules, a Venn diagram of CUG collisions between two samples, and measured index hopping rate](./imgs/index-hopping-phantom-molecules.png)

*Figure 2 — The mechanism and its size in one dataset. (a) Two libraries each carry a cell barcode and UMI at one end of the molecule and a sample index at the other; after pooling and sequencing, demultiplexing assigns each read by its index, and a read whose index has been swapped is counted in the other sample — a phantom molecule. (b) A toy example in which every read truly comes from sample 1: hopped reads put counts in samples 2 and 3, and those counts become phantom molecules unless they are purged. (c) Cell–UMI–gene combinations shared between two libraries sequenced on separate lanes: 52 shared, against 2.6 and 7.1 million in each, a collision rate below 6 in a million. That is a separate, much smaller effect than the hopped-index signal in (a) and (b). (d) The proportion of hopped sample indices by source sample, close to 0.3% and roughly flat across amplification levels. From Farouni et al. (2020), [*Nature Communications* 11:2704](https://doi.org/10.1038/s41467-020-16522-z), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); unchanged.*

## Where misassignment matters

For many analyses a low misassignment rate is tolerable. Bulk expression profiling averages over millions of reads, and a sub-percent contribution from another sample changes little. The picture is different for analyses that read small fractions of signal: single-cell datasets where a sample's identity is carried by a hashtag, low-frequency variant detection, ancient or forensic samples, and any work that relies on absence of a sequence in a negative control. In these settings even one percent cross-talk can move a result, and studies have shown how index switching spreads signal between multiplexed samples (Sinha et al. 2017).

## Checks run on pooled runs

At least one library is routinely kept out of the pool as an unindexed or uniquely indexed control, and reads carrying index combinations that were never loaded are treated as a measured quantity rather than ignored. For projects where sample identity is critical, unique dual indexes are the first-choice configuration. Demultiplexing parameters — how many mismatches to tolerate, whether unmatched combinations are written out — are recorded with the run, so that a later question about cross-talk can be answered from the files rather than re-sequenced.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Kircher M, Sawyer S, Meyer M. Double indexing overcomes inaccuracies in multiplex sequencing on the Illumina platform. *Nucleic Acids Research.* 2012;40(1):e3. [doi:10.1093/nar/gkr771](https://doi.org/10.1093/nar/gkr771)
- Sinha R, Stanley G, Gulati GS, et al. Index switching causes "spreading-of-signal" across multiplexed samples in sequencing single-cell data. *eLife.* 2017;6:e26257. [doi:10.7554/eLife.26257](https://doi.org/10.7554/eLife.26257)
- Rohland N, Reich D. Cost-effective, high-throughput DNA sequencing libraries for multiplexed target capture. *Genome Research.* 2012;22(5):939–946. [doi:10.1101/gr.128124.111](https://doi.org/10.1101/gr.128124.111)
- Farouni R, Djambazian H, Ferri LE, et al. Model-based analysis of sample index hopping reveals its widespread artifacts in multiplexed single-cell RNA-sequencing. *Nature Communications.* 2020;11:2704. [doi:10.1038/s41467-020-16522-z](https://doi.org/10.1038/s41467-020-16522-z)
- Guenay-Greunke Y, Bohan DA, Traugott M, Wallinger C. Handling of targeted amplicon sequencing data focusing on index hopping and demultiplexing using a nested metabarcoding approach in ecology. *Scientific Reports.* 2021;11:19510. [doi:10.1038/s41598-021-98018-4](https://doi.org/10.1038/s41598-021-98018-4)
