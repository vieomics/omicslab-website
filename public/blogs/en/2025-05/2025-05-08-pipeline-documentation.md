---
slug: pipeline-documentation
title: "Documenting a pipeline so someone can rerun it"
description: "Pipeline documentation often describes how to run the software but not how to reproduce a specific result. This post separates the documents a pipeline needs — user guide, run record, decision log — and what each one has to contain."
tags: [bioinformatics, documentation, article]
authors: [vieomics]
image: ./imgs/pipeline-documentation-cover.jpg
---

:::info
A pipeline can be documented and still be unrepeatable. A README that describes installation and a few parameters answers "how do I start this?", but a rerun months later also needs the exact inputs, the parameter values actually used, the software versions that ran, and the reasons behind the choices. In our experience the useful move is to treat documentation as several documents with different audiences, rather than one long text that tries to serve everyone and serves no one fully.
:::

## Separate the user guide from the run record

The user guide lives with the pipeline code and changes when the pipeline changes. The run record lives with the results and changes with every execution. Mixing them — recording run parameters in the README, or installation instructions in a results folder — produces documents that are simultaneously stale and cluttered. A simple split has worked in our tests: the repository carries the guide and the parameter schema, and every run directory carries the record of what actually happened, including the resolved parameters rather than the values typed on the command line.

## Write the rerun contract first

The shortest useful document for a pipeline is a rerun contract: given these inputs, with these parameter files, at these versions, the outputs are these, and they can be compared this way. Writing it before writing the rest of the documentation forces the questions that matter — can someone obtain the reference data in the same state? are input file checksums recorded? is there a small test dataset that exercises the whole path? The Turing Way's chapter on reproducible environments describes the same requirement from the environment side; the contract extends it to the data and the expected outputs.

## Manifests and logs beat memory

Nextflow-style runs already produce most of a run record as a by-product: a trace of tasks, a report, a timeline, and software versions. Keeping those artefacts next to the results, together with a note on the machine that ran them, costs little at run time and is the difference between a rerun that can be checked and one that can only be asserted. The nf-core framework publishes a version manifest listing tools and containers used in a run; the same idea applies to pipelines of any size, and the manifest should state which reference build was used, since reference data drifts even when the code is pinned.

## Document decisions, not only steps

Commands can be read from the code; the reasoning cannot. Why a filter threshold was set at its value, why a tool version is held back, why a step is skipped for certain sample types — these belong in a short decision log or in comments at the step itself. Lee's rules for documenting scientific software make the same point in general terms: document the purpose and the assumptions, not only the usage. Without the reasoning, the next maintainer faces a choice between keeping an unexplained step and removing it to see what happens, and both are risky.

## Test the documentation against reality

Documentation drifts, and the drift is invisible until someone follows the document and fails. The check is cheap: on a clean checkout, follow the quick-start exactly as written. If a command in the README needs an environment variable the document never mentions, or the documented parameter name no longer matches the schema, the test catches it. Where a team can afford it, running that check in continuous integration keeps the guide honest by default rather than by vigilance.

| Document | Audience | Typical content |
|---|---|---|
| Quick start | New users | Install, small test data, one command |
| Parameter guide | Users | Each parameter, defaults, effects |
| Rerun contract | Reproducers | Inputs, checksums, versions, expected outputs |
| Run record | Auditors | Manifest, trace, environment note |
| Decision log | Maintainers | Why each choice was made and when |

*Table 1 — The documents a pipeline tends to need, who reads them, and what each contains.*

:::info
**Building a team workflow?** Omicslab runs and documents pipelines for private projects. [Contact us](/contact) to discuss scope.
:::

## References

- The Turing Way Community. The Turing Way: A handbook for reproducible, ethical and collaborative research. 2022. [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Lee BD. Ten Simple Rules for Documenting Scientific Software. *PLoS Comput Biol.* 2018;14(12):e1006561. [doi:10.1371/journal.pcbi.1006561](https://doi.org/10.1371/journal.pcbi.1006561)
- Ewels PA, Peltzer A, Fillinger S, et al. The nf-core framework for community-curated bioinformatics pipelines. *Nat Biotechnol.* 2020;38(3):276–278. [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
