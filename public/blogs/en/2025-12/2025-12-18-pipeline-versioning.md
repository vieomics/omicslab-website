---
slug: pipeline-versioning
title: "Versioning analysis pipelines in production: what to pin and what to leave open"
description: "A practical account of the three things that change under a running pipeline — workflow code, container images and reference data — and how to pin each one without freezing improvement."
authors: [vieomics]
tags: [platform, reproducibility, article]
image: ./imgs/pipeline-versioning-cover.jpg
---

:::info
A pipeline is not one artefact. It is workflow code, a set of container images, reference data, resource settings and parameters, and any of them can change between two runs that look identical from the outside. Most reproducibility failures we have seen come from this gap rather than from a missing script. This note describes what we pin, where we accept drift, and how a run from last year can still be reproduced today.
:::

## Three things change under a pipeline

Workflow code is the visible layer: a Nextflow or Snakemake definition, its modules and configuration. Container images are the software environment, and they change whenever an upstream maintainer rebuilds a tag. Reference data and annotation resources sit underneath both, and they are the layer most often left unversioned because they are large and rarely edited.

A run records all three or it records none of them usefully. A commit hash for the workflow plus a mutable image tag still leaves the analysis undefined, because the same tag can resolve to a different binary next month.

## Pin what determines the result

| Artefact | What to record | What drifts if left open |
|---|---|---|
| Workflow code | Release tag plus commit hash | Modules and defaults move with the branch |
| Container images | Digest (`@sha256:…`), not tag | Tags are rebuilt in place |
| Reference genome | Build, source and checksum | Annotation updates change calls |
| Parameters | Full config file, not CLI diffs | Defaults change between releases |
| Tool versions | Versions inside the image | Reported in methods but not enforced |

*Table 1 — The artefacts a production run should identify, and the failure each one prevents.*

Digests are the important habit. `nf-core/sarek:3.4.0` is a label; `nf-core/sarek@sha256:…` is a fixed object. Pinning by digest costs nothing at run time and removes an entire class of "it worked in March" conversations.

## Reference data is a dependency

Genome builds and annotation sets are revised. Gene models gain transcripts, contamination screens are updated, and a variant that was reported as intergenic can move into a transcript after an annotation release. None of this is visible in a workflow diff.

We treat the reference bundle as a versioned input with a checksum, stored alongside the run record. Where a pipeline supports a named genome from a bundle such as iGenomes, the bundle name is only the starting point; the checksum of the files actually used is what we archive.

## Change control without freezing progress

Pinning everything permanently is the other failure mode: the team stops upgrading and inherits a container built three years ago. The pattern that has worked for us is a small number of promoted versions. Upstream releases are tested on a reference dataset, a passing version is promoted and recorded as the current default, and the previous one stays available so that in-flight projects can finish on the version they started with.

Nextflow's revision flag and resume cache make this practical. `-r 3.4.0` selects a workflow release, `-resume` reuses completed tasks from the same inputs, and the cache key includes the container and parameters, so a change of image correctly invalidates the affected steps rather than the entire run.

## Rollback has to be exercised

A versioning scheme is only real if a rollback has been performed at least once. We keep one archived sample per pipeline and re-run it on the previous version as part of an upgrade, which shows whether the old reference data and images are still retrievable. Registries prune; storage policies expire. A version number that points at a deleted image is a claim, not a capability.

## On the platform

Runs on Omicslab record the workflow release, image digests and reference checksums with each job, and the pipeline catalogue exposes the promoted version rather than a moving branch. Re-running an archived analysis uses the same identifiers, which is what makes a methods section checkable months later.

:::info
**Running this in production?** Omicslab runs GPU and CPU pipelines with pinned versions and cost estimates. [Contact us](/contact) to discuss scope.
:::

## References

- Sandve et al. (2013), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
- Kurtzer et al. (2017), *PLOS ONE* — [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost et al. (2017), *Bioinformatics* — [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Di Tommaso et al. (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels et al. (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
