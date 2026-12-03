---
slug: edna-biodiversity
title: "Environmental DNA for biodiversity monitoring"
description: "Water, soil and air carry DNA from the organisms that live in them. This post describes how eDNA surveys are built, which assumptions they rest on, and what an eDNA detection can and cannot be taken to mean."
tags: [environmental-genomics, edna, article]
authors: [vieomics]
image: ./imgs/edna-biodiversity-cover.jpg
---

:::info
Environmental DNA, or eDNA, is DNA collected from an environment — water, sediment, soil, snow or air — rather than from an individual organism. Species detection from that material was demonstrated in pond water more than a decade ago, and metabarcoding has since been applied to fish, amphibians, plants and invertebrates in lakes, rivers and oceans. The appeal is clear for monitoring: one water sample can report on a community that would otherwise require traps, nets and observers. The interpretation, however, is mediated by sampling, transport and degradation, and an eDNA result has to be read with those steps in mind. This post describes where the signal comes from and what a detection supports.
:::

## What an eDNA survey actually measures

An eDNA survey does not sequence organisms; it sequences the DNA they shed. Sloughed cells, mucus, faeces, pollen and decaying tissue all contribute to the pool that a filter or a soil extraction captures, along with DNA from bacteria, fungi and any people who handled the equipment. The result of a metabarcoding run is therefore a record of DNA presence at the time and place of sampling, not a census of individuals, not a biomass estimate and not a statement about who was alive that day.

A single detection of a rare species in a sample is evidence that its DNA was present; whether the animal was present, at what distance and how recently are separate questions the data alone do not answer. The safest framing is to report the detection itself, with the sampling context, and to treat presence–absence conclusions as the primary output.

## Sources, transport and degradation

DNA enters water continuously from organisms and continuously decays. Degradation is relatively fast, with detectable signal typically declining over days to weeks, so eDNA tends to reflect recent, local presence rather than a long history. The DNA is also not stationary: it drifts with currents, settles into sediment, and is transported downstream, so a detection at a point can correspond to an organism upstream of that point. How far it travels depends on the system, the species and the assay, with estimates from tens of metres to kilometres in running water.

These properties shape sampling design. Filter volume, pore size, replication and the choice of sampling point all change what is captured. A design built for a small pond does not transfer to a river, and negative results are particularly sensitive to it: failure to detect a species that is present can follow from too little water filtered, insufficient replication or an assay that does not amplify the target under the conditions used.

## Assay design and reference databases

Two technical choices dominate the taxonomic output. The first is the marker: a short, variable region that amplifies across a target group while discriminating between species. No single marker does this for all life, so most studies combine one marker per group — fish, amphibians, plants, invertebrates — and accept that taxa outside the amplification range are invisible. The second is the reference database: a sequence can only be assigned if a matching, correctly identified reference sequence exists. Gaps in databases translate directly into unassigned or misassigned sequences, and the gaps are uneven across taxonomic groups and regions.

| Component | What it determines | Common failure mode |
|---|---|---|
| Marker (primer pair) | Which taxa are recoverable at all | Taxa outside the amplification range go undetected |
| Reference database | Which sequences can be named | Species absent from the database remain unassigned or are mislabelled |
| Sampling design | Which part of the community is represented | Negative result despite presence |
| Degradation and transport | The spatial and temporal meaning of a detection | Detection attributed to the sampling point itself |

*Table 1 — Every step between a living organism and a species name in a table carries its own assumptions.*

## What eDNA supports, and what it does not

As a presence–absence tool, eDNA has performed well in comparisons with conventional survey methods for aquatic vertebrates, and in several cases it has detected species that visual and capture-based surveys missed. It is also comparatively non-invasive, which matters for rare and protected species. Detection probability is rarely 1, however, and most published studies model it explicitly rather than assume it.

Where the claims get harder is in relative abundance. The amount of DNA an organism sheds varies with size, life stage, physiology and behaviour, so sequence counts cannot be read as counts of individuals. Studies comparing eDNA quantities with biomass or abundance have found correlations in controlled settings, but the relationship is organism- and context-specific, and we treat quantitative interpretations as preliminary unless calibrated for the system at hand.

## On the platform

For amplicon-based eDNA surveys — 16S, 18S, ITS or COI markers — QC, primer trimming, denoising and taxonomic assignment run through [nf-core/ampliseq](https://nf-co.re/ampliseq). On Omicslab the pipeline is an analysis job: sample metadata, the ASV table and the taxonomic assignments are stored alongside the run, so the survey can be re-analysed when databases improve.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ficetola GF, Miaud C, Pompanon F, Taberlet P. Species detection using environmental DNA from water samples. *Biol Lett.* 2008;4(4):423–425. [doi:10.1098/rsbl.2008.0118](https://doi.org/10.1098/rsbl.2008.0118)
- Thomsen PF, Willerslev E. Environmental DNA — an emerging tool in conservation for monitoring past and present biodiversity. *Biol Conserv.* 2016;183:4–18. [doi:10.1016/j.biocon.2014.11.019](https://doi.org/10.1016/j.biocon.2014.11.019)
- Deiner K, Bik EM, Mächler E, Seymour M, Lacoursière-Roussel A, Altermatt F, et al. Environmental DNA metabarcoding: transforming how we survey animal and plant communities. *Mol Ecol.* 2017;26(21):5872–5895. [doi:10.1111/mec.14350](https://doi.org/10.1111/mec.14350)
- Miya M, Sato Y, Fukunaga T, Sado T, Poulsen JY, Sato K, et al. MiFish, a set of universal PCR primers for metabarcoding environmental DNA from fishes: detection of more than 250 subtropical marine species. *R Soc Open Sci.* 2015;2(7):150088. [doi:10.1098/rsos.150088](https://doi.org/10.1098/rsos.150088)
