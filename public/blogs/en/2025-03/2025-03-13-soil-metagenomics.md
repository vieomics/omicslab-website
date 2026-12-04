---
slug: soil-metagenomics
title: "Metagenomics of soil: sampling, depth and interpretation"
description: "Soil is one of the most heterogeneous environments in sequencing. This post covers how sampling design, depth and relic DNA shape a soil metagenome, and what the resulting profiles can and cannot support."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/soil-metagenomics-cover.jpg
---

:::info
Soil holds a large share of terrestrial microbial diversity, and metagenomics is one of the few methods that reaches it without cultivation. The same properties that make soil interesting also make it difficult: structure at the centimetre scale, strong gradients with depth, and a large pool of DNA from organisms that are no longer active. This post describes where that variability enters an analysis and what a soil metagenome can reasonably be used to claim.
:::

## Why soil resists a simple design

A soil sample is not a well-mixed solution. Pores, aggregates and root surfaces create microhabitats whose communities differ over distances of a few millimetres, and the organisms attached to a particle are not the same as those in the water film around it. A single core therefore averages a heterogeneous system, and two cores from the same plot can differ more than two plots that are metres apart. The design has to decide which scale the question is about before any sequencing is planned.

## Sampling is the first source of variance

The dominant source of variation in most soil studies is sampling, not sequencing. Depth interval, distance from a plant stem, slope position and the time since the last rain all shift the community, and they shift it more than the treatment in many field experiments. Horizon or depth, GPS position, land use, vegetation and sampling date are recorded for every sample, and several cores are composited per plot when the question is about the plot rather than the pore. A nested layout — several subplots within each plot — makes the within-plot component of variation visible; Carini and colleagues used nine 3 × 3 m subplots per plot to quantify that component (Carini et al., 2020).

Replication is the other half of this. Prosser's argument that replication is a precondition for inference rather than an optional extra applies with particular force to soil, where within-plot variation is large. A design with three replicates per group can detect only very large effects, and a design without a paired baseline cannot separate treatment from position.

![Diagram of a nested soil sampling design: two plots on opposing slopes, each a 9 m by 9 m plot divided into nine 3 m by 3 m subplots](./imgs/soil-plot-design-carini2020.jpg)

*Figure 1 — A nested sampling design for a soil plot. The study compared a north-facing slope (NFS) and a south-facing slope (SFS), and within each plot sampled nine 3 × 3 m subplots that together covered a 9 × 9 m plot (inset), so that variation between subplots could be separated from variation between plots. Panels b and c of the source figure, which report soil water content and temperature at the two plots, are not shown. From Carini P, Delgado-Baquerizo M, Hinckley ES, Holland-Moritz H, Brewer TE, Rue G, Vanderburgh C, McKnight D and Fierer N, "Effects of Spatial Variability and Relic DNA Removal on the Detection of Temporal Dynamics in Soil Microbial Communities", *mBio* 11(1) (2020), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1128/mBio.02776-19](https://doi.org/10.1128/mBio.02776-19); cropped to panel a, otherwise unchanged.*

## Depth changes the community and the DNA

Depth is not a nuisance variable in soil; it is one of the strongest gradients in the profile. Organic carbon declines sharply below the topsoil, oxygen falls and anoxic microsites become more common, and the community shifts toward taxa adapted to low substrate supply. Reviews of soil profiles describe substantial changes in bacterial and archaeal communities between the surface and deeper horizons of the same profile, so a sample labelled "soil" without a depth is hard to compare with anything. In agricultural soils in Iowa, the median number of observed ASVs fell from roughly 8,000 in the 0–15 cm layer to roughly 300 at 150–180 cm, and the Shannon and Simpson indices followed the same direction (Hao et al., 2021).

![Box plots of observed ASVs, Shannon index, Simpson index and Faith's phylogenetic diversity at six depth intervals from 0–15 cm to 150–180 cm, all declining with depth](./imgs/soil-depth-diversity-hao2021.jpg)

*Figure 2 — Alpha diversity against depth in agricultural soils from Iowa: observed ASVs (A), Shannon index (B), Simpson index (C) and Faith's phylogenetic diversity (D), by depth interval. The median number of observed ASVs falls from roughly 8,000 in the 0–15 cm layer to roughly 300 at 150–180 cm, and the spread within a depth interval is widest at 90–120 cm. Letters mark depth intervals that differ significantly. From Hao J, Chai YN, Lopes LD, Ordóñez RA, Wright EE, Archontoulis S and Schachtman DP, "The Effects of Soil Depth on the Structure of Microbial Communities in Agricultural Soils in Iowa, USA", *Applied and Environmental Microbiology* 87(4) (2021), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1128/AEM.02673-20](https://doi.org/10.1128/AEM.02673-20); unchanged.*

Depth also changes the DNA itself. Deeper horizons contain less biomass and a larger proportion of extracellular, relic DNA adsorbed to mineral surfaces. Carini and colleagues estimated that a substantial fraction of the DNA in soil is relic, and that it inflates richness estimates when it is co-extracted. This is one reason why a deep sample can look diverse while supporting little activity.

| Factor | What changes with depth | Consequence for design |
|---|---|---|
| Organic carbon | Declines sharply below the A horizon | Deeper samples answer a different question |
| Oxygen | Falls; anoxic microsites increase | Aerobic taxa are under-represented in DNA |
| Biomass and DNA yield | Lower, with more relic DNA | Higher sample mass and inhibition controls needed |
| Community composition | Shift toward oligotrophic taxa | Depth must be reported and matched between groups |

*Table 1 — Depth affects the community, the DNA and the interpretation at the same time.*

## Extraction, inhibition and relic DNA

Soil is chemically aggressive toward molecular methods. Humic substances co-purify with DNA and inhibit the polymerase, and inhibition varies between samples in a way that produces uneven depth of coverage rather than clean failure. Inhibition tests are run on a subset, extracts are diluted or cleaned where needed, and extraction kit and input mass are recorded, because the kit affects the community recovered more than most readers expect.

Relic DNA is a separate problem. It is not removed by better extraction, and it cannot be distinguished from active DNA in a standard metagenome. Where the question is about living communities, propidium monoazide treatment or an RNA-based approach can help, though both have their own biases. Where the question is about gene content in the environment, relic DNA is part of the signal and should be described as such.

## What a soil metagenome can support

A soil metagenome supports statements about the gene content of the community that was sampled, at the scale and depth that were sampled. It supports comparisons of functional potential between treatments, and it supports recovery of MAGs from the more abundant taxa. It does not measure activity, and it does not establish that a gene is expressed. Assembly is also harder than in gut or water: diversity is high, coverage is uneven, and many genomes remain fragmented.

Statements about global soil diversity, such as the dominant taxa described by Delgado-Baquerizo and colleagues or the functional structure reported by Bahram and colleagues, come from coordinated sampling across many sites. A single field study is a contribution to that picture, not a test of it.

## On the platform

Assembly, binning and annotation for soil metagenomes run through [nf-core/mag](https://nf-co.re/mag), which includes quality control, assembly, binning and MAG quality assessment. On Omicslab the pipeline runs as an analysis job, with per-sample metadata and the assembly statistics kept alongside the results.

:::info
**Have your own data?** Omicslab runs microbiome analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Fierer N. Embracing the unknown: disentangling the complexities of the soil microbiome. *Nat Rev Microbiol.* 2017;15(10):579–590. [doi:10.1038/nrmicro.2017.87](https://doi.org/10.1038/nrmicro.2017.87)
- Carini P, Marsden PJ, Leff JW, Morgan EE, Strickland MS, Fierer N. Relic DNA is abundant in soil and obscures estimates of soil microbial diversity. *Nat Microbiol.* 2016;2:16242. [doi:10.1038/nmicrobiol.2016.242](https://doi.org/10.1038/nmicrobiol.2016.242)
- Delgado-Baquerizo M, Oliverio AM, Brewer TE, Benavent-González A, Eldridge DJ, Bardgett RD, Maestre FT, Singh BK, Fierer N. A global atlas of the dominant bacteria found in soil. *Science.* 2018;359(6373):320–325. [doi:10.1126/science.aap9516](https://doi.org/10.1126/science.aap9516)
- Bahram M, Hildebrand F, Forslund SK, Anderson JL, Soudzilovskaia NA, Bodegom PM, Bengtsson-Palme J, Anslan S, Coelho LP, Harend H, Huerta-Cepas J, Medema MH, Maltz MR, Mundra S, Olsson PA, Pent M, Põlme S, Sunagawa S, Ryberg M, Tedersoo L, Bork P. Structure and function of the global topsoil microbiome. *Nature.* 2018;560:233–237. [doi:10.1038/s41586-018-0386-6](https://doi.org/10.1038/s41586-018-0386-6)
- Prosser JI. Replicate or lie. *Environ Microbiol.* 2010;12(7):1806–1810. [doi:10.1111/j.1462-2920.2010.02201.x](https://doi.org/10.1111/j.1462-2920.2010.02201.x)
- Carini P, Delgado-Baquerizo M, Hinckley ES, Holland-Moritz H, Brewer TE, Rue G, Vanderburgh C, McKnight D, Fierer N. Effects of spatial variability and relic DNA removal on the detection of temporal dynamics in soil microbial communities. *mBio.* 2020;11(1):e02776-19. [doi:10.1128/mBio.02776-19](https://doi.org/10.1128/mBio.02776-19)
- Hao J, Chai YN, Lopes LD, Ordóñez RA, Wright EE, Archontoulis S, Schachtman DP. The effects of soil depth on the structure of microbial communities in agricultural soils in Iowa, USA. *Appl Environ Microbiol.* 2021;87(4):e02673-20. [doi:10.1128/AEM.02673-20](https://doi.org/10.1128/AEM.02673-20)
