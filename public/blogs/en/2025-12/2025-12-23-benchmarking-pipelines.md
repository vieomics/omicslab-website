---
slug: benchmarking-pipelines
title: "Benchmarking pipelines fairly: controls, replicates and the numbers people forget"
description: "Most pipeline comparisons are decided by the reference, the hardware and the cache rather than by the tools. A checklist for benchmarks that survive a second reviewer."
authors: [vieomics]
tags: [platform, benchmarking, article]
image: ./imgs/benchmarking-pipelines-cover.jpg
---

:::info
A benchmark is an experiment, and it inherits the obligations of one: a stated question, controls for the things that are not being compared, and enough replication to see the noise. Many pipeline comparisons we read are missing at least one of these, and the missing control is usually the one that would have changed the conclusion. This note describes the setup we use before publishing a number.
:::

## Start from the question

"Which pipeline is faster" is not answerable, because speed depends on data, hardware, reference and settings. "Which of these two variant callers produces more concordant calls at a fixed runtime on 30x human exomes, on this node type" is answerable, and the answer has a scope.

The question also decides the metric. If the goal is throughput on a cluster, wall time per sample matters. If the goal is the bill, cost per sample including storage. If the goal is accuracy, resource numbers are context rather than the result. Reporting one metric while claiming another is the most common defect we see.

## Hold the inputs constant

| Confounder | Effect on the result | Control |
|---|---|---|
| Reference build and annotation | Changes calls and runtime | Same FASTA and GTF, checksummed |
| Input data | Different coverage and quality | Same files, same read length |
| Hardware and node load | 2–5× wall-time swings | Same instance type, exclusive node |
| Cache state | First run pays for staging | Warm cache or report both |
| Thread and memory limits | Truncation looks like speed | Fix limits, report them |
| Tool version | Defaults move between releases | Pin image digests |

*Table 1 — Six confounders in pipeline benchmarks, their effect, and the control we apply.*

The hardware row deserves emphasis. Two runs on the same instance type can differ by a factor of two when one shares a node with another job. If exclusive nodes are not available, interleave the runs rather than running one pipeline after the other, so that contention affects both.

## Time is several numbers

Wall time is what users feel, and it is the least stable measure. CPU-hours capture parallel efficiency; peak resident memory decides which node the job can use at all; GPU memory does the same on accelerators; bytes read and written explain why a fast tool is slow on network storage.

We report wall time as a median with the full range across replicates, alongside CPU-hours and peak memory. A single run is not a measurement. Three is a minimum, and where the variance is large, more replicates are cheaper than an argument about which run to trust.

## Accuracy needs a truth set and a stated scope

Concordance with a truth set is the usual accuracy metric, and it is sensitive to the truth set's own choices: which regions are excluded, how difficult variants are handled, and whether indels are counted separately. A pipeline tuned on the same benchmark it is evaluated on will look better than it is, which is why holdout data or a second truth set matters.

Where no truth set exists, agreement between pipelines is not accuracy. It measures consistency, and two tools can agree while both being wrong in the same repetitive region.

## Report enough to be repeated

A benchmark that cannot be repeated is an anecdote. The minimum record is the workflow version or commit, container digests, the exact command line, the instance type, the dataset identifier and checksum, the reference bundle, and the number of replicates with the statistic used.

Standards from other fields are worth borrowing. MLPerf separates a closed division, where implementations must follow fixed rules, from an open division, where any method is allowed, and publishes the rules alongside the results. The same distinction helps in genomics: a comparison under fixed parameters answers a different question from a comparison where each tool is tuned by its author, and both are legitimate when labelled.

## On the platform

Runs on Omicslab record workflow version, image digests, instance profile and per-task resource peaks, so a comparison can be reconstructed from the run record rather than from notes. The same interface runs the CPU and GPU variants of a workflow on the same inputs, which is the comparison most teams ask for first.

:::info
**Running this in production?** Omicslab runs GPU and CPU pipelines with pinned versions and cost estimates. [Contact us](/contact) to discuss scope.
:::

## References

- Mangul et al. (2019), *Nature Communications* — [doi:10.1038/s41467-019-09406-4](https://doi.org/10.1038/s41467-019-09406-4)
- Weber et al. (2019), *Genome Biology* — [doi:10.1186/s13059-019-1738-8](https://doi.org/10.1186/s13059-019-1738-8)
- Mattson et al. (2020), *IEEE Micro* — [doi:10.1109/MM.2020.2974843](https://doi.org/10.1109/MM.2020.2974843)
- Hwang et al. (2015), *Scientific Reports* — [doi:10.1038/srep17875](https://doi.org/10.1038/srep17875)
- Ewels et al. (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
