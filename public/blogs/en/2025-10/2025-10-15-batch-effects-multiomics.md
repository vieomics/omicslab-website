---
slug: batch-effects-multiomics
title: "Batch effects across omics layers"
description: "In a multi-omics study every layer carries its own batches: instrument runs, reagent lots, sequencing lanes. A short guide to what a batch is in each layer, why integration can amplify them, and which corrections hold up."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/batch-effects-multiomics-cover.jpg
---

:::info
Batch effects are systematic, non-biological differences between groups of samples processed at different times, on different instruments or with different reagent lots. They are documented across high-throughput technologies, and they are not removed by measuring more of the same sample (Leek et al., 2010). A multi-omics study multiplies the problem: each layer has its own batches, and the batches rarely coincide. This post describes where batches enter each layer, why integrating layers can amplify them, and which design and correction steps are reported to work.
:::

## What a batch is in each layer

The batch definition is layer-specific. In transcriptomics, batches are library preparation dates, sequencing lanes or flow cells. In proteomics, they are LC-MS runs, column condition and reagent lots, with drift within a single long run on top. In metabolomics, they are extraction batches, chromatography condition and instrument sensitivity, which is why large untargeted studies interleave pooled quality-control samples into the run order. In each layer the effect is systematic — it affects many features together — which is what distinguishes it from measurement noise. The uncomfortable property is that a batch can correlate with the condition of interest by chance, and the larger the study, the more likely some correlation appears somewhere.

## Why integration can make it worse

Single-layer correction is already delicate; integration adds a second route by which technical variation enters. Multi-block and latent-variable methods look for factors shared between layers, and a technical process that affected several layers — a shipment that delayed both sequencing and metabolite extraction, an instrument that ran both layers — becomes a strong shared factor. Because such factors explain a large share of variance, they are tempting to interpret biologically. Conversely, a batch that exists in only one layer can look like layer-specific biology. Reviews of multi-omics practice list this among the recurring causes of findings that do not replicate, and the shared-factor interpretation is the one to check first against metadata.

| Approach | When it helps | Main risk |
|---|---|---|
| Balanced, randomised design | Distributes batches across conditions before measurement | Needs planning; cannot be added later |
| Pooled QC samples | Monitors drift within and between runs | QC drift may not equal sample drift |
| ComBat-style adjustment | Batch variable known, adequate sample size | Can remove true group signal when batches correlate with condition |
| Report adjusted and unadjusted | When the batch is entangled with the condition | Results look less clean |

*Table 1 — Four approaches to batch effects in multi-omics data, with the risk each carries.*

## What is reported to work

Design is the first and least reversible instrument. Randomising samples across runs and balancing conditions within each batch turns the batch effect into noise that does not align with the comparison; most of the practical guidance converges here (Leek et al., 2010). For correction after measurement, empirical Bayes methods such as ComBat estimate location and scale parameters per batch and remove them (Johnson et al., 2007). The method is widely used, but a systematic check found that batch-removal procedures can attenuate or exaggerate the very group differences being tested when batches and groups are not independent (Nygaard et al., 2016), and evaluations in label-free proteomics showed that the choice of normalisation alone can change which comparisons hold (Välikangas et al., 2018). The practice that follows from these results is conservative: record the batch variables, estimate the effect per layer rather than across layers, and report the comparison before and after correction, with the unadjusted result treated as the baseline rather than as an embarrassment.

:::info
**Planning a multi-omics study?** Omicslab runs and integrates omics layers on private data. [Contact us](/contact) to discuss scope.
:::

## Practice

Two layers — 10 expression features and 15 metabolites — measured on the same 8 samples, both carrying the same +1.0 batch shift plus a layer-specific group effect. Each layer score is the mean of its centred features, and the gaps are differences in mean score between batches (or groups).

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-effects-multiomics   # or: python bin/batch_effects_multiomics.py
```

Expected output:

```text
layer        batch_gap before->after   group_gap before->after
expression     0.96 -> 0.00          1.03 -> 1.03
metabolites    0.91 -> 0.00          0.63 -> 0.63
```

- The batch gap appears in both layers at similar size: a technical factor shared across layers — exactly the "shared factor" that multi-block methods will pick up and that the post says to check against metadata first.
- Per-layer batch centering removes the batch gap in each layer (→ 0.00) while the group gaps survive unchanged (1.03, 0.63), because the layers were balanced across batches.
- Without the metadata, the same pattern would read as cross-layer biology: a shift present in expression and metabolites alike is more plausibly a shipment or an instrument than two independent mechanisms.
- Estimating the effect per layer, as this script does, is the conservative practice the post recommends before any cross-layer interpretation.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## References

1. Leek, J. T. et al. (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. Johnson, W. E. et al. (2007). An adaptive model for removing batch effects in microarray expression data. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
3. Nygaard, V. et al. (2016). Methods that remove batch effects while retaining group differences may lead to exaggerated confidence in downstream analyses. *Biostatistics*, 17, 29–39. https://doi.org/10.1093/biostatistics/kxv027
4. Välikangas, T. et al. (2018). A systematic evaluation of normalization methods in quantitative label-free proteomics. *Briefings in Bioinformatics*, 19, 1–11. https://doi.org/10.1093/bib/bbw095

- Cover image: [Fluorescence Plate Reader (NIH BioArt 161)](https://commons.wikimedia.org/wiki/File:Fluorescence_Plate_Reader_(NIH_BioArt_161).png) — NIAID/Ryan Kissinger, Wikimedia Commons, Public domain
