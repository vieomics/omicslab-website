---
slug: container-registries
title: "Choosing a container registry for bioinformatics"
description: "A registry stores container image layers and serves them by tag or digest. This post covers the differences between public, private and institutional registries, and the details that decide whether a pipeline can still be run next year."
tags: [nextflow, containers, article]
authors: [vieomics]
image: ./imgs/container-registries-cover.jpg
---

:::info
A container registry stores image layers and serves them by tag or digest. It is part of the reproducibility record: an image that cannot be pulled, or a tag that has moved, breaks a pipeline even when the workflow code has not changed. Registry choice is mostly about access, transfer and retention rather than about features.
:::

## Tags move, digests do not

A tag such as `quay.io/biocontainers/fastqc:0.12.1` is a label that can be reassigned. A digest such as `sha256:...` identifies the manifest by content, so the same digest returns the same layers. Tags are convenient for reading and for finding a version; digests are what belongs in a production configuration. When a workflow pins a digest and the digest disappears from the registry, the failure is visible immediately rather than appearing as a silently different tool version.

## Public registries and their limits

Docker Hub is the default for many images and applies rate limits to anonymous pulls. Quay hosts the BioContainers project and many nf-core images. GitHub Container Registry and cloud provider registries work well when the code already lives in the same account. Public registries are appropriate for open tools and open data, but a cluster that starts two hundred tasks at once can exhaust a pull quota and fail jobs for reasons unrelated to the analysis.

## Private and institutional registries

A private registry adds authentication, project-level permissions, audit logs and retention rules. An institutional registry keeps images close to the compute nodes, which reduces egress and pull time. Neither removes the need for backups: a registry is a service, and projects are sometimes deleted or renamed. For a lab, the practical minimum is a registry with long-lived storage, a documented owner and a token that can be rotated without breaking workflows.

## Image size and transfer

Image size affects startup time on each node. A tool image of several gigabytes pulled by a job array can dominate the run. Shared layers help, and a local mirror or caching proxy reduces repeated transfers. Apptainer and Singularity can pull a Docker image and convert it to a single SIF file, which is convenient on shared filesystems but adds a conversion step that should be recorded. Build-on-demand services such as Wave remove some image maintenance, at the cost of a new external dependency.

## Provenance and architecture

A tag may resolve to different manifests for amd64 and arm64. If a cluster mixes architectures, pin the platform as well as the digest, or the same configuration can pull a different image. Signatures and software bills of materials are increasingly available, and they are useful when an image must be traced to a source repository and a build. They do not replace a digest, and a signature says who built the image, not whether the tool is correct.

## A checklist before choosing

We ask whether the registry supports OCI images, how authentication works on compute nodes, what the pull limits and egress costs are, where the data is stored, how long images are retained, and whether an image can be exported if the service closes. For a pipeline that will be cited in a paper, we also record the digest and the registry URL in the methods, not only the tool version.

| Registry type | Suitable for | Main caveat |
|---|---|---|
| Public (Docker Hub, Quay) | Open tools and shared pipelines | Rate limits and mutable tags |
| Cloud provider | Teams already using that cloud | Egress cost and account coupling |
| Institutional | Large clusters and private data | Local maintenance and backup |
| Local mirror | Repeated pulls on many nodes | Storage and synchronisation |

*Table 1 — Registry types we use, and the constraint that matters most for each.*

## On the platform

nf-core pipeline configurations assign a container to each module, and the [nf-core pipeline pages](https://nf-co.re/pipelines) show which images a run will pull. Omicslab pins those images by digest for each run and records the digest in the run manifest, so a later rerun does not depend on a tag still pointing where it did.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Kurtzer GM, Sochat V, Bauer MW. Singularity: Scientific containers for mobility of compute. *PLoS One.* 2017;12(5):e0177459. [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost F, Grüning BA, Alves Aflitos S, et al. BioContainers: an open-source and community-driven framework for software standardization. *Bioinformatics.* 2017;33(16):2580–2582. [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Boettiger C. An introduction to Docker for reproducible research. *ACM SIGOPS Oper Syst Rev.* 2015;49(1):71–79. [doi:10.1145/2723872.2723882](https://doi.org/10.1145/2723872.2723882)
- Open Container Initiative. Distribution specification. [github.com/opencontainers/distribution-spec](https://github.com/opencontainers/distribution-spec)
