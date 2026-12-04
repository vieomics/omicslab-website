---
slug: nf-test-pipelines
title: "Testing Nextflow pipelines with nf-test"
description: "nf-test runs a process, workflow or function with defined inputs and compares the result with an assertion or a stored snapshot. This post covers what the tests show, how we keep snapshots meaningful and where testing stops."
tags: [nextflow, reproducibility, article]
authors: [vieomics]
image: ./imgs/nf-test-pipelines-cover.jpg
---

:::info
nf-test is a testing framework for Nextflow pipelines. A test supplies inputs to a process, workflow or function and checks the result against an assertion or a stored snapshot. A passing test shows that behaviour has not changed since the snapshot was recorded; it does not show that the scientific result is correct.
:::

## What a test can check

A test can assert the exit status, the presence and names of output files, selected values inside those files, standard output and the contents of an output channel. Most nf-test tests use a snapshot: the framework records a hash or a serialised view of the result on the first run and compares later runs with it. Assertions are better for values that carry meaning, such as a variant count or a sample identifier. Snapshots are convenient for larger outputs, but only when someone reviews the diff.

## Testing a process in isolation

A process test supplies a channel, runs that process alone and checks what comes out. This is the cheapest level and the one that localises a failure: if the process test passes but the pipeline fails, the problem is usually in the wiring. Test fixtures should be small and committed with the code, not downloaded from a lab server. One tiny BAM or VCF is enough to exercise most branches, and it keeps the test fast enough to run on every change.

## Testing a workflow

A workflow test runs the complete graph with a reduced input set. It catches missing connections, parameters that never reach a process, and outputs that are published under the wrong name. Stub sections let a workflow test skip the expensive tools and check the logic around them. These tests are slower than process tests, so we tag them separately and run the full set before a release rather than on every save.

## Snapshots are a contract

`--update-snapshot` rewrites the reference. That is appropriate when a change is intended and understood; it is not appropriate as a way to make a failing build green. We read the diff before updating, and we avoid snapshots that include timestamps, temporary paths or tool banners, because those change for reasons unrelated to the result. When a snapshot contains a table, asserting a few stable columns is often more informative than storing the whole file.

## What to test, and what not to

Useful tests cover an empty samplesheet, a single sample, several samples, an optional input that is absent, a malformed row, and the versions channel that reports every tool. A test that a pipeline fails cleanly on bad input is as valuable as a test that it succeeds on good input. What tests do not replace is validation on real data: a pipeline can be wired correctly and still produce a biased result because a reference, a parameter or an assumption is wrong.

## Running tests before release

Tests belong in continuous integration, in the same repository as the pipeline. A typical sequence is fast process tests on each pull request, workflow tests on the main branch, and one end-to-end run on a small public dataset before tagging a release. Container availability matters: a test that cannot pull its image is an infrastructure failure, not a code failure, and should be reported as such.

| Test level | What it catches | Typical runtime |
|---|---|---|
| Process | Broken command, wrong output name, changed file content | Seconds to a few minutes |
| Workflow | Missing connection, parameter not passed, wrong publish path | Minutes |
| End to end | Integration with real tools and reference data | Tens of minutes or more |

*Table 1 — Three levels of testing, the failures each one surfaces and what it costs to run.*

## On the platform

Many [nf-core pipelines](https://nf-co.re/pipelines) ship nf-test suites alongside the workflow code, which makes them a practical reference for test structure and fixture size. Omicslab runs the pipeline's tests before promoting a new version, then runs the same version on the customer's data with pinned containers.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Forer L, Schönherr S. Improving the reliability, quality, and maintainability of bioinformatics pipelines with nf-test. *GigaScience.* 2025;14:giaf130. [doi:10.1093/gigascience/giaf130](https://doi.org/10.1093/gigascience/giaf130)
- Di Tommaso P, Chatzou M, Floden EW, et al. Nextflow enables reproducible computational workflows. *Nat Biotechnol.* 2017;35(4):316–319. [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA, Peltzer A, Fillinger S, et al. The nf-core framework for community-curated bioinformatics pipelines. *Nat Biotechnol.* 2020;38(3):276–278. [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Wratten L, Wilm A, Göke J. Reproducible, scalable, and shareable analysis pipelines with bioinformatics workflow managers. *Nat Methods.* 2021;18(10):1161–1168. [doi:10.1038/s41592-021-01254-9](https://doi.org/10.1038/s41592-021-01254-9)
