---
slug: outbreak-phylogenetics
title: "Outbreak phylogenetics: from sequences to transmission hypotheses"
description: "Genomes sampled during an outbreak constrain how its cases can be related, but they do not by themselves identify who infected whom. The post describes how outbreak trees are built, what the topology supports, and where inference needs epidemiological data."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/outbreak-phylogenetics-cover.jpg
---

:::info
When pathogens are sequenced during an outbreak, the genomes can be placed in a phylogeny and the tree can be compared against the epidemiological picture. Sequences constrain the space of possible transmission histories — they cannot, on their own, settle who infected whom. This post describes how outbreak phylogenies are built and how far the inference from them can reasonably go.
:::

## What sequences contribute

Pathogen genomes mutate on a timescale that can be useful at outbreak speed. During the 2014–2016 West African Ebola epidemic, genomes sequenced within days in field laboratories tracked how the virus moved between districts and countries [1], and large genomic datasets were used to test which factors sustained transmission [2]. What a genome gives you is a sample's position in a relatedness structure among all sampled cases. It is one line of evidence that sits beside case interviews, contact tracing and exposure dates, not a replacement for any of them.

## Building the tree

The practical steps are familiar: align sequences to a reference, remove sites that are unreliable for the platform or protocol in use, and infer a tree or a network over the alignment. Real-time phylogenetic systems such as Nextstrain made it routine to regenerate trees as new sequences arrive and to attach metadata — sampling date, location, clade — to the tips [3]. Sampling bias deserves an explicit mention: only sampled cases appear in the tree, and uneven sampling across places or times can make one region look like a source simply because it was sequenced more.

![Time-scaled phylogenetic subtrees for three introductions in the Romblon rabies outbreak, each on a calendar axis with colour strips for lineage and province of each sequenced case, maps of the sampled locations beside them, and a map of Philippine provinces coloured by reconstructed ancestral location](./imgs/outbreak-time-scaled-phylogeny.png)

*Figure 1 — The object the steps above produce: time-scaled subtrees for the three introductions inferred in a rabies outbreak in Romblon Province, Philippines, one panel per introduction on a calendar axis, with a colour strip per tip giving the lineage and the province of the sequenced case, internal nodes marking the tMRCA of each cluster and the reconstructed ancestral province, the maps beside them locating the same sequences on Tablas island, and panel D showing Philippine provinces coloured by that reconstructed location. This is a dated tree with sampling date and place attached — relatedness among sampled cases, which constrains the chains consistent with the data without naming who infected whom. Figure 3 from [Yuson et al. (2024), *Nature Communications* 15:10753](https://doi.org/10.1038/s41467-024-54255-5), CC BY 4.0; figure file via [PMC11685615](https://pmc.ncbi.nlm.nih.gov/articles/PMC11685615/), used unchanged.*

## From tree to hypotheses

Topology constrains transmission but does not identify it. If two cases sit on the same small clade, direct or indirect transmission between them is consistent with the data; the same topology can usually be explained by several different transmission chains, and direction is rarely recoverable from the tree alone. Distance on the tree is not a measure of transmission probability either, because sampling times, unsampled intermediates and within-host diversity all shift branch lengths. The defensible output of outbreak phylogenetics is a set of hypotheses — this cluster is consistent with a single introduction, this lineage circulated before detection — each of which should then be compared with epidemiological records.

| Observation on the tree | Supports | Does not support |
|---|---|---|
| Cases in a small, well-supported clade | Shared ancestry among the sampled cases | A specific chain of who infected whom |
| A lineage appearing in two districts | Genetic relatedness between the two | The direction in which it moved |
| Long branch before a cluster | Unsampled circulation before detection | The place or route of introduction |

*Table 1 — What common tree observations do and do not imply about transmission.*

## Combining phylogeny with epidemiology

The most useful analyses put dates and sampling effort into the model instead of leaving them out: temporal signal, dated trees and, where the setting warrants it, structured phylodynamic models. Reviewers of genomics-informed surveillance have emphasised the same pairing — sequence data interpreted together with epidemiology, by people who know both [4]. In practice, the tree, the metadata attached to it and the hypotheses the topology permits are reported, and the final judgement about transmission is left to the investigation holding the interviews and the exposure history.

:::info
**Have your own data?** Omicslab runs pathogen genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Quick J, Loman NJ, Duraffour S, et al. Real-time, portable genome sequencing for Ebola surveillance. *Nature.* 2016;530(7589):228–232. [doi:10.1038/nature16996](https://doi.org/10.1038/nature16996)
- Dudas G, Carvalho LM, Bedford T, et al. Virus genomes reveal factors that spread and sustained the Ebola epidemic. *Nature.* 2017;544(7650):309–315. [doi:10.1038/nature22040](https://doi.org/10.1038/nature22040)
- Hadfield J, Megill C, Bell SM, et al. Nextstrain: real-time tracking of pathogen evolution. *Bioinformatics.* 2018;34(23):4121–4123. [doi:10.1093/bioinformatics/bty407](https://doi.org/10.1093/bioinformatics/bty407)
- Gardy JL, Loman NJ. Towards a genomics-informed, real-time, global pathogen surveillance system. *Nat Rev Genet.* 2018;19(1):9–20. [doi:10.1038/nrg.2017.88](https://doi.org/10.1038/nrg.2017.88)
- Yuson M, Bautista CT, Rees EM, et al. Combining genomics and epidemiology to investigate a zoonotic outbreak of rabies in Romblon Province, Philippines. *Nat Commun.* 2024;15(1):10753. [doi:10.1038/s41467-024-54255-5](https://doi.org/10.1038/s41467-024-54255-5)
