---
slug: cost-control-cloud-jobs
title: "Controlling cloud cost for analysis jobs: where the budget actually goes"
description: "Compute is rarely the whole bill. A look at the cost drivers in cloud genomics — idle orchestration, storage class, egress and retries — and the controls that changed them in these runs."
authors: [vieomics]
tags: [platform, HPC, article]
image: ./imgs/cost-control-cloud-jobs-cover.jpg
---

:::info
Cloud bills for analysis jobs are dominated by a few line items that are easy to overlook when the focus is on instance types. In the projects analysed here, compute was usually the largest single item, but storage class, data transfer and idle orchestration together accounted for a share large enough to change decisions. This note describes what is measured and which controls moved the number.
:::

## Cost follows the shape of the job

A pipeline that runs for six hours on one large instance and a pipeline that runs for two hours on a large instance with twenty small workers can carry similar compute cost and very different storage and orchestration cost. Before optimising anything, it helps to know the shape: how many tasks, how long each takes, how much intermediate data each writes, and how much of the run is spent waiting.

Task length matters more than most people expect. Thousands of short tasks carry scheduling overhead per task, and each one may pull an image, stage inputs and write outputs. The same work batched into fewer, longer tasks often costs less even when wall time is unchanged.

## The quiet line items

| Cost driver | How it behaves | Control used |
|---|---|---|
| Compute | Billed per second or minute while running | Right-size after measuring peak memory |
| Orchestration | Head node or coordinator runs continuously | Stop the environment between projects |
| Storage | Billed per GB-month, by class | Lifecycle rules; delete intermediates on success |
| Egress | Charged when data leaves a region or provider | Keep analysis beside the data |
| Retries | Failed tasks pay twice | Fix flaky steps; cap retries |

*Table 1 — Five cost drivers in cloud analysis, their behaviour, and the control applied to each.*

Storage is the item that grows without a decision. Alignment intermediates are large, and a pipeline that keeps every BAM "just in case" pays for them monthly. A rule is set per pipeline: which outputs are deliverables, which are cached for resume, and which are deleted when a run succeeds. Deliverables move to a cheaper class once the project closes.

Egress is the item that surprises people. Reading a public dataset into a region is often free or cheap; pulling results out, or moving between providers, is not. Placing compute in the same region as the input data removes most of this cost and much of the transfer time.

## Right-sizing beats discount hunting

Spot and preemptible capacity is substantially cheaper than on-demand, and for batch work that can restart it is the first lever most teams reach for. It works when the workflow can tolerate interruption: Nextflow can retry a failed task, and a pipeline with short tasks loses little when a node is reclaimed.

The discount is smaller than it looks if instances are oversized. A task that needs 8 GB and 4 cores on a 64-core machine is not a bargain at any discount. Sizing is done from observed peaks, with the memory high-water mark recorded per task, and a modest margin is accepted as cheaper than a retry.

## Watch the tail, not the average

Cost per sample is the number reported, and it hides a distribution. A few samples with unusually large inputs, a reference that triggers re-download, or a step that fails twice can dominate the month. Instrumenting per-task cost, not only per-run cost, is what made these outliers visible.

Idle environments are the other tail. An orchestration node left running over a weekend costs more than a small pipeline, and nobody notices because it is not attached to a job.

## On the platform

Omicslab estimates cost before a run and reports consumption per job afterwards, using recorded resource peaks rather than requested limits. Prepaid storage cycles and a single retention window make the storage side of the bill predictable, which is the part that most often drifts.

:::info
**Running this in production?** Omicslab runs GPU and CPU pipelines with pinned versions and cost estimates. [Contact us](/contact) to discuss scope.
:::

## References

- Armbrust et al. (2010), *Communications of the ACM* — [doi:10.1145/1721654.1721672](https://doi.org/10.1145/1721654.1721672)
- Di Tommaso et al. (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- AWS EC2 Spot Instances documentation — [docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)
- Google Cloud Spot VMs documentation — [cloud.google.com/compute/docs/instances/spot](https://cloud.google.com/compute/docs/instances/spot)
