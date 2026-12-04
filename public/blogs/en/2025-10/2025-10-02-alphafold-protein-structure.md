---
slug: alphafold-protein-structure
title: "AlphaFold: what the predicted structure can and cannot support"
description: "AlphaFold predicts a single, static structure with a per-residue confidence score. It is useful for many questions and misleading for others — especially for variants, dynamics and complexes."
tags: [genomics, article, AI]
authors: [vieomics]
image: ./imgs/alphafold-protein-structure-cover.jpg
citations:
  - "https://doi.org/10.1038/s41586-021-03819-2"
  - "https://doi.org/10.1038/s41586-021-03828-1"
  - "https://doi.org/10.1093/nar/gkab1061"
---

:::info
AlphaFold predicts a protein's structure from its sequence and reports a confidence score per residue. It answers "what shape is likely" quickly and reproducibly. It does not measure dynamics, binding or the effect of every mutation, and it is not an experimental structure.
:::

## What the model produces

The output is a set of coordinates plus pLDDT, a per-residue confidence estimate, and for multimers a PAE matrix that describes how confident the model is about relative positions [1, 2]. High pLDDT regions are often reliable; low-confidence loops and linkers should be treated as unresolved rather than as a prediction.

The AlphaFold Protein Structure Database distributes precomputed models for a large fraction of known proteins [3], which makes the first look cheap: no GPU, no run, just a lookup.

## Where it helps

- **Domain architecture.** Which regions are folded, which are disordered.
- **Missing structures.** A template for a protein with no experimental structure.
- **Hypothesis generation.** Which surfaces might interact, which residue clusters matter.

## Where it misleads

- **Single static conformation.** Real proteins move; a model is one snapshot, not an ensemble.
- **Variant effects.** A structure shows where a substitution sits, not whether it destabilises the fold. Predicting that requires energy calculations or experiments.
- **Complexes and ligands.** Multi-chain and ligand-bound states are harder, and confidence drops at interfaces.
- **Low-confidence regions.** Residues with low pLDDT are not "solved"; they are uncertain.

## A practical rule

Use the structure to ask better questions, then answer them with data: conservation, domain databases, experimental structures where available, and — for variants — the ACMG/AMP evidence categories rather than a picture.

The confidence scores are part of the result. Reporting a structure without pLDDT is like reporting a variant without a quality score.

## On the platform

Structure prediction is packaged in `nf-core/proteinfold`, which wraps AlphaFold and related models and records the parameters with each run ([nf-co.re/proteinfold](https://nf-co.re/proteinfold)).

:::info
**Working with protein or variant data?** Omicslab builds annotation and structure-aware analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

1. Jumper J, Evans R, Pritzel A, et al. (2021). Highly accurate protein structure prediction with AlphaFold. *Nature* 596:583–589. [doi:10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)
2. Tunyasuvunakool K, Adler J, Wu Z, et al. (2021). Highly accurate protein structure prediction for the human proteome. *Nature* 596:590–596. [doi:10.1038/s41586-021-03828-1](https://doi.org/10.1038/s41586-021-03828-1)
3. Varadi M, Anyango S, Deshpande M, et al. (2022). AlphaFold Protein Structure Database: massively expanding the structural coverage of protein-sequence space. *Nucleic Acids Research* 50:D439–D444. [doi:10.1093/nar/gkab1061](https://doi.org/10.1093/nar/gkab1061)
