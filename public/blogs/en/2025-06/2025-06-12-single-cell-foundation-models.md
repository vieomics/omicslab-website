---
slug: single-cell-foundation-models
title: "Single-cell foundation models: promise and evaluation"
description: "Models pretrained on tens of millions of cells promise transfer across tissues, donors and tasks. This post covers what they learn, how they are evaluated, and why simple baselines remain difficult to beat."
tags: [single-cell, foundation-models, machine-learning, article]
authors: [vieomics]
image: ./imgs/single-cell-foundation-models-cover.jpg
---

:::info
Single-cell foundation models are transformers pretrained on large collections of expression profiles, then reused for annotation, integration, perturbation prediction or embedding. The premise is that a model which has seen tens of millions of cells has learned something general about transcriptional programmes. The evidence for that premise is more mixed than the name suggests, and the benchmarks that test it are still being argued over.
:::

## What is pretrained

The input is a cell-by-gene matrix, and the first design decision is how to turn a cell into a token sequence. Geneformer ranks genes by expression within each cell and encodes the ranking, which discards absolute levels. scGPT bins expression values per gene and models the sequence of genes and bins, which keeps some magnitude. scFoundation models gene expression directly with a read-depth-aware objective. All three are trained with a masked prediction objective, in the manner of masked language modelling.

The training corpora are assembled from public atlases and are measured in tens of millions of cells. Their composition — which tissues, which assays, which donors — determines what the model can plausibly transfer to.

## Tasks and claims

The published use cases fall into a few groups: cell-type annotation from embeddings, batch integration, prediction of gene expression under perturbation, and inference of gene regulatory relationships. Some papers report that fine-tuned models outperform task-specific methods; others report gains only in specific settings.

The distinction between zero-shot use and fine-tuning matters. A model that requires fine-tuning on labelled cells from the target tissue is a representation learner, not a general predictor, and its advantage over a well-chosen baseline has to be measured on that tissue.

## How evaluation can fail

Three problems recur. First, leakage: if the benchmark dataset or a near-duplicate was part of pretraining, the test measures memorisation. Public atlases are widely reused, so overlap is hard to exclude and is rarely reported in detail.

Second, the wrong baseline. Comparing against a weak baseline — raw counts with k-means, or an untuned autoencoder — makes any embedding look useful. PCA on highly variable genes and Harmony are strong, cheap baselines for clustering and integration, and they are the ones a new method should beat.

Third, the wrong split. Holding out cells from the same donors and batches measures interpolation. Holding out donors, tissues or batches measures transfer, which is what the claim is usually about.

## What the benchmarks found

Zero-shot evaluations have been unflattering. A 2025 study of several single-cell foundation models found that their embeddings did not outperform simple baselines such as PCA or Harmony on clustering, batch integration and cell-type classification tasks when used without fine-tuning. A separate 2025 analysis of perturbation prediction reported that deep models, including foundation models, did not outperform linear baselines on the prediction of gene expression changes.

Fine-tuned results are more competitive, and the original papers report gains on their chosen tasks. The reasonable reading is that these models are useful feature extractors in some settings, and that claims of general capability are not yet supported across tasks.

## A practical protocol

We treat a foundation model as one candidate representation among several. The comparison includes PCA on highly variable genes, a task-specific method, and the model with and without fine-tuning. Splits are by donor and batch. Pretraining overlap is checked against the model's published corpus, and the model version and checkpoint are recorded.

Where a downstream decision depends on the embedding — a cell-type label used in a clinical or commercial report, for example — the label is confirmed with marker expression rather than accepted from the model.

| Model | Pretraining scale, as reported | Input encoding | Typical use |
|---|---|---|---|
| Geneformer | ~30 million human cells | Ranked gene tokens | Network biology, in silico perturbation |
| scGPT | Tens of millions of human cells | Gene tokens with expression bins | Annotation, integration, perturbation |
| scFoundation | More than 50 million human cells | Gene expression with read-depth awareness | Expression enhancement, drug response |

*Table 1 — Three representative single-cell foundation models and their stated design choices.*

:::info
**Have your own data?** Omicslab runs annotation and model-based analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Theodoris CV, Xiao L, Chopra A, et al. (2023). Transfer learning enables predictions in network biology. *Nature*, 618, 616–624. [doi:10.1038/s41586-023-06139-9](https://doi.org/10.1038/s41586-023-06139-9)
- Cui H, Wang C, Maan H, et al. (2024). scGPT: toward building a foundation model for single-cell multi-omics using generative AI. *Nature Methods*, 21, 1470–1480. [doi:10.1038/s41592-024-02201-0](https://doi.org/10.1038/s41592-024-02201-0)
- Hao M, Gong J, Zeng X, et al. (2024). Large-scale foundation model on single-cell transcriptomics. *Nature Methods*, 21, 1481–1491. [doi:10.1038/s41592-024-02305-7](https://doi.org/10.1038/s41592-024-02305-7)
- Kedzierska KZ, Crawford L, Amini AP, et al. (2025). Zero-shot evaluation reveals limitations of single-cell foundation models. *Genome Biology*, 26, 101. [doi:10.1186/s13059-025-03574-x](https://doi.org/10.1186/s13059-025-03574-x)
- Ahlmann-Eltze C, Huber W, Anders S (2025). Deep-learning-based gene perturbation effect prediction does not yet outperform simple linear baselines. *Nature Methods*, 22, 1657–1661. [doi:10.1038/s41592-025-02772-6](https://doi.org/10.1038/s41592-025-02772-6)

- Cover image: [HeLa cells](https://commons.wikimedia.org/wiki/File:HeLa-II.jpg) — National Institutes of Health, Wikimedia Commons, Public domain
