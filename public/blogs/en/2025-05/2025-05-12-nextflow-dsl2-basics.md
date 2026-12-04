---
slug: nextflow-dsl2-basics
title: "Nextflow DSL2: modules, channels and processes"
description: "DSL2 lets a Nextflow pipeline be assembled from modules, processes and channels instead of one long script. This post covers the structure, the channel patterns we rely on and the failures we see most often."
tags: [nextflow, article]
authors: [vieomics]
image: ./imgs/nextflow-dsl2-basics-cover.jpg
---

:::info
Nextflow's DSL2 syntax lets a pipeline be written as a set of modules rather than a single script. A process wraps one command, a channel carries values between processes, and a workflow declares how they connect. The structure makes a pipeline easier to read and reuse, but it does not enforce sensible resource requests, pinned containers or input validation; those remain explicit choices.
:::

## Processes wrap one command

A process should run one tool or one bounded step. Its inputs and outputs are declared as channels, while directives such as `cpus`, `memory`, `container` and `publishDir` describe the task. Small processes are easier to test, and Nextflow can cache each one independently. When a single process runs three tools in sequence, a failure at the third discards the work of the first two, and the cache cannot be reused after a change to any of them.

## Channels carry the data flow

Channels are the edges of the graph. A value channel carries one item, such as a reference genome path; a queue channel carries one item per sample. Operators such as `map`, `join`, `groupTuple` and `collect` reshape them. Many failures that look like command errors are channel errors: a key mismatch in a `join` yields an empty channel, and an empty channel can make a process run zero times without failing the run. We inspect channel contents explicitly when a pipeline finishes suspiciously quickly.

## Modules and subworkflows

A module is a file with one process, included into a workflow with `include { FASTQC } from './modules/fastqc'`. A subworkflow groups several modules under a named step. nf-core maintains a large collection of modules and subworkflows with a common interface: a `meta` map, input files and a versions channel. Reusing them saves writing wrappers, but the pinned revision matters, because module interfaces change and an unpinned include can behave differently after an update.

## Configuration belongs outside the script

Settings that vary between a laptop and a cluster belong in `nextflow.config` profiles. Container, executor, queue and resource defaults can then change without editing process code. A `nextflow_schema.json` catches missing or malformed parameters before the first task starts. We still keep a parameters file for each run, because command-line flags are easy to lose and hard to quote in a methods section.

## What goes wrong in practice

Recurring problems include a process writing to a path that `publishDir` also manages, two processes sharing a tag and overwriting outputs, a container referenced as `latest`, and resource requests that do not match the tool. A process may ask for four CPUs while the tool uses one, or ask for too little memory and be killed by the executor. `-resume` helps only when inputs, script and container are unchanged, which is another reason to reference images by digest.

| Construct | Role | Common mistake |
|---|---|---|
| Process | One command with declared inputs, outputs and resources | Several tools in one script block |
| Channel | Carries values or files between processes | Assuming an empty input stops the run |
| Module | Reusable process file with a stable interface | Including a moving revision |
| Workflow | Declares connections and subworkflows | Hiding configuration inside the script |

*Table 1 — The four DSL2 constructs we use, and the mistake each one invites.*

## Practice

The pipeline has two processes and no tools on purpose: `COUNT_READS` declares a path input and a path output, `SUMMARY` receives the output channel. If that wiring is clear, replacing the trivial scripts with containerised tools is mechanical.

![Workflow: FASTQ into COUNT_READS, channel to SUMMARY, summary printed](./imgs/nextflow-workflow.svg)

*Figure — The pipe operator between processes is the DSL2 idea; the shell inside each process is incidental.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/nextflow-dsl2-example
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/reads.fastq
nextflow run main.nf --reads data/reads.fastq -with-trace results/trace.txt
```

Expected console output ends with:

```text
reads   300

[SUCCESS] completed=2 failed=0 cached=0
```

Run it a second time with `-resume` and Nextflow reports `cached=2`: both tasks are reused because the inputs and scripts did not change. That cache is what makes a pipeline restartable after a failure.

Full example: [nextflow-dsl2-example](https://github.com/vieomics/solutions/tree/main/nextflow-dsl2-example).

## On the platform

The [nf-core modules catalogue](https://nf-co.re/modules) is a useful reference for process interfaces, and the [nf-core pipeline collection](https://nf-co.re/pipelines) shows how modules are assembled into complete workflows. Omicslab runs nf-core and custom DSL2 pipelines as CPU or GPU jobs, with container images pinned for each run.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Di Tommaso P, Chatzou M, Floden EW, et al. Nextflow enables reproducible computational workflows. *Nat Biotechnol.* 2017;35(4):316–319. [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA, Peltzer A, Fillinger S, et al. The nf-core framework for community-curated bioinformatics pipelines. *Nat Biotechnol.* 2020;38(3):276–278. [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Nextflow documentation. DSL2 syntax. [nextflow.io/docs/latest/dsl2.html](https://www.nextflow.io/docs/latest/dsl2.html)
