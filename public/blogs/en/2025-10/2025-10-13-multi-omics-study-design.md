---
slug: multi-omics-study-design
title: "Designing a multi-omics study"
description: "A multi-omics study is decided mostly at the design stage: which layers, on which samples, with what metadata and analysis plan. A short guide to the decisions that carry through everything downstream."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/multi-omics-study-design-cover.jpg
---

:::info
Adding a second or third omics layer to a study does not, by itself, make the study stronger. What it adds is more measurements on the same biological question, and whether those measurements answer the question depends on choices made before the first sample is collected. This post is a short checklist of those choices — the question, the layers, the samples, the metadata, the analysis plan — with an emphasis on decisions that are hard or impossible to repair later.
:::

## Start from the question

Integration is only worth its cost when the question needs several layers. A hypothesis about a regulatory mechanism asks for the layers that participate in it; a screening study asks for the widest affordable coverage and an honest plan for validation. Reviews of multi-omics approaches describe the pattern repeatedly: the successful studies named one biological question and picked layers to match it, while studies that collected everything available and searched for signals afterwards tended to report weaker, harder-to-replicate findings (Hasin et al., 2017). Stating, in advance, which result would count as an answer is a design step rather than an analysis step, and it is the cheapest one to take.

## The decisions that carry through

The first is whether the same samples are measured in every layer. Samples measured in all layers allow integration; adjacent cohorts allow only comparison, and this single choice constrains every later analysis (Misra et al., 2018). The second is timing: several omics layers respond on different timescales, so a single time point may miss the state a layer would have shown — sampling plans that look at more than one time point or stage are described in most multi-omics protocols, including in areas with long measurement pipelines (Pinu et al., 2019). The third is replication and randomisation: the number of biological replicates and the randomised distribution of samples across instrument runs, reagent lots and operators determine how much technical variation reaches the analysis, and batch structure cannot be fully estimated after the fact. The fourth is quality control: pooled reference samples, blank runs and replicate injections are what later make it possible to tell drift from biology.

| Decision | What it changes downstream |
|---|---|
| Same samples measured in every layer | Whether integration is possible at all, or only comparison |
| Sampling time points | Which transient states a layer can see |
| Replicates and randomised run order | How much technical variation reaches the analysis |
| Pooled QC and blanks | Whether drift can be distinguished from biology |

*Table 1 — Four design decisions, and the part of the analysis each one constrains.*

## Metadata and the analysis plan

Multi-omics studies multiply metadata: per-sample collection conditions, per-layer processing batches, instrument states, reagent lots. Recording them in structured form at the time of collection is described in most standards; reconstructing them from lab notebooks months later is where designs commonly lose the fields that would have explained a batch. The analysis plan benefits from the same treatment — which layers feed which model, what the primary comparison is, which findings are confirmatory and which are exploratory. A plan does not bind the analysis; it documents the path so that the exploratory part can be labelled as such when it appears.

:::info
**Planning a multi-omics study?** Omicslab runs and integrates omics layers on private data. [Contact us](/contact) to discuss scope.
:::

## Practice

A two-group comparison at a true effect of 0.8, with a +1.0 batch shift sitting on some of the samples. Three designs at each sample size show what the "power" gained by confounding is actually worth. The p-value uses a normal approximation, optimistic at n = 3.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run study-design   # or: python bin/study_design.py
```

Expected output:

```text
true effect = 0.80, batch shift = +1.00; observed group difference and power
n/group   balanced          imbalanced (75%)      confounded (100%)
          diff    power     diff     power       diff     power
3         0.77    0.23      1.31    0.38      1.80    0.59
5         0.86    0.24      1.29    0.51      1.84    0.83
8         0.85    0.39      1.31    0.67      1.80    0.94
12        0.83    0.46      1.31    0.80      1.82    0.99
```

- With balanced batches the observed difference stays near the true 0.80 at every sample size, and power grows slowly: 0.23 at n = 3, 0.46 at n = 12.
- The imbalanced design shows a difference of about 1.31 at every n — the extra half unit is the batch shift riding on the group contrast, not biology.
- The confounded design looks like the better experiment: diff ≈ 1.8 and power 0.59–0.99. What the test detects is the batch; a repeat with a different batch layout would not reproduce it.
- The design column, not the power column, is the one to read: 12 balanced samples at power 0.46 beat 3 confounded ones at power 0.59, because only the first estimates the group.

Full example: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## References

1. Hasin, Y. et al. (2017). Multi-omics approaches to disease. *Genome Biology*, 18, 83. https://doi.org/10.1186/s13059-017-1215-1
2. Misra, B. B. et al. (2018). Integrated omics: tools, advances, and future approaches. *Journal of Molecular Endocrinology*, 61, R21–R45. https://doi.org/10.1530/JME-18-0055
3. Pinu, F. R. et al. (2019). Systems biology and multi-omics integration: viewpoints from plant omics leaders. *Trends in Plant Science*, 24, 688–702. https://doi.org/10.1016/j.tplants.2019.05.004

- Cover image: [Laboratory technician places a sample into a test tube rack, Grand Forks Air Force Base](https://commons.wikimedia.org/wiki/File:U.S._Air_Force_Staff_Sgt._Thomas_C._Sullivan_Jr.,_a_laboratory_technician_assigned_to_the_319th_Medical_Support_Squadron,_places_a_medical_sample_into_a_test_tube_rack_at_the_medical_laboratory_on_Grand_Forks_130522-F-JB669-061.jpg) — Staff Sgt. Luis Loza Gutierrez, U.S. Air Force, Wikimedia Commons, Public domain
