---
slug: umi-basics
title: "Unique molecular identifiers in sequencing"
description: "A unique molecular identifier is a random tag added to each molecule before amplification. It lets downstream analysis tell original molecules from PCR copies, and consensus reads from single reads."
authors: [vieomics]
tags: [sequencing, umi, article]
image: ./imgs/umi-basics-cover.jpg
---

:::info
PCR copies every molecule in a sequencing library many times, and the sequencer cannot tell an original molecule from one of its copies. A unique molecular identifier (UMI) is a short random sequence attached to each molecule before amplification; every copy carries the same tag, so reads can be grouped by tag and collapsed into one consensus per original molecule. This post describes what UMIs correct, where the method strains, and the checks involved in interpreting the consensus.
:::

## What a UMI is

A UMI is a stretch of random or semi-random bases, typically 8–14 bases long, placed in the adapter or primer next to the sample index. When a library with UMIs is amplified, each PCR copy inherits the tag of its founding molecule. Reads sharing the same tag, mapped to the same position, are treated as observations of one molecule rather than independent ones. The idea was demonstrated for absolute molecule counting in early experiments on the method (Kivioja et al. 2012) and is now standard in several library kits.

## What UMIs correct

Two error sources dominate short-read data after library construction. The first is duplicate reads: PCR amplifies some molecules more than others, so coverage is uneven and simple duplicate removal discards real coverage. With UMIs, duplicates become information — the group size estimates the molecule count before amplification, which is what single-cell expression quantification relies on (Islam et al. 2014). The second is amplification and sequencing errors within a tag group: taking a consensus over a group of reads reduces the error rate of the underlying molecule, an approach taken to its extreme in duplex sequencing, where both strands of the original molecule are tagged and errors that appear in only one strand are discarded (Schmitt et al. 2012).

| Use | What the UMI contributes | Assumes |
|---|---|---|
| Molecule counting | group size estimates original molecule count | tags are assigned before amplification |
| Consensus calling | errors not shared by the group can be removed | sufficient reads per tag group |
| Duplex error correction | independent reads of both strands must agree | tags distinguish strand of origin |

*Table 1 — Three uses of UMIs and the assumption each one rests on.*

## Where the method strains

The tag itself can be misread, so error rates must be estimated before comparing UMI groups to each other. Two different molecules can receive the same tag — a collision — especially in deep libraries with short tags; whether two reads with the same tag are copies or two originals is then an inference, not an observation, and methods adjust for it using the available tag space (Smith et al. 2017). Very low-input libraries produce small tag groups, and a consensus over three reads removes far less error than one over thirty. Finally, UMIs correct errors within a molecule but say nothing about which molecules were lost before tagging: a bias introduced during extraction or fragmentation survives consensus building unchanged.

## Interpreting the consensus

We report tag-group statistics alongside the consensus: the distribution of reads per group, the estimated collision rate, and how many consensus reads remain after collapsing. A tag group of two carrying an identical rare error is weaker evidence than a group of twenty that disagrees with the reference in one read. Whether a consensus is built per strand or across strands changes what it means for variant calling, and that choice is recorded with the result. Where UMIs are present in a dataset, we use them; where they are absent, we state that duplicate removal is approximate and that single-read variant calls carry the full error rate of the platform.

## On the platform

[nf-core/sarek](https://nf-co.re/sarek) includes a UMI-aware workflow that builds consensus reads from tagged libraries with fgbio before variant calling, alongside the standard short-read path. On Omicslab the pipeline runs as an Analysis job, so the UMI parameters, the consensus step and the tool versions stay together with the result.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Kivioja T, Vähärautio A, Karlsson K, et al. Counting absolute numbers of molecules using unique molecular identifiers. *Nature Methods.* 2012;9(1):72–74. [doi:10.1038/nmeth.1778](https://doi.org/10.1038/nmeth.1778)
- Islam S, Zeisel A, Joost S, et al. Quantitative single-cell RNA-seq with unique molecular identifiers. *Nature Methods.* 2014;11(2):163–166. [doi:10.1038/nmeth.2772](https://doi.org/10.1038/nmeth.2772)
- Schmitt MW, Kennedy SR, Fox EJ, et al. Detection of ultra-rare mutations by next-generation sequencing. *PNAS.* 2012;109(36):14508–14513. [doi:10.1073/pnas.1208715109](https://doi.org/10.1073/pnas.1208715109)
- Smith T, Heger A, Sudbery I. UMI-tools: modelling sequencing errors with Unique Molecular Identifiers. *Genome Biology.* 2017;18:20. [doi:10.1186/s13059-016-1145-5](https://doi.org/10.1186/s13059-016-1145-5)
