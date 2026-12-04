---
slug: confounding-in-omics
title: "Confounding in omics studies: detection and design"
description: "A confounder tracks both the group being compared and the outcome. In omics data it can be a batch, a site, an ancestry axis or a cell-type shift, and adjustment is only as good as the design that recorded it."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/confounding-in-omics-cover.jpg
---

:::info
A confounder is a variable that influences both the group being compared and the outcome, without lying on the causal path between them. In omics studies, confounders can be technical (batch, sequencing lane, site) or biological (age, sex, ancestry, tissue composition). A confounder that is measured can be modelled; one that is not measured can only be bounded, not eliminated, and one that coincides perfectly with the group cannot be separated at all.
:::

## What makes a variable a confounder

A causal diagram makes the role of a covariate explicit. A confounder is associated with the group and with the outcome, and does not lie on the path from group to outcome. A variable on that path is a mediator, and adjusting for it removes part of the effect. A variable influenced by both group and outcome is a collider, and adjusting for it can create an association where none exists. The same measured variable can play different roles in different questions: tissue composition may confound a comparison between disease states and mediate the effect of a treatment on expression.

## Where confounding hides in omics

Batch, processing date, sequencing lane, operator and site are the familiar technical confounders. Population ancestry is a major axis in genome-wide association studies, where allele frequencies and phenotype both vary with ancestry. Age, sex, medication and tissue composition are biological or clinical confounders in expression and methylation studies. Sequencing depth can act as a technical confounder when it differs systematically between groups. Some of these variables are recorded in the sample sheet, many are latent, and a few are recorded only as a coarse proxy.

## Detection

Start by tabulating every recorded covariate by group. A principal component analysis coloured by group and by covariate shows whether a technical axis aligns with the comparison. Association tests between covariates and the group flag imbalance, and correlations between covariates flag collinearity. Negative control outcomes or features — those with no plausible biological relationship to the group — can reveal structure that the model has not absorbed. The E-value expresses how strong an unmeasured confounder would need to be to explain away an observed association (VanderWeele & Ding, 2017). None of these checks proves that residual confounding is absent.

## Design before analysis

Randomization remains the most direct protection, and it is rarely available in human omics studies. Blocking, matching, restriction and balanced assignment across batches can reduce confounding at the design stage. Recording metadata at the bench is equally important: a variable that was never recorded cannot be adjusted for. The set of confounders should be specified from a causal diagram before looking at the results. Data-driven stepwise selection can adjust for mediators or colliders and is not a substitute for that diagram.

## Reporting and sensitivity

Report the confounders considered, the reason each was included, and the missingness that affected the adjustment. State whether covariates were measured or approximated, and whether any were dropped because of collinearity. A sensitivity analysis with and without the adjustment, or an E-value for the main estimate, gives the reader a sense of how much the conclusion depends on the model. For observational contrasts, the language should describe associations adjusted for measured covariates, not effects that have been isolated.

| Variable | Usual role | What adjustment does |
|---|---|---|
| Batch | Confounder | Removes a technical shift |
| Age | Confounder, often | Adjusts a biological difference |
| Cell composition | Confounder or mediator | Depends on the question |
| Treatment after baseline | Mediator | Removes part of the effect |
| Sequencing depth | Technical confounder | Can improve calibration |

*Table 1 — Common covariates in omics studies, their usual causal role, and what adjustment is intended to do.*

## Practice

The simulation draws a confounder z — batch, age, sequencing depth — that shifts both group assignment and the outcome, at a true treatment effect of 1.0. What the naive comparison reports, and what a model with z reports, can be compared directly.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run confounding   # or: python bin/confounding.py
```

Expected output:

```text
n=400  mean z in treated=+0.41  in control=-0.45
estimate        effect
naive (group only)    2.28
adjusted (+ z)        0.93
true                  1.00
```

- Treated samples carry a higher mean z (+0.41 vs −0.45): group assignment followed the confounder, so the two groups are not comparable as they stand.
- The naive difference (2.28) is more than double the true effect — most of it is the 1.5-unit effect of z riding along with the group contrast.
- Regressing y on treatment and z recovers 0.93, within noise of 1.0; the adjustment needs nothing more than the recorded covariate.
- Had z never been recorded, no model could separate the two effects — the tabulated-metadata argument from the post, in numbers.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## On the platform

`nf-core/differentialabundance` ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) accepts a design formula and covariate columns from the sample sheet, so a recorded batch or clinical variable can enter the model. Which covariates belong in that formula is a scientific decision that the pipeline cannot make.

:::info
**Planning a study?** Omicslab helps with design, power and analysis on private data. [Contact us](/contact) to discuss scope.
:::

## References

1. Leek, J. T. et al. (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. VanderWeele, T. J. & Ding, P. (2017). Sensitivity analysis in observational research: introducing the E-value. *Annals of Internal Medicine*, 167, 268–274. https://doi.org/10.7326/M16-2607
3. Westreich, D. & Greenland, S. (2013). The table 2 fallacy: presenting and interpreting confounder and modifier coefficients. *American Journal of Epidemiology*, 177, 292–298. https://doi.org/10.1093/aje/kws412
4. Schisterman, E. F., Cole, S. R. & Platt, R. W. (2009). Overadjustment bias and unnecessary adjustment in epidemiologic studies. *Epidemiology*, 20, 488–495. https://doi.org/10.1097/EDE.0b013e3181a819a1

- Cover image: [Tray with a scene of cutting the Gordian Knot](https://commons.wikimedia.org/wiki/File:Weinold_Cutting_the_Gordian_Knot.jpg) — Marx Weinold, Wikimedia Commons, CC0
