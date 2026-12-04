---
slug: edna-biodiversity
title: "Environmental DNA for biodiversity monitoring"
description: "Water, soil and air carry DNA from the organisms that live in them. This post describes how eDNA surveys are built, which assumptions they rest on, and what an eDNA detection can and cannot be taken to mean."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/edna-biodiversity-cover.jpg
---

:::info
Environmental DNA, or eDNA, is DNA collected from an environment — water, sediment, soil, snow or air — rather than from an individual organism. Species detection from that material was demonstrated in pond water more than a decade ago, and metabarcoding has since been applied to fish, amphibians, plants and invertebrates in lakes, rivers and oceans. The appeal is clear for monitoring: one water sample can report on a community that would otherwise require traps, nets and observers. The interpretation, however, is mediated by sampling, transport and degradation, and an eDNA result has to be read with those steps in mind. This post describes where the signal comes from and what a detection supports.
:::

## What an eDNA survey actually measures

An eDNA survey does not sequence organisms; it sequences the DNA they shed. Sloughed cells, mucus, faeces, pollen and decaying tissue all contribute to the pool that a filter or a soil extraction captures, along with DNA from bacteria, fungi and any people who handled the equipment. The result of a metabarcoding run is therefore a record of DNA presence at the time and place of sampling, not a census of individuals, not a biomass estimate and not a statement about who was alive that day. The chain between the sample and that record — filtration, preservation, extraction, target detection, library preparation, sequencing and then basecalling, quality filtering, demultiplexing and taxonomic assignment — is set out as an explicit workflow by Ip and colleagues, who treat every step as a trade-off in cost, time, reliability and equipment (Ip et al., 2026).

![Sankey-style overview of an eDNA workflow from sample collection and filtration through preservation, extraction, target detection, library preparation, sequencing, basecalling, quality filtering, demultiplexing and taxonomic assignment, with alternative methods at each step and axes of cost, time, reliability and equipment](./imgs/edna-workflow-tradeoffs-ip2026.jpg)

*Figure 1 — The sampling-to-assignment chain, drawn as choices rather than as a fixed protocol. Ribbons link the alternatives available at each step — filtration devices, preservation and extraction kits, broad or specific target detection (metabarcoding versus qPCR), library preparation, sequencing platforms, basecalling models, demultiplexing tools and taxonomic classifiers — with the vertical axis ordering them by a composite of cost, time and equipment per taxon detected and the horizontal axis running the steps in sequence. Red arrows mark the steps benchmarked in that study; the greyed library-preparation and sequencing labels, and options such as the MinION Mk1C, are shown as illustrative choices that were selected rather than tested. From Ip YCA, Allan EA, Hirsch SL and Kelly RP, "Fast, Flexible, Feasible: A Transparent Framework for Evaluating eDNA Workflow Trade-Offs in Resource-Limited Settings", *Molecular Ecology Resources* 26(1) (2026), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1111/1755-0998.70091](https://doi.org/10.1111/1755-0998.70091), [PMC12760245](https://pmc.ncbi.nlm.nih.gov/articles/PMC12760245/); figure file used unchanged.*

A single detection of a rare species in a sample is evidence that its DNA was present; whether the animal was present, at what distance and how recently are separate questions the data alone do not answer. The safest framing is to report the detection itself, with the sampling context, and to treat presence–absence conclusions as the primary output.

## Sources, transport and degradation

DNA enters water continuously from organisms and continuously decays. Degradation is relatively fast, with detectable signal typically declining over days to weeks, so eDNA tends to reflect recent, local presence rather than a long history. The DNA is also not stationary: it drifts with currents, settles into sediment, and is transported downstream, so a detection at a point can correspond to an organism upstream of that point. How far it travels depends on the system, the species and the assay, with estimates from tens of metres to kilometres in running water.

These properties shape sampling design. Filter volume, pore size, replication and the choice of sampling point all change what is captured. A design built for a small pond does not transfer to a river, and negative results are particularly sensitive to it: failure to detect a species that is present can follow from too little water filtered, insufficient replication or an assay that does not amplify the target under the conditions used.

## Assay design and reference databases

Two technical choices dominate the taxonomic output. The first is the marker: a short, variable region that amplifies across a target group while discriminating between species. No single marker does this for all life, so most studies combine one marker per group — fish, amphibians, plants, invertebrates — and accept that taxa outside the amplification range are invisible. The second is the reference database: a sequence can only be assigned if a matching, correctly identified reference sequence exists. Gaps in databases translate directly into unassigned or misassigned sequences, and the gaps are uneven across taxonomic groups and regions. A year of sampling on one river shows what those two choices deliver together: at 14 sites on the River Conwy in Wales, the 12S marker assigned fish reads to species, while the 18S and COI markers run on the same samples resolved metazoans and aquatic arthropods only to phylum, with the thinly sampled phyla drawn in white and an "Other" category in the key (Perry et al., 2024).

![Stacked bars of normalised eDNA reads for 14 sampling sites along the River Conwy, grouped into upper, middle and lower sections and shown in three rows for fish detected with the 12S marker, metazoans with the 18S marker and aquatic arthropods with the COI marker, each bar coloured by taxon](./imgs/edna-riverine-detections-perry2024.jpg)

*Figure 2 — Detection, site by site and marker by marker: normalised read shares from 14 sites (E01–E14) on the River Conwy, Wales, sampled at 19 timepoints across a year and grouped into upper, middle and lower sections, each thin bar one sample. The rows are the three assays run on the same material — fish with the 12S marker (b), identified to species; metazoans with the 18S marker (c) and aquatic arthropods with the COI marker (d), both identified only to phylum, with white marking the lower-read-count phylum and "Other" carried in the key. The composition changes along the river and between timepoints, and the three markers do not report the same communities at the same resolution. The catchment map, panel (a) of the source figure, is not shown here because the map data carry their own Crown copyright and Ordnance Survey licence. From Perry WB, Seymour M, Orsini L, Jâms IB, Milner N, Edwards F, et al., "An integrated spatio-temporal view of riverine biodiversity using environmental DNA metabarcoding", *Nature Communications* 15 (2024), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41467-024-48640-3](https://doi.org/10.1038/s41467-024-48640-3), [PMC11116482](https://pmc.ncbi.nlm.nih.gov/articles/PMC11116482/); cropped to panels b–d and resized, otherwise unchanged.*

| Component | What it determines | Common failure mode |
|---|---|---|
| Marker (primer pair) | Which taxa are recoverable at all | Taxa outside the amplification range go undetected |
| Reference database | Which sequences can be named | Species absent from the database remain unassigned or are mislabelled |
| Sampling design | Which part of the community is represented | Negative result despite presence |
| Degradation and transport | The spatial and temporal meaning of a detection | Detection attributed to the sampling point itself |

*Table 1 — Every step between a living organism and a species name in a table carries its own assumptions.*

## What eDNA supports, and what it does not

As a presence–absence tool, eDNA has performed well in comparisons with conventional survey methods for aquatic vertebrates, and in several cases it has detected species that visual and capture-based surveys missed. It is also comparatively non-invasive, which matters for rare and protected species. Detection probability is rarely 1, however, and most published studies model it explicitly rather than assume it. The comparison with a standardised method is documented lake by lake: over a year of sampling in three French lakes, metabarcoding returned more fish species than the WFD gillnet protocol run at the same sites, and the species recovered only by eDNA included benthic taxa, a small introduced cyprinid and the anadromous eel — which the authors read as the higher sensitivity of eDNA against the selectivity of the net, while noting that the overall advantage did not hold at every location or in every campaign (Hervé et al., 2022).

![Three Venn diagrams comparing the number of fish species detected by eDNA metabarcoding with those found by standardised gillnet surveys in three lakes: Aiguebelette, Serre-Ponçon and Etang des Aulnes](./imgs/edna-vs-gillnet-detections-alix2022.jpg)

*Figure 3 — Two surveys of the same fish communities: species detected by eDNA metabarcoding pooled across campaigns (yellow) against species found by the WFD-standardised gillnet protocol, two campaigns per lake (blue), for (A) Lake Aiguebelette, (B) Lake Serre-Ponçon and (C) the Etang des Aulnes. The counts shown are 14 species recorded by both methods and 5 by eDNA only at Aiguebelette, 13 shared with 5 eDNA-only and 1 gillnet-only at Serre-Ponçon, and 11 shared with 6 eDNA-only and 1 gillnet-only at the Etang des Aulnes — eDNA richer in total at all three sites, but not in every single campaign. From Hervé A, Domaizon I, Baudoin JM, Dejean T, Gibert P, Jean P, et al., "Spatio-temporal variability of eDNA signal and its implication for fish monitoring in lakes", *PLOS ONE* 17(8) (2022), Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1371/journal.pone.0272660](https://doi.org/10.1371/journal.pone.0272660), [PMC9374266](https://pmc.ncbi.nlm.nih.gov/articles/PMC9374266/); resized, otherwise unchanged.*

Where the claims get harder is in relative abundance. The amount of DNA an organism sheds varies with size, life stage, physiology and behaviour, so sequence counts cannot be read as counts of individuals. Studies comparing eDNA quantities with biomass or abundance have found correlations in controlled settings, but the relationship is organism- and context-specific, and quantitative interpretations are treated as preliminary unless calibrated for the system at hand.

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
- Ip YCA, Allan EA, Hirsch SL, Kelly RP. Fast, flexible, feasible: a transparent framework for evaluating eDNA workflow trade-offs in resource-limited settings. *Mol Ecol Resour.* 2026;26(1):e70091. [doi:10.1111/1755-0998.70091](https://doi.org/10.1111/1755-0998.70091)
- Perry WB, Seymour M, Orsini L, Jâms IB, Milner N, Edwards F, et al. An integrated spatio-temporal view of riverine biodiversity using environmental DNA metabarcoding. *Nat Commun.* 2024;15(1):4372. [doi:10.1038/s41467-024-48640-3](https://doi.org/10.1038/s41467-024-48640-3)
- Hervé A, Domaizon I, Baudoin JM, Dejean T, Gibert P, Jean P, et al. Spatio-temporal variability of eDNA signal and its implication for fish monitoring in lakes. *PLOS ONE.* 2022;17(8):e0272660. [doi:10.1371/journal.pone.0272660](https://doi.org/10.1371/journal.pone.0272660)
