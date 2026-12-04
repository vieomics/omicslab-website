---
slug: power-and-replicates
title: "Power and replicates: how many samples are enough"
description: "Power is the probability of detecting an effect of a given size. It depends on biological variability, the effect worth finding and the number of independent samples, not on sequencing depth alone."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/power-and-replicates-cover.jpg
---

:::info
Power is the probability that a study detects an effect of a given size, if that effect is real. It is not a property of the technology alone: it depends on the biological variability between samples, the size of the effect worth detecting, the number of independent replicates and the false-positive rate the analysis is willing to accept. A power calculation made before sampling can change the design; one made after the results are known mostly restates them.
:::

## What power is, and is not

Power is the probability that a test rejects the null hypothesis when the alternative is true at a specified effect size. A conventional target is 0.80, meaning a one-in-five chance of missing a real effect of that size. Power is not a property of a sequencing platform: it is a property of the design, the effect, the variance and the alpha level together. A calculation performed after the data are analysed, using the observed effect, adds little; it is a transformation of the p-value and cannot tell the reader whether the study was adequately designed.

## Biological and technical replicates

An independent biological sample is a new individual, culture, plot or extraction. A technical replicate measures the same material again. Technical replication reduces measurement error and can make a library more precise, but it does not estimate between-sample variability. The n that enters a power calculation is the number of independent biological units, not the number of lanes, flow cells or PCR reactions. In single-cell studies the same distinction applies: thousands of cells from one donor do not substitute for several donors when the question is about variation between donors.

## Where the variance estimate comes from

Power depends on a variance that is usually unknown before the study. A pilot experiment, a public dataset from a similar tissue, or a previous study can supply a starting value, but each has limits. RNA-seq analyses often use a negative binomial dispersion; microbiome studies may use a distance-based measure or a Dirichlet-multinomial model. The estimate should be treated as uncertain: with few pilot samples the variance itself is imprecise, and a design that is barely powered at the point estimate will often be underpowered in practice. Inflating the assumed variance, or presenting a range of scenarios, is more honest than a single number.

## The effect worth detecting

A power calculation requires an effect size, and the smallest biologically meaningful difference is a scientific judgement. A standardized effect such as Cohen's d makes different studies comparable but can obscure the scale of the measurement. For expression data, a fold change together with a dispersion value is usually more interpretable; for microbial community data, the effect may be a shift in a distance or in the abundance of one taxon. Power curves across a range of effects are more useful than one figure, because they show how quickly power falls when the true effect is smaller than hoped.

## Design choices that buy power

Paired or blocked designs remove between-subject variation from the comparison and can increase power without adding samples. Balancing groups across batches, sequencing runs and processing days prevents technical variation from being mistaken for biology. Repeated measures and careful randomization help when the design allows them. Increasing sequencing depth improves precision per sample, but when biological heterogeneity dominates it does not replace replication. The cheapest gains usually come from removing a source of variance, not from adding more reads.

| Source of variation | More biological replicates | More sequencing depth | More technical replicates |
|---|---|---|---|
| Between-sample biology | Yes | No | No |
| Library preparation | Partly | No | Yes |
| Sequencing sampling | No | Yes | Yes |
| Batch or site | Only if spread across groups | No | No |

*Table 1 — Which kind of replication reduces each source of variation.*

:::info
**Planning a study?** Omicslab helps with design, power and analysis on private data. [Contact us](/contact) to discuss scope.
:::

## Practice

The two simulations are small enough to read and deterministic, so the numbers in the post can be traced line by line. `fdr.py` runs 1,000 tests and applies Benjamini–Hochberg; `power.py` repeats a two-group test at several sample sizes.

![Workflow: simulated tests, correction, false-discovery and power](./imgs/stats-workflow.svg)

*Figure — Two scripts, two questions: how many hits survive correction, and how many samples are needed to see one.*

Run them:

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/fdr.py > results/fdr.txt
python bin/power.py > results/power.txt
```

Expected `fdr.txt`:

```text
tests=1000 true_effects=100
raw_significant=149 raw_false=49 raw_fdp=0.329
bh_significant=103 bh_false=6 bh_fdp=0.058
true_positive_rate_bh=0.970
```

Expected `power.txt` starts at `3  0.134` and reaches `30  0.470`. The second number is the useful one: at Cohen's d = 0.5, 30 per group still gives under 50% power — the figure that changes study design more often than the FDR correction does.

The p-value in `power.py` uses a normal approximation and the README says so; swap in a t distribution before using it for a real calculation.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## References

1. Hart, S. N., Therneau, T. M., Zhang, Y., Poland, G. A. & Kocher, J.-P. (2013). Calculating sample size estimates for RNA sequencing data. *Journal of Computational Biology*, 20, 970–978. https://doi.org/10.1089/cmb.2012.0283
2. Schurch, N. J. et al. (2016). How many biological replicates are needed in an RNA-seq experiment and which differential expression tool should you use? *RNA*, 22, 839–851. https://doi.org/10.1261/rna.053959.115
3. Kelly, B. J. et al. (2015). Power and sample-size estimation for microbiome studies using pairwise distances and PERMANOVA. *Bioinformatics*, 31, 2461–2468. https://doi.org/10.1093/bioinformatics/btv183
4. Button, K. S. et al. (2013). Power failure: why small sample size undermines the reliability of neuroscience. *Nature Reviews Neuroscience*, 14, 365–376. https://doi.org/10.1038/nrn3475

- Cover image: [Blank white polyhedral dice in a row, softly lit](https://commons.wikimedia.org/wiki/File:Blank_white_polyhedral_dice_in_a_row,_softly_lit.jpg) — Trey Jones, Wikimedia Commons, CC0
