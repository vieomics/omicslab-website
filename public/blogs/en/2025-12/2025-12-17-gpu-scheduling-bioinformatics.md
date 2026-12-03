---
slug: gpu-scheduling-bioinformatics
title: "Scheduling GPU jobs for bioinformatics: queues, memory and idle accelerators"
description: "How GPU jobs differ from CPU jobs in a shared queue: requesting the right slice, avoiding out-of-memory failures, and measuring whether the accelerator is actually earning its cost."
authors: [vieomics]
tags: [platform, gpu-computing, article]
image: ./imgs/gpu-scheduling-bioinformatics-cover.jpg
---

:::info
A GPU is a single, expensive unit of allocation, and most bioinformatics workloads use it in bursts: alignment, variant calling, basecalling, structure prediction. Scheduling is therefore less about fairness between users than about keeping the device from sitting idle between short tasks. This note sets out the decisions that mattered in queues we have run: what to request, how to size memory, and which numbers indicate that the accelerator is paying for itself.
:::

## Why GPU jobs schedule differently

A CPU job can be packed onto a core and share a node with dozens of others. A GPU job either receives the device or waits, and the waiting job reserves nothing while it sits in the queue. That asymmetry shapes everything else: the cost of a poor fit is not a slower job but an idle device, and idle devices are billed whether or not they compute.

The practical consequence is that GPU queues reward short, well-sized jobs. Long jobs that hold a device while reading from network storage block other work; several short jobs with the same total runtime often finish sooner and leave less idle time.

## Requesting the right resource

Most sites expose GPUs through Slurm's generic resource mechanism, with a partition reserved for accelerator work. A request for one GPU is a request for the whole device unless the site has enabled partitioning. On A100 and H100 hardware, multi-instance GPU profiles allow a job to take a fraction of the device, which is useful for tools that cannot use a full card.

| Workload | Dominant constraint | Scheduling note |
|---|---|---|
| Short-read alignment (GPU-enabled) | Device memory and input I/O | One GPU per sample; stage FASTQ locally |
| Variant calling | Device memory, then wall time | Check documented memory per genome build |
| Basecalling | Sustained throughput | Keep the device busy; batch flowcells |
| Structure prediction | Memory per model | Serialise long jobs; avoid oversubscription |

*Table 1 — Four GPU workloads, the resource that limits them, and how we queue each one.*

Two requests are easy to get wrong. Asking for more GPUs than a tool can use produces no speed-up and removes capacity from others. Asking for too little memory produces an out-of-memory failure minutes into a run, which is worse than waiting, because the queue slot is consumed and the work is lost.

## Memory is the binding constraint

Vendor documentation for GPU genomics tools lists memory requirements per tool, and those numbers depend on genome size, read length and the reference used. In our experience the failures cluster at the two extremes: whole-genome inputs on a card sized for exomes, and many small jobs scheduled together so that host memory, not device memory, becomes the limit.

A short calibration run on a representative sample is cheaper than discovering the limit in production. Once the peak is known, request a margin of roughly twenty per cent rather than the next card size up, which otherwise strands capacity.

## Keeping the device busy

Accelerators lose most of their advantage in the gaps. Three measures helped us: cap wall time on the GPU partition so a stuck job cannot hold a device for a day, enable backfill so short jobs fill reservation windows, and separate interactive work from batch work so a notebook session does not occupy a card that a pipeline needs.

Version compatibility belongs in the same conversation. A GPU tool is tied to a CUDA version, a driver version and often a specific container image. Pinning the image is part of scheduling, not an afterthought, because a mid-week driver upgrade can invalidate a queue that worked on Monday.

## What we measure

We track device utilisation during the job, queue wait, wall time and cost per sample. Utilisation is the honest metric: a job that runs for an hour at fifteen per cent utilisation would usually have been faster on CPU once queue time is included. Cost per sample is the one that survives budget review.

## On the platform

Omicslab runs GPU and CPU pipelines behind the same interface, with the container image and tool versions recorded per run. The pipeline catalogue includes nf-core workflows that support GPU execution, and each run reports the resources it consumed, which makes it possible to compare an accelerated run against a CPU baseline on the same data.

:::info
**Running this in production?** Omicslab runs GPU and CPU pipelines with pinned versions and cost estimates. [Contact us](/contact) to discuss scope.
:::

## References

- Di Tommaso et al. (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels et al. (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- NVIDIA Clara Parabricks documentation — [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/)
- Slurm resource management documentation — [slurm.schedmd.com/gres.html](https://slurm.schedmd.com/gres.html)
