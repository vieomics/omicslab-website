---
slug: forensic-microbiome
title: "The microbiome in forensic identification"
description: "Skin, nasal and environmental microbial communities have been studied as a complement to fingerprints and DNA profiling in investigations. This post describes what has been demonstrated, what has not, and why microbiome evidence is treated with caution."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/forensic-microbiome-cover.jpg
---

:::info
The human body sheds microorganisms and microbial DNA continuously, and these traces persist on surfaces longer in some settings than standard forensic markers. That observation has motivated a research area — sometimes called the forensic microbiome — that asks whether microbial community profiles can help attribute objects, surfaces or biological traces to individuals, or estimate time-related information for human remains. The published results are promising in specific contexts and thin in others, and almost none of it has passed through the validation regime that court-admissible evidence requires. This post describes what has been shown and why claims are kept deliberately narrow here.
:::

## Why microbes are attractive as evidence

Microbial communities have three properties that suit forensic use in principle. First, they are abundant: a fingerprint-sized surface sample yields far more bacterial DNA than human DNA, which matters for traces with little material. Second, the composition is personalised to some degree: longitudinal studies of skin communities have shown that individuals carry recognisable strain combinations that remain reasonably stable over months. Third, microbes persist and transfer along with their hosts, which opens the possibility of linking a person to a surface after human touch DNA has degraded.

None of these properties, however, makes the inference easy. A surface sample contains the community of the person who touched it, mixed with the building's microbial background, previous occupants and anyone else who contacted the object. Disentangling those sources is the core technical problem, and it has been addressed mostly with small controlled experiments.

## Skin traces and body fluids

The most direct application is attribution of an object to a person through skin-associated communities. Studies of computer keyboards and mobile phones in the early 2010s reported that skin communities could be matched to the device owner in a majority of controlled cases. Those were small experiments with few participants; the discrimination was not tested against the range of related people who might realistically share living space, and the reported error rates have no established meaning for casework.

Body-fluid identification has a similar profile. Metagenomic profiles of skin, oral and vaginal communities differ consistently between body sites, and published work reports that machine-learning classifiers recover the site of origin from forensic specimens with promising cross-validated accuracy. Distinguishing skin from saliva or from a vaginal trace can, in that setting, be demonstrated. Distinguishing individuals within a fluid, or attributing a mixed trace to a named person, remains far less supported.

| Application | What studies have shown | Status for casework |
|---|---|---|
| Surface attribution (phones, keyboards) | Matched owners above chance in small controlled trials | Demonstrated in principle; not validated at population scale |
| Body-fluid origin | Site-level classification with promising accuracy | Potentially useful as a screening tool |
| Post-mortem interval | Successional microbial clocks correlated with elapsed time in controlled studies | Correlation-based; not a standalone estimator |
| Environmental source tracking | Communal profiles distinguish rooms and occupants | Indicative, not conclusive |

*Table 1 — Published demonstrations cluster at the level of principle, not at the level of courtroom validation.*

## Two cases where microbial profiling was used

A short case report by Quaak and colleagues describes two criminal investigations in which the same trace was analysed by human STR profiling and by microbial population profiling ([Quaak et al., 2018](https://doi.org/10.1016/j.fsigen.2018.08.018)). STR answered whose DNA was present; the microbial profile addressed what the material was — which body site it came from. The distinction matters when identity is not in dispute and the argument is about the act.

In the first case, a stained piece of tissue found at a robbery scene gave a single male STR profile that was not in the database but later matched a suspect. The defence argued that the tissue might have been used to blow his nose and questioned whether the stain was faeces at all. Microbial profiling of stained and unstained parts of the same tissue found faecal-associated groups — *Bacteroides*, *Prevotella*, *Collinsella*, *Ruminococcus* — in the stained samples, and the authors reported the observations as much more likely under a faecal origin than under other cellular material from the suspect. In the second case, genital swabs from a suspect in a sexual-assault investigation gave mixed STR profiles with the victim as the major contributor; the microbial profile was more likely under a gut-associated hypothesis than under a skin-only one, and somewhat more likely than under a vaginal one, when an RNA-based cell-typing assay gave no result.

The microbial result narrowed the interpretation of a trace that had already been attributed. It did not identify anyone, and it did not establish how the trace was deposited. It was reported in a Bayesian framework, stating how much more probable the observations were under one proposition than another. The report is a worked example, not a validation: the microarray was developed in the authors' own laboratory, the comparison group was small, and no error rates are given.

## Time since death

For human remains, the best-studied question is the microbial succession on decomposing carcasses. In controlled experiments with donated human bodies placed in similar conditions, community composition followed a predictable direction over time, and models built on that succession estimated a time window for late-stage remains. The authors of that work were explicit that the clock was built for surface-deposited remains in one climate and would need re-calibration for burial, submersion and other environments. Successional clocks are therefore best read as a way to order observations rather than as an instrument that outputs a date.

## Contamination, validation and reporting

The problems that apply to microbiome research generally apply with more force here. Low-biomass samples are vulnerable to reagent and carry-over contamination, and laboratory background has been shown to accumulate and differ between runs. Transfer experiments show that communities can move between people and surfaces in ways that make simple attribution ambiguous. And the statistical issue is structural: matching a trace to a person requires population-scale reference data and error rates at the standard of other forensic disciplines, which microbiome evidence has not yet accumulated.

The consensus position in the literature is that microbiome data may corroborate other evidence and help with screening, while no published method is currently validated for individual identification in court. In the view taken here, reports from any laboratory running this material should state the training population, the error rates and the contamination controls, so that a reader can see how far the inference actually extends.

## On the platform

For 16S or shotgun profiles from low-biomass traces, QC, denoising and taxonomic assignment run through [nf-core/ampliseq](https://nf-co.re/ampliseq) for amplicon data, and assembly- and read-based profiling through [nf-core/mag](https://nf-co.re/mag) for shotgun data. On Omicslab these are analysis jobs with per-sample QC and negative-control tracking kept alongside the results.

:::info
**Have your own data?** Omicslab runs environmental genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Metcalf JL, Xu ZZ, Weiss S, Lax S, Van Treuren W, Hyde ER, et al. Microbial community assembly and metabolic function during mammalian corpse decomposition. *Science.* 2016;351(6269):158–162. [doi:10.1126/science.aad2646](https://doi.org/10.1126/science.aad2646)
- Oh J, Byrd AL, Deming C, Conlan S, Kong HH, Segre JA. Temporal stability of the human skin microbiome. *Cell.* 2016;165(4):854–866. [doi:10.1016/j.cell.2016.04.008](https://doi.org/10.1016/j.cell.2016.04.008)
- Lax S, Hampton-Marcell JT, Gibbons SM, Colares GB, Smith D, Eisen JA, et al. Forensic analysis of the microbiome of phones and shoes. *Microbiome.* 2015;3:21. [doi:10.1186/s40168-015-0082-9](https://doi.org/10.1186/s40168-015-0082-9)
- Dobay A, Haas C, Fucile G, Downey N, Morrison HG, Kratzer A, et al. Microbiome-based body fluid identification of samples exposed to indoor conditions. *Forensic Sci Int Genet.* 2019;40:105–113. [doi:10.1016/j.fsigen.2019.02.010](https://doi.org/10.1016/j.fsigen.2019.02.010)
- Weyrich LS, Farrer AG, Eisenhofer R, Arriola LA, Young J, Selway CA, et al. Laboratory contamination over time during low-biomass sample analysis. *Mol Ecol Resour.* 2019;19(4):982–996. [doi:10.1111/1755-0998.13011](https://doi.org/10.1111/1755-0998.13011)
- Quaak FCA, van de Wal Y, Maaskant-van Wijk PA, Kuiper I. Combining human STR and microbial population profiling: two case reports. *Forensic Sci Int Genet.* 2018;37:196–199. [doi:10.1016/j.fsigen.2018.08.018](https://doi.org/10.1016/j.fsigen.2018.08.018)
