---
slug: protein-language-models
title: "Protein language models for sequence analysis: embeddings, ESM-2 and the limits of transfer"
description: "What protein language models learn from sequence databases, how ESM-2 embeddings and ESMFold predictions are used in practice, and where the approach still depends on homology."
authors: [vieomics]
tags: [protein-language-models, machine-learning, protein-structure, article]
image: ./imgs/protein-language-models-cover.jpg
---

:::info
Protein language models treat amino acid sequences as text and learn representations from large sequence databases without labels. The resulting embeddings are useful for function annotation, variant screening and structure prediction, and can be applied to proteins with no close homologue in a reference alignment. They are also easy to over-trust, because what the model knows is bounded by the sequences it has seen.
:::

## Sequences as a language

A protein is a string over twenty letters, and a language model learns which strings look plausible. Training on hundreds of millions of sequences — UniProt, MGnify and similar resources — produces a vector for each residue, and a masked-token objective forces the model to use context, much as masked language modelling does for text.

The difference from a multiple sequence alignment is practical: at inference time the model does not need to assemble homologues for the query, because information about conserved positions has been compressed into weights.

## What embeddings are good for

| Representation | Captures | Typical use |
|---|---|---|
| One-hot sequence | Residue identity | Baseline models |
| PLM embedding | Evolutionary and structural context | Function and variant prediction |
| MSA profile | Family-specific conservation | Structure and phylogeny |

*Table 1 — Three representations of a protein sequence and what each captures.*

Embeddings transfer well to tasks with few labels: a linear probe or small classifier on frozen representations often performs respectably for annotation. Variant effect prediction is harder, and benchmarks built from deep mutational scanning show that performance varies substantially between models and between assays.

## ESM-2 and ESMFold

ESM-2 is a family of transformer models scaled to 15 billion parameters. ESMFold uses the representations of a 3B-parameter ESM-2 to predict structure without an MSA, trading some accuracy for speed and independence from database search. For proteins with deep alignments, AlphaFold2 remains more accurate; for metagenomic or orphan sequences, the difference is smaller.

## Limits worth stating

- **Novel folds.** If nothing similar exists in the training data, the representation carries little information about structure.
- **Long sequences and complexes.** Context windows and memory still constrain what can be modelled in one pass.
- **Benchmarks.** A good score on one assay does not transfer automatically to another family or measurement.

A language-model score is best treated as a hypothesis generator; experimental validation remains the evidence.

## On the platform

`nf-core/proteinfold` runs AlphaFold2, ColabFold and ESMFold from a FASTA input, which makes the comparison between alignment-based and language-model predictions straightforward on the same sequences. The pipeline is documented at [nf-co.re/proteinfold](https://nf-co.re/proteinfold).

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Rives et al. (2021), *PNAS* — [doi:10.1073/pnas.2016239118](https://doi.org/10.1073/pnas.2016239118)
- Lin et al. (2023), *Science* — [doi:10.1126/science.ade2574](https://doi.org/10.1126/science.ade2574)
- Jumper et al. (2021), *Nature* — [doi:10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)
- Elnaggar et al. (2022), *IEEE TPAMI* — [doi:10.1109/TPAMI.2021.3095381](https://doi.org/10.1109/TPAMI.2021.3095381)
- `nf-core/proteinfold` — [nf-co.re/proteinfold](https://nf-co.re/proteinfold)
