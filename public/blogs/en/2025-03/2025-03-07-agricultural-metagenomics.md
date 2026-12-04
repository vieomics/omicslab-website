---
slug: agricultural-metagenomics
title: "Metagenomics in agriculture and soil health"
description: "Plant-associated microbiomes influence nutrition, disease pressure and soil structure. This post describes what metagenomics adds to agricultural monitoring, with examples from the rhizosphere and disease-suppressive soils, and where the inference is still indirect."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/agricultural-metagenomics-cover.jpg
---

:::info
Agriculture manages communities, not just plants and chemicals. The root zone carries a microbial community that responds to crop genotype, rotation, tillage, fertiliser and pesticides, and those responses feed back into nutrition and disease pressure. Metagenomics offers a way to observe these communities without cultivation, and several agricultural applications have moved from research results to practical interest — most prominently around disease-suppressive soils and biological soil-health indicators. This post describes what the sequencing supports and where the chain from observation to agronomic decision remains indirect.
:::

## The rhizosphere as a managed community

Plant roots actively assemble their microbiome: root exudates select for taxa that can metabolise them, and the resulting community differs consistently from bulk soil. Reviews of the plant microbiota describe this layering — bulk soil, rhizosphere, root surface, endosphere — each with a different community and a different relationship to the plant. In agricultural systems the same processes are under management: crop species and variety, rotation and cover crops, and soil amendments all shift the rhizosphere community, sometimes in ways that persist across seasons.

For monitoring, the practical consequence is that a soil metagenome has to be reported with the plant context. A sample collected from bare soil between rows is a different community from one at the root surface of a cover crop, and comparisons that mix them measure sampling position rather than management.

## Disease suppression

The clearest demonstration of functional microbiology in agricultural soil is disease suppression. Comparing soils from fields that differed in take-all decline of wheat, Mendes and colleagues identified a rhizosphere-associated Pseudomonas lineage whose abundance distinguished suppressive from conducive soils, and linked it to a non-ribosomal peptide synthetase gene cluster with antagonistic activity. The finding is often summarised as "the microbiome protects the crop", but the underlying result is more specific: a defined taxon, carrying defined genes, present at higher relative abundance in the soil where disease receded.

| Observation | What metagenomics contributes | Limit |
|---|---|---|
| Disease-suppressive soils | Taxa and gene clusters enriched in suppressive soils | Suppression is a phenotype; genes alone do not demonstrate it |
| Rotation and cover-crop effects | Community shifts that follow management | Distinguishing management from season and weather needs repeated sampling |
| Fertiliser and pH response | Gradients along edaphic factors | Confounded with crop stage and tillage |
| Biological indicators of soil health | Metrics complementary to chemical and physical tests | Thresholds for "healthy" values remain largely empirical |

*Table 1 — Metagenomics adds resolution to each observation, and each row still needs agronomic context to be interpreted.*

## Indicators of soil health

Chemical and physical soil tests — pH, organic carbon, aggregate stability, available nutrients — remain the backbone of soil assessment. Metagenomic indicators add a layer that is complementary rather than a replacement: they describe the organisms and genes present, which respond to management on shorter timescales than bulk carbon does. Work on keystone taxa has shown that a small set of highly connected taxa can occupy a disproportionate share of correlations in soil networks, and that changes in such taxa follow disturbances; whether they predict function beyond correlational summaries is still being evaluated.

Because of that gap, metagenomic soil-health reporting is treated as an observation layer: it documents what is present, how it differs between fields or treatments, and where those differences track other measurements. Where studies have compared metagenomic indicators with measured processes — for example respiration or nitrogen mineralisation — agreement is partial and context-dependent, and calibration to the local system has been necessary in each case.

## What a field-scale result can support

A metagenomic profile from a field supports comparative statements: this field versus that field, this rotation versus another, suppressive versus conducive, before and after a management change. It does not read out yield, and it does not diagnose a specific disease without targeted confirmation. Assembly from high-diversity soil also limits what can be concluded about strains: most soil genomes remain bins with intermediate completion, and species-level resolution in amplicon data depends on the marker and database, as in environmental surveys generally.

## In Vietnam: added microbes in the field and the pond

Microbes are already a management input in Vietnamese agriculture: inoculant biofertilisers in rice, probiotic mixtures in shrimp feed or pond water, and biofloc systems that manage the carbon-to-nitrogen ratio so that microbial biomass grows in suspension and is eaten by the animals. Metagenomics enters after the input, as an observation layer. It can show whether the added organisms were detectable and whether the resident community changed; it does not show that the input caused the agronomic result.

**Rice.** A farmer participatory study in the Mekong Delta tested the BioGro biofertiliser, formulated with four plant growth-promoting microorganisms, on 20 farms over four growing seasons (Rose et al., 2014). Half of each farm received chemical fertiliser at conventional rates, the other half 50–80% of the usual rates plus the biofertiliser. The study reports that 23–52% of nitrogen fertiliser was replaced without loss of yield, and that performance varied strongly with season and with the amount and timing of N, P and K. The spread is the point: 23 to 52% is a range measured across farms and seasons, not one value that transfers to the next field. Soil and root communities were not profiled, so the trial cannot say which strain established or whether the resident community shifted — the question a 16S or shotgun profile from the same plots would address.

**Shrimp.** In ponds, the added microbes go into the feed or the water, and the outcome of interest is usually growth, survival and feed conversion. A trial at Can Tho University fed whiteleg shrimp a *Bacillus* mixture at 0, 0.05, 0.1 and 0.2% and reported better growth, protein efficiency and feed conversion at 0.1%, with the authors asking for confirmation at commercial scale (Hien et al., 2022). The same study profiled the gut community. A community that differs between the 0.1% and control groups co-occurs with a better feed conversion ratio, but the added strain, the feed, the water chemistry and the stocking density vary together, so the measurement supports an association, not a causal claim about the community shift.

**The pond environment.** A 16S survey of shrimp guts and pond water from two farms in Quảng Ninh and one in Perak, Malaysia, found that water and gut held distinct communities, that gut diversity was generally lower, and that *Vibrio* was the only genus present in every gut sample (Md Zoqratt et al., 2018). Pond communities separated by site more strongly than gut communities separated by country. The practical reading is that water is not a proxy for the gut, and that one pond sample describes one pond in one season; attributing a change to a product needs untreated ponds or a crossover design, together with water chemistry and feed records. The survey used 16S, which resolves composition but not gene content, and its Vietnamese samples came from the north while the rice trials were in the Mekong Delta. Neither study is a national baseline.

![Phylum-level composition of each sample: pond water from the Vietnamese farm (A0A2–A0B3, VNFarmF) and the Malaysian farm (Pond1–Pond13), and shrimp guts from both countries (F/S and KYP labels). Proteobacteria dominate the gut samples, the pond samples carry larger shares of Bacteroidetes and Actinobacteria — and, in the Malaysian ponds, Cyanobacteria — and the two farms' pond samples differ from each other](./imgs/shrimp-gut-pond-phyla-mdzoqratt2018.jpg)

*Figure 1 — Phylum-level composition per sample, grouped by farm and by shrimp gut. The gut bars are dominated by Proteobacteria; the pond bars carry more Bacteroidetes and Actinobacteria, and the Malaysian ponds a larger share of Cyanobacteria, so the two pond groups are not the same mixture. Asterisks mark samples the farm manager reported as suspected diseased, and the hash marks a mussel-infested pond. From Md Zoqratt MZH, Eng WWH, Thai BT, Austin CM and Gan HM, "Microbiome analysis of Pacific white shrimp gut and rearing water from Malaysia and Vietnam: implications for aquaculture research and management", *PeerJ* 6 (2018), Figure 1, CC BY 4.0, [doi:10.7717/peerj.5826](https://doi.org/10.7717/peerj.5826); unchanged.*

![Principal coordinates analysis of weighted (A) and unweighted (B) UniFrac distances for pond water and shrimp gut samples from Malaysia and Vietnam, with clusters outlined by country and sample type](./imgs/shrimp-gut-pond-pcoa-mdzoqratt2018.jpg)

*Figure 2 — Ordination of the same samples. Pond water from Malaysia and Vietnam forms separate clusters in both panels, while the shrimp gut samples form looser clusters that overlap between the two countries; one Malaysian pond (Pond11, mussel-infested) sits apart from the other Malaysian ponds. From Md Zoqratt MZH, Eng WWH, Thai BT, Austin CM and Gan HM, *PeerJ* 6 (2018), Figure 3, CC BY 4.0, [doi:10.7717/peerj.5826](https://doi.org/10.7717/peerj.5826); unchanged.*

## On the platform

For shotgun soil and rhizosphere data, QC, assembly, binning and MAG quality assessment run through [nf-core/mag](https://nf-co.re/mag). On Omicslab the pipeline is an analysis job: assembly statistics, bin quality and gene annotations are stored alongside per-sample metadata, so results can be compared across fields and seasons in the workspace.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Mendes R, Kruijt M, de Bruijn I, Dekkers E, van der Voort M, Schneider JHM, et al. Deciphering the rhizosphere microbiome for disease-suppressive bacteria. *Science.* 2011;332(6033):1097–1100. [doi:10.1126/science.1203980](https://doi.org/10.1126/science.1203980)
- Berendsen RL, Pieterse CMJ, Bakker PAHM. The rhizosphere microbiome and plant health. *Trends Plant Sci.* 2012;17(8):478–486. [doi:10.1016/j.tplants.2012.04.001](https://doi.org/10.1016/j.tplants.2012.04.001)
- Busby PE, Soman C, Wagner MR, Friesen ML, Kremer J, Bennett A, et al. Research priorities for harnessing plant microbiomes in sustainable agriculture. *PLoS Biol.* 2017;15(3):e2001793. [doi:10.1371/journal.pbio.2001793](https://doi.org/10.1371/journal.pbio.2001793)
- Banerjee S, Schlaeppi K, van der Heijden MGA. Keystone taxa as drivers of microbiome structure and functioning. *Nat Rev Microbiol.* 2018;16(9):567–576. [doi:10.1038/s41579-018-0024-1](https://doi.org/10.1038/s41579-018-0024-1)
- Rose MT, Phuong TL, Nhan DK, Cong PT, Hien NT, Kennedy IR. Up to 52% N fertilizer replaced by biofertilizer in lowland rice via farmer participatory research. *Agron Sustain Dev.* 2014;34(4):857–868. [doi:10.1007/s13593-014-0210-0](https://doi.org/10.1007/s13593-014-0210-0)
- Md Zoqratt MZH, Eng WWH, Thai BT, Austin CM, Gan HM. Microbiome analysis of Pacific white shrimp gut and rearing water from Malaysia and Vietnam: implications for aquaculture research and management. *PeerJ.* 2018;6:e5826. [doi:10.7717/peerj.5826](https://doi.org/10.7717/peerj.5826)
- Hien TTT, Tao CT, Hoa TTT, Huynh TG, Tu TLC, Hai TN, Nguyen DH, Kim SH, Song JW, Nhan HT, Duc PM. Effects of dietary supplementation with Pro-A on growth performance, feed utilization, immune responses, and intestinal microbiota of whiteleg shrimp (*Litopenaeus vannamei*). *Aquac Rep.* 2022;24:101125. [doi:10.1016/j.aqrep.2022.101125](https://doi.org/10.1016/j.aqrep.2022.101125)
