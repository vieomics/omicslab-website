---
slug: slurm-deep-dive
title: "Slurm from the user side: partitions, QoS and fair share"
description: "A pending Slurm job is the result of the resources it requests, the partition it targets, its QoS and the account's recent usage. This post explains those four signals and the commands that show them."
tags: [nextflow, slurm, article]
authors: [vieomics]
image: ./imgs/slurm-deep-dive-cover.jpg
---

:::info
Slurm decides when a job starts from the resources it requests, the partition it targets, its quality of service and the account's recent usage. A job that sits in `PENDING` is usually waiting for a combination of these, not for the scheduler to notice it. Reading the queue with that in mind turns a frustrating wait into a resource question.
:::

## Partitions are separate queues

A partition is a group of nodes with its own rules: node types, time limits, access list and often a priority. `sinfo` shows the partitions available to you, their state and their time limit. Two partitions may share hardware but serve different purposes, such as short interactive work and long batch work. Choosing a partition by the shortest current queue is a common mistake; the limits and the node type matter more than the number of jobs visible at one moment.

## Resource requests are a contract

`sbatch` reserves what you ask for, not what the job uses. `--cpus-per-task` sets CPUs per task, `--mem` sets memory per node by default, `--gres=gpu:1` asks for a GPU, and `--time` sets a wall-clock limit. A job that requests 64 GB and uses 8 GB holds the full amount until it ends, delaying itself and the jobs behind it. A job that requests too little is killed, often after hours of work. `seff` after completion shows memory and CPU efficiency, which is the most direct way to correct the next request.

## QoS caps and priority

A quality of service sets limits such as maximum jobs per user, maximum CPUs or a shorter time limit, and it can change the priority factor. Many sites provide a short QoS for test jobs and a normal one for production. Exceeding a QoS limit keeps a job pending with a reason such as `QOSMaxJobsPerUser`, even when nodes are free. The QoS is therefore part of the request, not an optional label, and it should be written into the pipeline profile.

## Fair share is about the account

Fair share compares an account's recent usage with its allocated shares. Heavy use lowers the priority of later jobs; a period of inactivity lets the usage decay and the priority recover. The unit is usually the account or project, not the individual, so one user's large array can slow other jobs submitted under the same account. `sshare` shows shares, usage and the fair-share factor; `sacct` shows what was actually consumed.

## Reading the queue

`squeue -u $USER` gives the state and the reason. `squeue --start` gives an estimate when the scheduler can produce one, and `sprio -l` breaks the priority into age, fair share, job size, partition and QoS. Common reasons are `Priority`, `Resources`, `PartitionTimeLimit` and the QoS limits. A job that is repeatedly killed at the time limit is not a scheduler problem; it is a request that does not match the workload.

## Practices that shorten the wait

Test with a small job on a short QoS before submitting a large array. Use job arrays for samples rather than one job per sample, and checkpoint long-running tools so a restart does not begin from zero. Write outputs to a scratch filesystem and copy the final results back. Avoid running heavy commands on the login node, and make jobs idempotent if you use requeue. These are user-side habits; they do not change the scheduler, but they change how much of it you need.

| Term | Meaning | Practical effect |
|---|---|---|
| Partition | A queue with defined nodes and limits | Determines which hardware and time limit apply |
| QoS | A set of caps and priority adjustments | Can keep a job pending even when nodes are idle |
| Fair share | Priority based on recent account usage | Heavy recent use lowers the next job's priority |
| TRES | Trackable resources such as CPU, memory, GPU | What the scheduler accounts for and limits |

*Table 1 — The Slurm terms that explain most pending jobs, and what each one changes.*

## On the platform

nf-core publishes institutional configuration profiles, including Slurm settings, in its [config collection](https://nf-co.re/configs). These profiles show how executor, queue, memory and time limits are expressed for a site. Omicslab runs pipelines on managed CPU and GPU capacity, so the same Nextflow workflow can move between a local Slurm cluster and the platform with the resource section kept explicit.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Yoo AB, Jette MA, Grondona M. SLURM: Simple Linux Utility for Resource Management. In: *Job Scheduling Strategies for Parallel Processing.* Lecture Notes in Computer Science, vol 2862. 2003:44–60. [doi:10.1007/10968987_3](https://doi.org/10.1007/10968987_3)
- SchedMD. Slurm Workload Manager documentation. [slurm.schedmd.com/documentation.html](https://slurm.schedmd.com/documentation.html)
- SchedMD. `sbatch` manual page. [slurm.schedmd.com/sbatch.html](https://slurm.schedmd.com/sbatch.html)
- SchedMD. Resource limits and fair share. [slurm.schedmd.com/resource_limits.html](https://slurm.schedmd.com/resource_limits.html)
