---
slug: nvidia-parabricks-gpu-ngs
title: "NVIDIA Parabricks: what a GPU actually changes in a variant-calling run"
description: "Parabricks replaces several standard short-read tools with GPU implementations that produce the same outputs. A short guide to what it covers, when the speed-up is worth it, and where the limits are."
tags: [gpu, pipelines, article]
authors: [vieomics]
image: ./imgs/nvidia-parabricks-gpu-ngs-cover.jpg
citations:
  - "https://docs.nvidia.com/clara/parabricks/latest/"
  - "https://doi.org/10.1101/gr.107524.110"
  - "https://doi.org/10.1038/nbt.4235"
---

:::info
Parabricks is a set of GPU implementations of standard short-read tools — alignment, duplicate marking, variant calling — designed to return the same results as their CPU counterparts. The gain is wall-clock time, not a different analysis. It helps most on cohorts, where the same pipeline runs hundreds of times.
:::

## What it replaces

The toolkit covers the expensive steps of a germline short-read workflow: BWA-MEM alignment, sorting and duplicate marking, base quality score recalibration, and HaplotypeCaller or DeepVariant for calling [1]. The commands are drop-in replacements inside the same Nextflow or shell workflow; the outputs are BAM, VCF and metrics in the usual formats.

That matters because the analysis does not change. A variant call is still produced by the same model; the GPU only executes it faster. Validation therefore compares output files, not methods.

## When the speed-up is worth it

- **Cohorts and repeated runs.** The fixed overhead of setting up a GPU node is amortised across samples.
- **Short-read data with a standard workflow.** Alignment and calling are where the time goes, and both are covered.
- **Deadlines.** A run that takes hours on CPU can finish inside a working session.

It is less useful when the bottleneck is not compute: large transfers, queueing, or a step that has no GPU implementation remain unchanged.

## The limits worth checking first

- **GPU memory.** Some configurations need more VRAM than the smallest cards provide; the tool falls back or fails rather than slowing down silently.
- **Tool coverage.** Long-read, assembly and specialised annotation steps are outside the set.
- **Validation.** "Same output" should be checked on your own data, with the same reference and intervals, before switching production runs.
- **Licence and containers.** The GPU build must be available in the container your workflow expects; version pinning matters as much as with CPU tools.

## On the platform

GPU instances run the same launch flow as CPU jobs, and containers get the GPU passed through automatically. A cohort run can therefore keep its Nextflow workflow and swap the container image and the instance type; the practical difference is the estimate and the time limit.

The trade-off is the same as any accelerator: the cheapest card may be slower per sample than a larger one, and a run that fits in one hour on CPU does not automatically need a GPU. Measure one representative sample first.

## On the platform

CPU and GPU runs use the same launch flow; the GPU pipeline itself is usually `nf-core/sarek`, which can be pointed at a GPU-enabled container for the alignment and calling steps ([nf-co.re/sarek](https://nf-co.re/sarek)).

:::info
**Comparing options?** Omicslab benchmarks and runs CPU and GPU variant-calling workflows on private data. [Contact us](/contact) to scope a comparison.
:::

## References

1. NVIDIA Clara Parabricks documentation — [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/latest/)
2. McKenna A, Hanna M, Banks E, et al. (2010). The Genome Analysis Toolkit. *Genome Research* 20:1297–1303. [doi:10.1101/gr.107524.110](https://doi.org/10.1101/gr.107524.110)
3. Poplin R, Chang PC, Alexander D, et al. (2018). A universal SNP and small-indel variant caller using deep neural networks. *Nature Biotechnology* 36:983–987. [doi:10.1038/nbt.4235](https://doi.org/10.1038/nbt.4235)
