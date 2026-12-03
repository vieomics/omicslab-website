---
slug: sample-transport-storage
title: "Transporting and storing samples for genomics"
description: "How a sample travels and waits changes what sequencing sees. This post summarises storage studies for faecal and tissue samples, the trade-offs of common stabilisers, and what is worth recording along the way."
tags: [sample-quality, biobanking, article]
authors: [vieomics]
image: ./imgs/sample-transport-storage-cover.jpg
---

:::info
A sample that sequenced perfectly in a pilot can drift by the time a full batch arrives, and the change is not random. Storage temperature, duration and stabiliser chemistry each shift microbial communities and nucleic-acid quality in reproducible ways. Most of the controlled evidence concerns faecal material, where the effects are easiest to measure; the same planning logic carries over to other sample types, with the details depending on the tissue.
:::

## What storage changes

The controlled comparisons agree that storage conditions matter. Cardona et al. compared immediate freezing with storage at room temperature, 4 °C and −80 °C over different periods and found the resulting metagenomic profiles clearly separated, concluding that storage conditions influence downstream analyses. The follow-up question is how much cold is enough. In the study by Choo et al., refrigeration at 4 °C for 72 hours preserved faecal diversity and composition comparably to rapid −80 °C freezing, while ambient storage and several preservative buffers shifted composition more. For stool then, a cold chain for a day or two is defensible, and it is longer ambient exposure — not the absence of a −80 °C freezer that afternoon — that moves profiles.

## Stabiliser chemistry

Stabilisers trade shelf life for chemistry. In the collection-method comparison by Dominianni et al., no-additive, 95% ethanol, RNAlater and occult-blood-card collections all reproduced community profiles relatively well, though ethanol performed less stably for relative-abundance-sensitive metrics after 96 hours at room temperature. Stabiliser tubes remain the practical option for home collection and field sampling, but their buffer carries into extraction, and their performance differs between assays. The cross-laboratory recommendations compiled by Costea et al. make the more general point: a consistent processing method, applied to every sample in a study, matters more than which method was chosen.

| Option | Typical use | Cautions |
|---|---|---|
| −80 °C freezer | Reference storage for most sample types | Freeze–thaw cycles; logistics and space |
| 4 °C short-term | Stool up to ~72 h; biopsy cold chain | Defensible for short windows only; record duration |
| Ethanol / commercial stabilisers | Home and field collection, ambient transport | Buffer carry-over; performance is assay-dependent |
| Coolant packs / dry ice | Transport legs between sites | Temperature logging; avoid thaw–refreeze |

*Table 1 — Common transport and storage options, their typical use, and the cautions reported in the cited studies.*

## Transport and freeze–thaw

Between sites, the risks shift from chemistry to logistics. Coolant packs and dry ice keep samples in range, but a shipment that arrives thawed and is refrozen has introduced cycles that most protocols do not quantify; the effect of those cycles is sample-type dependent and, for microbial communities, generally smaller than the storage-method differences above, though this should be verified rather than assumed. Temperature logging in the shipping container is the low-cost insurance that makes the transport leg auditable later.

## What to record

The useful record is short: timestamps for collection, stabilisation, freezing and shipping; the tube chemistry used; freezer temperature or shipping temperature where logged; and the number of thaw events. Written into the sample sheet, this turns "samples arrived degraded" from a mystery into a traceable condition — and lets analyses separate true biological variation from storage history.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Cardona S, Eck A, Cassellas M, Gallart M, Alastrue C, Dore J, Azpiroz F, Roca J, Guarner F, Manichanh C. Storage conditions of intestinal microbiota matter in metagenomic analysis. *BMC Microbiol.* 2012;12:158. [doi:10.1186/1471-2180-12-158](https://doi.org/10.1186/1471-2180-12-158)
- Dominianni C, Wu J, Hayes RB, Ahn J. Comparison of methods for fecal microbiome biospecimen collection. *BMC Microbiol.* 2014;14:103. [doi:10.1186/1471-2180-14-103](https://doi.org/10.1186/1471-2180-14-103)
- Choo JM, Leong LEX, Rogers GB. Sample storage conditions significantly influence faecal microbiome profiles. *Sci Rep.* 2015;5:16350. [doi:10.1038/srep16350](https://doi.org/10.1038/srep16350)
- Costea PI, Zeller G, Sunagawa S, Pelletier E, Alberti A, Levenez F, et al. Towards standards for human fecal sample processing in metagenomic studies. *Nat Biotechnol.* 2017;35(11):1069–1076. [doi:10.1038/nbt.3960](https://doi.org/10.1038/nbt.3960)
