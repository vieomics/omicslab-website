---
slug: slurm-deep-dive
title: "Slurm from the user side: from one FastQC job to a shared cluster"
description: "One FastQC run is a command; a hundred runs for several people on machines of different sizes is a scheduling problem. This post starts from a 2-CPU, 4-GB FastQC job, runs four at once on a workstation, and then shows what Slurm adds: resource contracts, queues, arrays, QoS and fair share."
tags: [nextflow, HPC, article]
authors: [vieomics]
image: ./imgs/slurm-deep-dive-cover.jpg
---

:::info
Running FastQC on one file is a command. Running it on a thousand files, for several people, on machines of different sizes, is a scheduling problem. Slurm is the layer that turns "run this tool" into "reserve these resources, wait for capacity, and account for what was used". The example below starts with one small job and scales it until the scheduler becomes necessary.
:::

## One sample, one command

A single FastQC run is small. It reads one FASTQ file and writes an HTML report and a zip archive:

```bash
fastqc -o qc sample_R1.fastq.gz
```

For the rest of this post the job is requested with **2 CPUs and 4 GB of memory**. That is more than a single FastQC file needs — the tool processes one file per thread, and one file uses one core — but the headroom is deliberate: it leaves room for decompression, the Java runtime and a larger-than-expected file, and it makes the arithmetic below simple.

MultiQC is smaller again: it reads the FastQC outputs and produces one summary report, with **1 CPU and 2 GB** being a comfortable request.

## Four samples at once on one machine

Four samples do not need a cluster. A workstation with 8 CPUs and 16 GB can run four FastQC jobs concurrently, two CPUs and 4 GB each:

```bash
printf '%s\n' samples/*.fastq.gz | xargs -n1 -P4 fastqc -o qc
```

`-P4` keeps four processes running. On this machine the arithmetic fits exactly: 4 × 2 CPUs = 8 CPUs, 4 × 4 GB = 16 GB. Nothing is queued, because nothing is shared. The person at the keyboard is the scheduler.

## Where the workstation stops

The same approach breaks in five predictable places.

**More samples than cores.** At 2 CPUs per job, 100 samples need 200 CPUs to run at once. The workstation has 8, so samples run in waves, and someone has to decide the order and keep track of what finished.

**More than one user.** Four people submitting to the same 8-CPU machine compete for the same cores. Without a queue, the operating system decides, and it decides badly: every process gets a slice, every job slows down, and the largest job finishes last.

**Machines of different sizes.** One job needs 4 GB, another 64 GB. On a single workstation the large job either waits for the small ones to free memory or forces them to swap.

**Long jobs and failures.** A run that exceeds the memory limit is killed by the kernel, often after hours. A run that hangs holds a core indefinitely. Restarting by hand does not scale.

**Accounting.** After a week, the questions are which samples ran, how long each took, how much memory it used, and which job failed at 3 a.m. A shell loop does not answer them.

This is the point at which a scheduler earns its place. Slurm is not making FastQC faster; it is deciding who runs what, where, when, and with how much.

![Diagram comparing four FastQC jobs on a laptop with the same jobs scheduled on a Slurm cluster](./imgs/slurm-laptop-vs-cluster.png)

*Figure 1 — The same four FastQC jobs on a workstation and on a Slurm cluster. On the workstation the FASTQ files, the four FastQC processes, the results and MultiQC all sit on one machine, and the operator decides the order. On the cluster the login node only submits the script; the scheduler allocates four array tasks to compute nodes, which read the FASTQ files from shared storage and write the QC output back to it; MultiQC starts after the array finishes. Same total request, different ownership of the queue. Diagram: Omicslab.*

## The same FastQC job as a Slurm job

The single command becomes a batch script with a resource header. The header is the part that matters: it states what the job needs before it starts, rather than discovering it while it runs.

```bash
#!/bin/bash
#SBATCH --job-name=fastqc
#SBATCH --array=1-4
#SBATCH --cpus-per-task=2
#SBATCH --mem=4G
#SBATCH --time=00:30:00
#SBATCH --output=logs/fastqc_%A_%a.out

sample=$(sed -n "${SLURM_ARRAY_TASK_ID}p" samples.txt)
fastqc -o qc "$sample"
```

`--array=1-4` submits four tasks from one script. Each task gets its own `SLURM_ARRAY_TASK_ID`, so it picks a different line from `samples.txt`; `%A_%a` in the output name keeps the job ID and the task ID apart. Each task requests 2 CPUs and 4 GB, so the four together request 8 CPUs and 16 GB — the same arithmetic as the workstation, except that the scheduler now knows the total in advance.

If the partition has a node with 8 free CPUs, all four run together. If it does not, they wait, and the queue shows why. That is the difference from `xargs`: the machine is no longer oversubscribed by accident.

![Diagram: shared storage on top, four workers below each running one array task on its own sample and writing QC output back to the NAS](./imgs/slurm-storage-workers.png)

*Figure 2 — The same array on a cluster. Four tasks run on four workers; each worker mounts the same home, NAS and cloud paths, reads its own FASTQ file from shared storage and writes `qc/sample_N/` back to the same NAS. The login node only submits the script and never holds the data. MultiQC starts after the array completes and reads the four `qc/` directories from the NAS. Diagram: Omicslab.*

MultiQC runs after the array finishes, with a dependency rather than a sleep:

```bash
jid=$(sbatch --parsable fastqc.sbatch)
sbatch --dependency=afterok:$jid --cpus-per-task=1 --mem=2G \
  --wrap "multiqc qc -o qc"
```

## The request is a contract

`sbatch` reserves what is asked for, not what the job uses. `--cpus-per-task` sets CPUs per task, `--mem` sets memory per node by default (per task under an array), `--gres=gpu:1` asks for a GPU, and `--time` sets a wall-clock limit.

A job that reserves 64 GB and uses 8 GB holds the full amount until it ends, delaying itself and everything behind it. A job that reserves too little is killed, often after hours of work. `seff <jobid>` after completion reports CPU and memory efficiency, which is the most direct way to correct the next request. For the FastQC example, a job that consistently shows 10% memory efficiency should ask for less next time.

## Partitions are separate queues

A partition is a group of nodes with its own rules: node types, time limits, access list and often a priority. `sinfo` shows the partitions available, their state and their time limit. Two partitions may share hardware but serve different purposes, such as short interactive work and long batch work. Choosing a partition by the shortest current queue is a common mistake; the limits and the node type matter more than the number of jobs visible at one moment.

## QoS caps and priority

A quality of service sets limits such as maximum jobs per user, maximum CPUs or a shorter time limit, and it can change the priority factor. Many sites provide a short QoS for test jobs and a normal one for production. Exceeding a QoS limit keeps a job pending with a reason such as `QOSMaxJobsPerUser`, even when nodes are free. The QoS is part of the request, not an optional label, and it belongs in the pipeline profile.

## Fair share is about the account

Fair share compares an account's recent usage with its allocated shares. Heavy use lowers the priority of later jobs; a period of inactivity lets the usage decay and the priority recover. The unit is usually the account or project, not the individual, so one user's large array can slow other jobs submitted under the same account. `sshare` shows shares, usage and the fair-share factor; `sacct` shows what was actually consumed.

## Reading the queue

`squeue -u $USER` gives the state and the reason. `squeue --start` gives an estimate when the scheduler can produce one, and `sprio -l` breaks the priority into age, fair share, job size, partition and QoS. Common reasons are `Priority`, `Resources`, `PartitionTimeLimit` and the QoS limits. A job repeatedly killed at the time limit is not a scheduler problem; it is a request that does not match the workload.

| Term | Meaning | Practical effect |
|---|---|---|
| Partition | A queue with defined nodes and limits | Determines which hardware and time limit apply |
| QoS | A set of caps and priority adjustments | Can keep a job pending even when nodes are idle |
| Fair share | Priority based on recent account usage | Heavy recent use lowers the next job's priority |
| Array | One submission, many tasks | Runs the same tool over many samples without one script per sample |
| TRES | Trackable resources such as CPU, memory, GPU | What the scheduler accounts for and limits |

*Table 1 — The Slurm terms that explain most pending jobs, and what each one changes.*

## Practices that shorten the wait

Test with a small job on a short QoS before submitting a large array. Use job arrays for samples rather than one job per sample, and checkpoint long-running tools so a restart does not begin from zero. Write outputs to a scratch filesystem and copy the final results back. Avoid heavy commands on the login node, and make jobs idempotent if requeue is enabled. These are user-side habits; they do not change the scheduler, but they change how much of it is needed.

## On the platform

nf-core publishes institutional configuration profiles, including Slurm settings, in its [config collection](https://nf-co.re/configs). These profiles show how executor, queue, memory and time limits are expressed for a site. Omicslab runs pipelines on managed CPU and GPU capacity, so the same Nextflow workflow can move between a local Slurm cluster and the platform with the resource section kept explicit.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Andrews S. FastQC: a quality control tool for high throughput sequence data. 2010. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)
- Ewels P, Magnusson M, Lundin S, Käller M. MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics.* 2016;32(19):3047–3048. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Yoo AB, Jette MA, Grondona M. SLURM: Simple Linux Utility for Resource Management. In: *Job Scheduling Strategies for Parallel Processing.* Lecture Notes in Computer Science, vol 2862. 2003:44–60. [doi:10.1007/10968987_3](https://doi.org/10.1007/10968987_3)
- SchedMD. Slurm Workload Manager documentation. [slurm.schedmd.com/documentation.html](https://slurm.schedmd.com/documentation.html)
- SchedMD. `sbatch` manual page. [slurm.schedmd.com/sbatch.html](https://slurm.schedmd.com/sbatch.html)
- SchedMD. Resource limits and fair share. [slurm.schedmd.com/resource_limits.html](https://slurm.schedmd.com/resource_limits.html)
