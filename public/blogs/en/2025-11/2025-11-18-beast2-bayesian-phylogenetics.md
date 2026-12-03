---
slug: beast2-bayesian-phylogenetics
title: "BEAST 2 and Bayesian phylogenetics: priors, posteriors and time-calibrated trees"
description: "A practical introduction to BEAST 2 and Bayesian phylogenetics: how clock models, tree priors and calibrations shape a dated tree, and how to judge whether the posterior is worth interpreting."
authors: [vieomics]
tags: [phylogenetics, bayesian-inference, molecular-clock, article]
image: ./imgs/beast2-bayesian-phylogenetics-cover.jpg
---

:::info
Bayesian phylogenetic methods estimate the tree together with the substitution process instead of searching for a single best tree. BEAST 2 does this for dated trees, and much of its practical difficulty lies in choices made before sampling starts: a clock model, a tree prior and calibration information. This note describes what those choices encode and how to read the output without overstating it.
:::

## What the posterior contains

A Bayesian analysis returns a posterior distribution over trees, branch lengths and node dates. Each draw is a candidate explanation consistent with the data and the priors; a maximum clade credibility tree with 95% intervals compresses that distribution, and is not the result itself.

Two runs on the same alignment with different priors can therefore produce different dates. That is not a defect: the prior is part of the model, and it belongs in the methods.

## Priors and clocks do most of the work

| Component | What it encodes | Common choice |
|---|---|---|
| Substitution model | Relative rates between nucleotides or amino acids | GTR + Γ for nucleotide data |
| Clock model | How rates vary across branches | Strict, or uncorrelated relaxed lognormal |
| Tree prior | Expected shape of the branching process | Coalescent or birth–death |
| Calibration | Absolute time information | Fossil, sampling date or tip date |

*Table 1 — Components of a BEAST 2 analysis and what each one encodes.*

A strict clock assumes one rate for every branch; a relaxed clock allows rates to differ at the cost of an extra parameter per branch. The tree prior matters most when the alignment is short: with little data, the shape of the prior can dominate the posterior.

## Reading convergence before reading trees

BEAST logs each parameter, and Tracer reports effective sample sizes (ESS). Values below roughly 200 suggest the chain has not explored the posterior well, and trace plots should look like a stable band rather than a trend. The usual fixes are longer chains, better starting trees or a simpler model; adding partitions to a short alignment tends to make convergence worse.

## Dates are conditional statements

A dated tree is a statement conditional on the clock, the calibration and the tree prior. When a calibration is uncertain, the interval around a node date reflects that uncertainty only to the extent the prior expresses it. Comparing dates across studies is meaningful when the models are comparable.

For many questions — is this clade monophyletic, which lineage is sister to which — a supported maximum-likelihood topology is sufficient, and BEAST adds cost without adding evidence.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Bouckaert et al. (2014), *PLoS Computational Biology* — [doi:10.1371/journal.pcbi.1003537](https://doi.org/10.1371/journal.pcbi.1003537)
- Bouckaert et al. (2019), *PLoS Computational Biology* — [doi:10.1371/journal.pcbi.1006650](https://doi.org/10.1371/journal.pcbi.1006650)
- Drummond & Rambaut (2007), *BMC Evolutionary Biology* — [doi:10.1186/1471-2148-7-214](https://doi.org/10.1186/1471-2148-7-214)
- Drummond et al. (2006), *PLoS Biology* — [doi:10.1371/journal.pbio.0040088](https://doi.org/10.1371/journal.pbio.0040088)
