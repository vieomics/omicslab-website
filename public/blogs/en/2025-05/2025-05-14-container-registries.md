---
slug: container-registries
title: "Choosing a container registry for bioinformatics"
description: "A container image is a stack of filesystem layers, and a registry is the store that serves those layers by tag or digest. This post follows an image from build to pull to run, and covers the details that decide whether a pipeline can still be run next year."
tags: [nextflow, HPC, article]
authors: [vieomics]
image: ./imgs/container-registries-cover.jpg
updated: 2026-12-05
citations:
  - "https://doi.org/10.1371/journal.pone.0177459"
  - "https://doi.org/10.1093/bioinformatics/btx192"
  - "https://doi.org/10.1145/2723872.2723882"
  - "https://doi.org/10.1371/journal.pcbi.1008316"
  - "https://github.com/opencontainers/distribution-spec"
  - "https://github.com/opencontainers/image-spec"
---

:::info
A container image packs an application and everything it needs to run into one sealed set of files. A registry stores those files as layers and serves them by name and tag or digest. The image is only useful if another machine can pull it later: an image that cannot be pulled, or a tag that has moved, breaks a pipeline even when the workflow code has not changed. Registry choice is mostly about access, transfer and retention rather than about features.
:::

## A container image is a stack of files

A container image is not a virtual machine and not a running process. It is a set of files: the application, the libraries it links against, the interpreter or runtime that executes it, and the system tools it expects to find. A short metadata record names the command to start, the environment variables to set and the working directory to use; the files themselves do the rest.

The set is stored as a stack of layers. A layer is a filesystem diff — the files that one build step added, changed or removed — and each layer is identified by a digest of its content. Layers are shared between images: when two images build on the same base, the registry stores that base once and both manifests point to it. At run time the layers are combined into a read-only filesystem, with a writable layer on top for whatever the process writes.

Because layers are content-addressed, an image can be named without ambiguity. A digest returns the same bytes; a tag is only a label that points at them, and the label can be reassigned.

## One image can carry a whole software stack

A single image can hold one small tool or a complete environment: FastQC, MultiQC, Nextflow, an R installation and a Python environment with pinned packages can be packaged together, at versions chosen at build time. The host provides the container runtime and the CPU or GPU; it does not install FastQC, R or Python, and it does not resolve their dependencies. Upgrading the host's system packages does not change what runs inside the image.

This is also why image size matters. Layers are cached by digest, so a node that already holds a base image downloads only the layers it is missing. A second run of the same pipeline on the same node usually transfers very little, while a first run on a cold node may transfer several gigabytes.

## Push, pull, run

A registry is a service that stores images and serves them by name. The name is a repository path, optionally followed by a tag (`fastqc:0.12.1`) or a digest. The build machine pushes the layers the registry does not already have; another machine pulls the manifest and then the layers it is missing. Both directions use the same HTTP API, which the Open Container Initiative documents as the distribution specification.

![Diagram: image layers on the left, a registry in the middle, and pull and run on a compute node, with the Omicslab public S3 bucket as a lower lane](./imgs/container-image-registry-pull.svg)

*Figure 1 — Diagram: Omicslab. An image is pushed to a registry as layers, pulled by digest and run without installing anything on the host; common images can also be fetched anonymously from the public bucket. Original diagram.*

Running the same digest on another machine executes the same bytes. That is a narrower claim than reproducibility: the image fixes the software, but the input data, the parameters and the command line still have to be recorded, and an image cannot make a result correct. What the digest removes is one common source of drift — a tool silently changing version between two runs.

## Tags move, digests do not

A tag such as `quay.io/biocontainers/fastqc:0.12.1` is a label that can be reassigned. A digest such as `sha256:…` identifies the manifest by content, so the same digest returns the same layers. Tags are convenient for reading and for finding a version; digests are what belongs in a production configuration. When a workflow pins a digest and the digest disappears from the registry, the failure is visible immediately rather than appearing as a silently different tool version.

## Why a pull is not always easy

Registries usually require an account or a token, including for images that are public to read. Anonymous pulls are commonly rate-limited, bandwidth and egress can be charged, and the registry may sit far from the compute region, which adds latency on every cold node. Tags can be moved or deleted, so a pipeline that pulled `latest` a year ago may today pull a different image, or nothing at all.

## Public, private and institutional registries

Docker Hub is the default for many images and applies rate limits to anonymous pulls. Quay hosts the BioContainers project and many nf-core images. GitHub Container Registry and cloud provider registries work well when the code already lives in the same account. Public registries are appropriate for open tools and open data, but a cluster that starts two hundred tasks at once can exhaust a pull quota and fail jobs for reasons unrelated to the analysis.

A private registry adds authentication, project-level permissions, audit logs and retention rules. An institutional registry keeps images close to the compute nodes, which reduces egress and pull time. Neither removes the need for backups: a registry is a service, and projects are sometimes deleted or renamed. For a lab, the practical minimum is a registry with long-lived storage, a documented owner and a token that can be rotated without breaking workflows.

## Transfer, mirrors and SIF files

Image size affects startup time on each node. A tool image of several gigabytes pulled by a job array can dominate the run. Shared layers help, and a local mirror or caching proxy reduces repeated transfers. Apptainer and Singularity can pull a Docker image and convert it to a single SIF file, which is convenient on shared filesystems but adds a conversion step that should be recorded. Build-on-demand services such as Wave remove some image maintenance, at the cost of a new external dependency.

## Provenance and architecture

A tag may resolve to different manifests for amd64 and arm64. If a cluster mixes architectures, pin the platform as well as the digest, or the same configuration can pull a different image. Signatures and software bills of materials are increasingly available, and they are useful when an image must be traced to a source repository and a build. They do not replace a digest, and a signature says who built the image, not whether the tool is correct.

## A public bucket for common images

Omicslab keeps copies of commonly used images in a public S3 bucket, so a workflow can fetch the same files without a Docker Hub account or a pull through a slow external link. The bucket is read anonymously:

```bash
aws s3 ls --no-sign-request s3://omicslab/data/images/ --endpoint-url https://s3-hcm-r2.s3cloud.vn
```

- `--no-sign-request` tells the AWS CLI to send no signature. The request is anonymous: no AWS account, no access keys.
- `s3://omicslab/data/images/` is the prefix that holds the image files.
- `--endpoint-url https://s3-hcm-r2.s3cloud.vn` points the CLI at the S3-compatible endpoint in Ho Chi Minh City instead of the AWS default endpoint.

This is public read access, not a private registry. Anyone who can reach the endpoint can list that prefix and download what is in it, and no authentication checks who is asking. The bucket is maintained for commonly used images rather than as a general-purpose registry; no guarantee is given about bandwidth or how long any object remains, and objects may be added, replaced or removed. The listing above is the source of truth for what is present when it is run. For a workflow that must still be reproducible years later, the digest and the location it was pulled from belong in the methods, next to the tool version.

## A checklist before choosing

The checklist asks whether the registry supports OCI images, how authentication works on compute nodes, what the pull limits and egress costs are, where the data is stored, how long images are retained, and whether an image can be exported if the service closes. For a pipeline that will be cited in a paper, the digest and the registry URL are also recorded in the methods, not only the tool version.

| Registry type | Suitable for | Main caveat |
|---|---|---|
| Public (Docker Hub, Quay) | Open tools and shared pipelines | Rate limits and mutable tags |
| Cloud provider | Teams already using that cloud | Egress cost and account coupling |
| Institutional | Large clusters and private data | Local maintenance and backup |
| Local mirror | Repeated pulls on many nodes | Storage and synchronisation |

*Table 1 — Registry types and the constraint that matters most for each.*

## On the platform

nf-core pipeline configurations assign a container to each module, and the [nf-core pipeline pages](https://nf-co.re/pipelines) show which images a run will pull. Omicslab pins those images by digest for each run and records the digest in the run manifest, so a later rerun does not depend on a tag still pointing where it did. Common images are also listed in the bucket described above, so the digest a workflow needs can be checked before the run starts.

:::info
**Running pipelines at scale?** Omicslab hosts CPU and GPU runs with pinned versions and manifests. [Contact us](/contact) to discuss scope.
:::

## References

- Kurtzer GM, Sochat V, Bauer MW. Singularity: Scientific containers for mobility of compute. *PLoS One.* 2017;12(5):e0177459. [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost F, Grüning BA, Alves Aflitos S, et al. BioContainers: an open-source and community-driven framework for software standardization. *Bioinformatics.* 2017;33(16):2580–2582. [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Boettiger C. An introduction to Docker for reproducible research. *ACM SIGOPS Oper Syst Rev.* 2015;49(1):71–79. [doi:10.1145/2723872.2723882](https://doi.org/10.1145/2723872.2723882)
- Nüst D, Eglen SJ, et al. Ten simple rules for writing Dockerfiles for reproducible data science. *PLoS Comput Biol.* 2020;16(11):e1008316. [doi:10.1371/journal.pcbi.1008316](https://doi.org/10.1371/journal.pcbi.1008316)
- Open Container Initiative. Distribution specification. [github.com/opencontainers/distribution-spec](https://github.com/opencontainers/distribution-spec)
- Open Container Initiative. Image specification. [github.com/opencontainers/image-spec](https://github.com/opencontainers/image-spec)
