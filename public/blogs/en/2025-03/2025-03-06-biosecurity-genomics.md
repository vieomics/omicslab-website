---
slug: biosecurity-genomics
title: "Biosecurity and genomic surveillance"
description: "Pathogen sequencing has become part of outbreak investigation, from the anthrax letters to Ebola and SARS-CoV-2. This post describes what genomic surveillance has contributed to biosecurity and where its inferences stop being certain."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/biosecurity-genomics-cover.jpg
---

:::info
Biosecurity covers a set of practices — prevention of theft, misuse and release, surveillance, and response — and genome sequencing now runs through the middle of that set. Sequenced pathogens and sequenced samples have been used to attribute outbreaks to sources, to distinguish introductions from transmission chains, and to monitor variants as they emerge. None of this turns sequencing into proof, and attribution in particular is probabilistic: it depends on sampling density, on the completeness of reference genomes and on how much is known about what has not been sampled. This post describes the published uses and the assumptions behind them.
:::

## What sequencing contributes to an outbreak investigation

A genome is a record of ancestry as well as a diagnostic. In an outbreak, mutations that accumulate as lineages diversify can be read as a tree, and the shape of that tree answers questions that contact tracing alone struggles with: how many times the pathogen entered the area, which introductions seeded transmission, whether a cluster descends from a known case, and whether apparent changes in case numbers reflect changes in the population sampled. The same data support diagnostic design — primers and assays target genome regions — and can flag resistance determinants or lineage changes worth clinical attention.

This use rests on public health practice that predates SARS-CoV-2. Whole-genome sequencing entered routine public-health bacteriology — for salmonella, tuberculosis, and listeria surveillance — in the 2010s, and its investigative uses developed alongside.

## Attribution in practice

The most-cited biosecurity use of genomics remains the investigation of the 2001 anthrax letters. Whole-genome comparison of the Bacillus anthracis isolates identified a molecular signature in the attack material and supported its relationship to a laboratory strain; the analysis narrowed the investigation rather than closing it, and the outcome was later examined critically in the scientific and legal literature as a demonstration of both the value and the limits of microbial forensics.

Later outbreaks refined the methods. During the West African Ebola epidemic, genome sequencing was deployed in the field on portable instruments within weeks of cases, feeding near-real-time phylogenies into the response. Zika sequencing in Brazil identified how the 2015 epidemic spread through the Americas and how long it circulated cryptically before detection. With SARS-CoV-2, dense global sequencing allowed introductions, escape from travel restrictions, and the growth rate of the Alpha lineage to be estimated within weeks of its detection.

| Question | What genomics contributes | What it cannot do alone |
|---|---|---|
| Where did the pathogen come from | Shared ancestry and molecular signatures narrow candidate sources | Not prove a single origin; sampling gaps distort the tree |
| Introduction or onward transmission | Distinguish introductions from clusters descended from them | Dependent on how densely the population was sampled |
| Is a strain changing | Detect mutations and recombinants as they appear | Not infer phenotype without supporting experiments |
| Whose sample is this | Link isolates to lineages and investigations | Attribution carries stated uncertainty, not certainty |

*Table 1 — Genomic evidence enters investigations as one line of support among others, each with stated uncertainty.*

## Vietnam, 2021: sequencing a nationwide outbreak

Vietnam kept SARS-CoV-2 transmission close to zero through 2020 and then faced a nationwide outbreak in 2021. A study by the Oxford University Clinical Research Unit with the National Hospital for Tropical Diseases in Hanoi and the Hospital for Tropical Diseases in Ho Chi Minh City sequenced 1,303 complete genomes from 1,365 swabs collected that year: about 94% were Delta, almost all of them lineage AY.57, and about 6% Alpha.

![Maximum-likelihood tree of Alpha variant genomes from Vietnam in 2021: Vietnamese sequences in red fall into four clusters among contemporaneous regional sequences, with NC_045512 as outgroup](./imgs/biosecurity-genomics-vn-fig1-alpha-tree.jpg)

*Figure 1 — Alpha arrived more than once: Alpha genomes from Vietnam (red) fall into four clusters against contemporaneous regional sequences, which the authors read as repeated importation and exportation between January and May 2021. From Tam NT, Anh NT, Tung TS, et al., "Spatiotemporal evolution of SARS-CoV-2 Alpha and Delta variants during large nationwide outbreak of COVID-19, Vietnam, 2021", *Emerging Infectious Diseases* 29(5), 2023, Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC10124647](https://pmc.ncbi.nlm.nih.gov/articles/PMC10124647/figure/F1/); unchanged.*

The Alpha genomes fell into four clusters that matched the sporadic community clusters recorded in the north, centre and south in early 2021 — the pattern expected from repeated importation and exportation rather than one persistent chain. For Delta, 748 non-identical AY.57 genomes placed the introduction in the northeast in early 2021, probably as a single event, with a most recent common ancestor dated to 14 March 2021 (95% CI 22 February–8 April). The northeast and the Red River delta then seeded other provinces; from July, the southeast became the main source.

![Time-scaled phylogeographic tree of the AY.57 Delta lineage in Vietnam with branches coloured by region, beside a map of Vietnam on a time axis from March to November 2021](./imgs/biosecurity-genomics-vn-fig2-ay57-phylogeography.jpg)

*Figure 2 — Where the Delta wave went: a time-scaled tree of 748 non-identical AY.57 genomes coloured by region, beside a map of Vietnam shaded in the same regional colours, from the northeastern introduction in early 2021 to the southeastern source in the second half of the year. From Tam NT, Anh NT, Tung TS, et al., "Spatiotemporal evolution of SARS-CoV-2 Alpha and Delta variants during large nationwide outbreak of COVID-19, Vietnam, 2021", *Emerging Infectious Diseases* 29(5), 2023, Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC10124647](https://pmc.ncbi.nlm.nih.gov/articles/PMC10124647/figure/F2/); unchanged.*

What the trees narrow is the route, not a single origin. The authors read the limited dispersal between provinces as consistent with the travel restrictions of the period, and state two limits: sampling ran through two referral hospitals, and AY.57 sequences from neighbouring countries were too few to anchor the regional picture. The paper reports neither the interval from sampling to sequence nor a policy decision attributed to the sequences. Its claims stay at "probably" and "consistent with", which is the right level for a reconstruction built from the sequences that happened to be collected.

## The inference is probabilistic

Every phylogenetic claim in an outbreak carries the same dependencies. The tree is built from the sequences that were sampled, and unsampled diversity draws false connections between branches: studies during SARS-CoV-2 showed that regions sequencing less frequently appear as sources of lineages that actually pass through them from elsewhere. Homoplasy — the same mutation arising independently — creates artefacts that must be filtered. And background surveillance must be running before the event: attribution by comparison requires reference material from the candidate source, which is exactly what is often missing in the earliest days.

For these reasons, published genomic epidemiology reports include uncertainty in their attribution statements — "consistent with", "most closely related to" — rather than single-source claims. That wording is not hedging for its own sake; it reflects how the inference is built.

## The dual-use context

Genome sequencing is a public technology, and the same data that support surveillance can inform misuse; that tension is a standing subject in biosecurity policy. The response in practice has been at the policy level — screening frameworks for sequence orders, institutional review of gain-of-function work, responsible data-sharing norms — rather than in the analytics of an individual outbreak. Sequencing as an investigative and surveillance tool is documented in the public health literature; the technical detail published there does not exceed what the corresponding outbreak papers describe, and this post has deliberately been kept at that level.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Read TD, Salzberg SL, Pop M, Shumway M, Umayam L, Ioannidis G, et al. Comparative genome sequencing for discovery of novel polymorphisms in Bacillus anthracis. *Science.* 2002;296(5575):2028–2033. [doi:10.1126/science.1071837](https://doi.org/10.1126/science.1071837)
- Quick J, Loman NJ, Duraffour S, Simpson JT, Severi E, Cowley L, et al. Real-time, portable genome sequencing for Ebola surveillance. *Nature.* 2016;530(7589):228–232. [doi:10.1038/nature16996](https://doi.org/10.1038/nature16996)
- Faria NR, Quick J, Claro IM, Thézé J, de Oliveira JG, Lourenço J, et al. Establishment and cryptic transmission of Zika virus in Brazil and the Americas. *Nature.* 2017;546(7658):406–410. [doi:10.1038/nature22401](https://doi.org/10.1038/nature22401)
- Davies NG, Abbott S, Barnard RC, Jarvis CI, Kucharski AJ, Munday JD, et al. Estimated transmissibility and impact of SARS-CoV-2 lineage B.1.1.7 in England. *Science.* 2021;372(6538):eabg3055. [doi:10.1126/science.abg3055](https://doi.org/10.1126/science.abg3055)
- Grubaugh ND, Saraf S, Gangavarapu K, Watts A, Tan AL, Oidtman RJ, et al. Travel surveillance and genomics uncover a hidden Zika outbreak during the waning epidemic. *Cell.* 2019;178(5):1057–1071. [doi:10.1016/j.cell.2019.07.018](https://doi.org/10.1016/j.cell.2019.07.018)
- Tam NT, Anh NT, Tung TS, Thach PN, Dung NT, Trang VD, et al. Spatiotemporal evolution of SARS-CoV-2 Alpha and Delta variants during large nationwide outbreak of COVID-19, Vietnam, 2021. *Emerging Infectious Diseases.* 2023;29(5):1002–1006. [doi:10.3201/eid2905.221787](https://doi.org/10.3201/eid2905.221787)
