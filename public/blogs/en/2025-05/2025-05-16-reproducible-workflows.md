---
slug: reproducible-workflows
title: "What makes a workflow reproducible in practice"
description: "Reproducibility depends on code, parameters, containers, reference data and the machine, not on the workflow language alone. This post covers the layers pinned and the checks run before calling a result reproducible."
tags: [nextflow, reproducibility, article]
authors: [vieomics]
image: ./imgs/reproducible-workflows-cover.jpg
---

:::info
Reproducibility means that another person, or the same person months later, can obtain the same result from the same inputs and a recorded environment. It is a property of the whole record — code, parameters, containers, reference data and the machine — not of the workflow language alone. A workflow manager helps, but it does not supply the record by itself.
:::

## Pin software below the version string

A tool version such as `1.21` is a label attached by a package or a container build. The image digest identifies the manifest whose layers actually ran. The workflow revision, the Nextflow version, the plugin versions and the container digest are pinned for every process. When a pipeline uses a tool compiled against a specific library, the container also records that library. The point is not to freeze everything forever, but to make a change visible and deliberate rather than silent.

## Record inputs and parameters

The samplesheet, the reference paths and the parameter file belong with the result. A command line is a poor record because it is easy to lose and hard to reproduce after a shell history is cleared. The resolved parameters, including defaults that were not typed, are stored with a checksum for each input file. If an input is a public dataset, the accession and the date it was retrieved are recorded, because public datasets are updated.

## Capture the environment

Nextflow writes a trace, a report and a timeline that record each task, its resources and its exit status. Those files are useful, but they do not capture the operating system, the container runtime, the scheduler or the GPU model. A short environment note is added to the run directory: host, kernel, runtime, scheduler partition and the relevant hardware. Numerical results can differ across GPUs and library versions, so a run that cannot be repeated on the same hardware is not yet a reproduced run.

## Reference data drift

Genome builds, annotation releases and databases change. A path such as `/refs/latest` is not a version. The accession, the release date and a checksum are recorded, and a copy of the reference used for the analysis is kept. When a database is updated quarterly, the result should state which quarter. This is often the part that fails years later, after the workflow and the containers are still available but the reference has moved.

## Test the rerun

The practical test is a clean directory, a fresh checkout, the recorded parameters and the pinned containers, with no cache from the original run. Output checksums and a few biological summary numbers are compared. Continuous integration and nf-test catch code changes before they reach a release; they do not prove that a result can be rebuilt, because CI usually runs on small fixtures. A release checklist that includes one full rerun is more convincing than a passing test suite alone.

## What reproducibility does not guarantee

A reproducible workflow can still be wrong. The same bias, the same mislabelled sample or the same inappropriate statistical test will reproduce faithfully. Reproducibility also does not guarantee portability: a workflow pinned to one scheduler or one GPU architecture may not run elsewhere without changes. Those are separate properties, and conflating them leads to claims that the record cannot support.

| Layer | How it is pinned | What fails without it |
|---|---|---|
| Code | Git revision and workflow release | A later commit changes the logic |
| Software | Container digest and tool version | A tag resolves to a different build |
| Parameters | Resolved params file and samplesheet checksum | Defaults or inputs differ silently |
| Reference | Accession, release date and checksum | The database moves under the analysis |
| Environment | Runtime, scheduler and hardware note | Results differ on another machine |

*Table 1 — The layers recorded for each run, and the failure each one prevents.*

## On the platform

nf-core pipelines publish a version manifest that lists the tools and containers used in a run, and the [nf-core pipeline pages](https://nf-co.re/pipelines) document the expected inputs and outputs. Omicslab records the same information for each job, together with the parameters and the image digests, so a result can be traced back to the software that produced it.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
- Di Tommaso P, Chatzou M, Floden EW, et al. Nextflow enables reproducible computational workflows. *Nat Biotechnol.* 2017;35(4):316–319. [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA, Peltzer A, Fillinger S, et al. The nf-core framework for community-curated bioinformatics pipelines. *Nat Biotechnol.* 2020;38(3):276–278. [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Wilkinson MD, Dumontier M, Aalbersberg IJ, et al. The FAIR Guiding Principles for scientific data management and stewardship. *Sci Data.* 2016;3:160018. [doi:10.1038/sdata.2016.18](https://doi.org/10.1038/sdata.2016.18)
- Kurtzer GM, Sochat V, Bauer MW. Singularity: Scientific containers for mobility of compute. *PLoS One.* 2017;12(5):e0177459. [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
