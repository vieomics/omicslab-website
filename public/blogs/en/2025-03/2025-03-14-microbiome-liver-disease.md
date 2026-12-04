---
slug: microbiome-liver-disease
title: "The microbiome and liver disease: what 16S data can support"
description: "Studies of the gut microbiome in liver disease often describe differences between groups. This post covers what those differences can support, which confounders travel with liver disease, and why 16S data alone cannot establish a causal role."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/microbiome-liver-disease-cover.jpg
---

:::info
The gut and the liver are connected by the portal circulation, and this anatomical link gives the gut microbiome a plausible route to influence liver disease. Case–control studies frequently report that the composition of the gut community differs between patients and controls. This post describes what such a difference can support, which confounders tend to travel with liver disease, and the limits of marker-gene data when the question is about mechanism.
:::

## The gut–liver route

Blood from the intestine reaches the liver through the portal vein, carrying microbial products such as lipopolysaccharide, short-chain fatty acids and bile acid metabolites. Reviews of the gut–liver axis describe several routes by which the community could influence hepatic inflammation and metabolism, including bile acid transformation, intestinal barrier function and immune signalling. A review of the cellular mediators of the axis describes the same routes, together with the barrier steps that normally keep microbial products on the intestinal side (Bruneau et al., 2021). These routes are biologically plausible and supported by animal work. Plausibility is not the same as demonstrated effect in patients, and the two are often conflated in introductions.

![Schematic of the gut–liver axis in physiological and pathological states: in the physiological state the intestinal barrier limits the passage of bacteria and their products and the liver secretes bile salts, while in the pathological state lipopolysaccharide, bacterial cells and PAMPs cross the barrier and reach the liver through the portal vein](./imgs/gut-liver-axis-bruneau2021.jpg)

*Figure 1 — The two directions of the gut–liver axis. On the left, a physiological state: the intestinal barrier limits the passage of bacteria and their products, and the liver secretes bile salts and antimicrobial molecules towards the gut. On the right, a pathological state: lipopolysaccharide, bacterial cells and PAMPs cross a damaged barrier, travel through the portal vein, and the liver responds with immune cell infiltration and the release of PAMPs and DAMPs. From Bruneau A, Hundertmark J, Guillot A and Tacke F, "Molecular and Cellular Mediators of the Gut-Liver Axis in the Progression of Liver Diseases", *Frontiers in Medicine* 8 (2021), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3389/fmed.2021.725390](https://doi.org/10.3389/fmed.2021.725390); resized to 1400 px wide, otherwise unchanged.*

## What case–control studies report

The best-known human evidence comes from cross-sectional comparisons. Qin and colleagues compared the gut microbiome of patients with liver cirrhosis and healthy controls and reported differences in composition, with an enrichment of taxa including streptococci and veillonellae and a depletion of others. Loomba and colleagues reported a microbial signature associated with advanced fibrosis in non-alcoholic fatty liver disease. A later case–control comparison in cirrhosis reported lower alpha diversity in patients than in controls, with wide spread within the patient group (Wu et al., 2023). These studies are informative about association, and they were designed to be.

The size of the reported differences matters as much as their presence. In most of these studies the groups overlap substantially, and a classifier built on the whole community performs better than any single taxon. A taxon that is enriched at group level is not a marker that can be applied to an individual patient without validation in an independent cohort.

![Box plots of ACE and Chao1 alpha diversity in healthy controls and patients with liver cirrhosis, showing lower median diversity in cirrhosis and a wider spread within that group](./imgs/cirrhosis-alpha-diversity-wu2023.jpg)

*Figure 2 — Alpha diversity of the faecal community in healthy controls (HC) and patients with liver cirrhosis (LC): ACE (A) and Chao1 (B). The cirrhosis group is lower on average, but the distributions overlap and the spread within that group is wide, which is what a group-level difference looks like before it becomes a marker for an individual. Panels C–I of the source figure are not shown; several of them split the cirrhosis group by stage. From Wu Z, Zhou H, Liu D and Deng F, "Alterations in the gut microbiota and the efficacy of adjuvant probiotic therapy in liver cirrhosis", *Frontiers in Cellular and Infection Microbiology* 13 (2023), Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3389/fcimb.2023.1218552](https://doi.org/10.3389/fcimb.2023.1218552); cropped to panels A and B, otherwise unchanged.*

## Confounders that travel with liver disease

Liver disease arrives with a set of correlated changes that also affect the gut community: alcohol intake, diet, antibiotic and proton-pump inhibitor use, hospitalisation, obesity and diabetes, and altered transit time. Many of these are consequences of the disease or of its treatment, so adjusting for them removes part of the effect of interest as well as part of the confounding. This is one reason why cross-sectional comparisons across centres are difficult to pool.

Sampling also differs between studies: stool versus biopsy, the segment sampled, storage and extraction. Tripathi and colleagues reviewed these methodological issues for the gut–liver axis and noted how much of the reported variation can be attributed to them. A difference that survives a change of extraction kit is more convincing than one that does not, and few studies report that check.

| Design | Question it can address | What it cannot establish |
|---|---|---|
| Cross-sectional case–control | Whether composition differs between groups | Temporal order or direction of effect |
| Longitudinal cohort | Whether composition precedes an outcome | Mechanism without functional data |
| Shotgun metagenomics with metabolites | Gene and metabolite potential, and their correlation | Causality without an intervention |
| Germ-free or antibiotic models | Whether a community can drive a phenotype | That the same mechanism operates in patients |

*Table 1 — Study designs in the gut–liver field and the claims each can carry.*

## What 16S cannot establish

A 16S profile gives relative abundance of taxa, and relative abundance is compositional: an increase in one group necessarily changes the proportions of others. It does not give absolute load, and it does not distinguish living from dead cells or active from dormant ones. It cannot show that a taxon is producing a metabolite, and it cannot show that the metabolite reaches the liver at a concentration that matters. Statements that a depleted taxon "protects" the liver, or that an enriched one "drives" inflammation, go beyond what the data support unless an intervention or a mechanistic experiment is added.

## A design that supports a claim

For a study that aims to say something stronger than "composition differs", what is needed is a pre-specified hypothesis, a sample size justified for the expected effect, matched groups for the main confounders, and a longitudinal component where the question is about order. Adding shotgun metagenomics or metabolomics turns a taxonomic association into a functional one, and a validation cohort turns a signature into something that can be tested. None of these steps establishes causality on its own; they narrow the set of explanations that remain.

These results are described as associations, and the taxonomic level is kept explicit, because a family-level difference and a species-level difference support different sentences.

## On the platform

Amplicon profiles for gut samples run through [nf-core/ampliseq](https://nf-co.re/ampliseq), and projects that include shotgun data can be profiled with [nf-core/taxprofiler](https://nf-co.re/taxprofiler). On Omicslab both run as analysis jobs, with the metadata and the parameters kept with the results so that a comparison across cohorts can be reproduced.

:::info
**Have your own data?** Omicslab runs microbiome analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Tripathi A, Debelius J, Brenner DA, Karin M, Loomba R, Schnabl B, Knight R. The gut–liver axis and the intersection with the microbiome. *Nat Rev Gastroenterol Hepatol.* 2018;15(7):397–411. [doi:10.1038/s41575-018-0011-z](https://doi.org/10.1038/s41575-018-0011-z)
- Qin N, Yang F, Li A, Prifti E, Chen Y, Shao L, Guo J, Le Chatelier E, Yao J, Wu L, Zhou J, Ni S, Liu L, Pons N, Batto JM, Kennedy SP, Leonard P, Yuan C, Ding W, Chen Y, Hu X, Zheng B, Qian G, Xu W, Ehrlich SD, Zheng S, Li L. Alterations of the human gut microbiome in liver cirrhosis. *Nature.* 2014;513(7516):59–64. [doi:10.1038/nature13568](https://doi.org/10.1038/nature13568)
- Loomba R, Seguritan V, Li W, Long T, Klitgord N, Bhatt A, Dulai PS, Caussy C, Bettencourt R, Highlander SK, Jones MB, Sirlin CB, Schnabl B, Brinkac L, Schork N, Chen CH, Brenner DA, Biggs W, Yooseph S, Venter JC, Nelson KE. Gut microbiome-based metagenomic signature for non-invasive detection of advanced fibrosis in human nonalcoholic fatty liver disease. *Cell Metab.* 2017;25(5):1054–1062. [doi:10.1016/j.cmet.2017.04.001](https://doi.org/10.1016/j.cmet.2017.04.001)
- Albillos A, de Gottardi A, Rescigno M. The gut-liver axis in liver disease: pathophysiological basis for therapy. *J Hepatol.* 2020;72(3):558–577. [doi:10.1016/j.jhep.2019.10.003](https://doi.org/10.1016/j.jhep.2019.10.003)
- Bruneau A, Hundertmark J, Guillot A, Tacke F. Molecular and cellular mediators of the gut-liver axis in the progression of liver diseases. *Front Med.* 2021;8:725390. [doi:10.3389/fmed.2021.725390](https://doi.org/10.3389/fmed.2021.725390)
- Wu Z, Zhou H, Liu D, Deng F. Alterations in the gut microbiota and the efficacy of adjuvant probiotic therapy in liver cirrhosis. *Front Cell Infect Microbiol.* 2023;13:1218552. [doi:10.3389/fcimb.2023.1218552](https://doi.org/10.3389/fcimb.2023.1218552)
