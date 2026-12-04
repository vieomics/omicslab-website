---
slug: metagenomics-contamination
title: "Contamination and negative controls in low-biomass metagenomics"
description: "When the sample carries little DNA, reagents and the laboratory can contribute more sequence than the community. This post describes where contamination enters, which controls are run, and how a profile is reported after removal."
tags: [metagenomics, sequencing, article]
authors: [vieomics]
image: ./imgs/metagenomics-contamination-cover.jpg
---

:::info
In a low-biomass sample, the DNA introduced by extraction kits, reagents and the laboratory can be a substantial fraction of the sequenced reads. Contamination is therefore a study-design problem, not only a computational one. The controls run alongside the samples determine how far a profile can be trusted, and they should be planned before the first extraction rather than added during review.
:::

## Where contamination enters

Contamination can enter at every step. Extraction kits and their buffers carry bacterial DNA, and the same taxa recur across kits and batches. Water, preservatives and disposables contribute their own signal. Library preparation adds reagents and, with index hopping, a small number of reads from other libraries on the same flow cell. The laboratory environment, the person processing the sample and the surfaces they work on add more.

Salter and colleagues showed that reagent contamination can dominate sequence data from low-biomass samples and that contaminating taxa are not random: certain genera appear repeatedly across kits and laboratories. The implication is that an unexpected taxon in a low-biomass profile is not evidence of contamination by itself, and a familiar taxon is not automatically real.

## Controls to run

A field blank accompanies the sampling and captures contamination from collection and transport. An extraction blank goes through the same kit and protocol without sample material. A no-template PCR control covers the library preparation reagents. A positive control, often a defined mock community, shows that the workflow can recover what is present, and its deviation from the expected composition is itself a result.

Controls need to be sequenced at the same time as the samples, with the same depth where possible. A blank sequenced at a fraction of the sample depth may look clean only because it was read less. Technical replicates, while costly, are the most direct check on variability between aliquots.

## Detecting and removing contamination

The first check is a comparison of taxa between controls and samples. A taxon that is abundant in the blanks and rare in the samples is a candidate contaminant. decontam formalises this with two models: one uses the prevalence of a taxon in negative controls, the other uses the relationship between read counts and DNA concentration. Both produce a score, and the decision to remove a feature remains a judgement that should be recorded.

![The frequency model: equal low-level contaminant DNA added to a series of samples with increasing total DNA concentration, and the expected read-frequency behaviour for total, genuine and contaminant reads](./imgs/contamination-frequency-model.jpg)

*Figure 1 — Why read counts alone are ambiguous and DNA concentration helps: the same low-level contaminant DNA becomes a larger share of reads as total DNA falls. From Davis NM, Proctor DM, Holmes SP, Relman DA and Callahan BJ, "Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data", *Microbiome* 6 (2018), Figure 1, CC BY 4.0, [PMC6298009](https://pmc.ncbi.nlm.nih.gov/articles/PMC6298009/figure/Fig1/); unchanged.*

Batch structure matters as much as the control profile. If samples extracted in one batch share a taxon that is absent from another batch, the batch is a candidate explanation. Removal can be conservative, dropping only features that are both prevalent in controls and low in samples, or more aggressive. The choice should be stated, because it changes the downstream diversity estimates.

![decontam applied to a microbiome dataset: per-feature plots of taxon abundance against DNA concentration with frequency, prevalence and combined scores, and the distribution of decontam scores under each approach](./imgs/contamination-decontam-scores.jpg)

*Figure 2 — How the score is produced and why the cut-off stays a judgement: three decontam approaches on the same dataset, with individual features at the top and score distributions below. From Davis NM, Proctor DM, Holmes SP, Relman DA and Callahan BJ, "Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data", *Microbiome* 6 (2018), Figure 2, CC BY 4.0, [PMC6298009](https://pmc.ncbi.nlm.nih.gov/articles/PMC6298009/figure/Fig2/); unchanged.*

## What to report

The control profiles are reported alongside the sample results, including the number of reads, the dominant taxa and the batch. The report states which features were removed and by which rule. Where a sample yields fewer reads than its extraction blank, the profile is treated as uninterpretable rather than reported with a caveat. Claims of absence are avoided: a taxon below the detection limit is not shown to be absent.

| Control | What it captures | Limitation |
|---|---|---|
| Field blank | Collection and transport contamination | Does not cover the extraction kit |
| Extraction blank | Kit and reagent DNA | One blank per batch may be too few |
| No-template PCR control | Library preparation reagents | Misses contamination added earlier |
| Mock community | Recovery and bias of the workflow | Defined composition may not resemble the sample |
| Technical replicate | Within-sample variability | Costly; does not identify the source |

*Table 1 — The controls used, what each one captures, and what it cannot show.*

## On the platform

Negative controls are profiled in the same [nf-core/taxprofiler](https://nf-co.re/taxprofiler) run as the samples, so control and sample profiles share parameters and database versions. On Omicslab the control results are stored with the run rather than in a separate document, which makes the removal step auditable when the dataset is revisited.

:::info
**Have your own data?** Omicslab runs metagenomic analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Salter SJ, Cox MJ, Turek EM, et al. Reagent and laboratory contamination can critically impact sequence-based microbiome analyses. *BMC Biol.* 2014;12:87. [doi:10.1186/s12915-014-0087-z](https://doi.org/10.1186/s12915-014-0087-z)
- Davis NM, Proctor DM, Holmes SP, Relman DA, Callahan BJ. Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data. *Microbiome.* 2018;6(1):226. [doi:10.1186/s40168-018-0605-2](https://doi.org/10.1186/s40168-018-0605-2)
- Eisenhofer R, Minich JJ, Marotz C, Cooper A, Knight R, Weyrich LS. Contamination in low microbial biomass microbiome studies: issues and recommendations. *Trends Microbiol.* 2019;27(2):105–117. [doi:10.1016/j.tim.2018.11.003](https://doi.org/10.1016/j.tim.2018.11.003)
