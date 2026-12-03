---
slug: data-storage-strategy
title: "Storage tiers and cost for sequencing data"
description: "Sequencing projects accumulate raw reads, alignments and intermediates at different rates. A tiered policy decides what stays fast, what moves to object storage and what goes to tape, with the retrieval bill included."
authors: [vieomics]
tags: [data-management, storage, article]
image: ./imgs/data-storage-strategy-cover.jpg
---

:::info
Sequencing data grows in steps: a run produces files, an analysis produces more, and both often outlive the project. Storage cost is therefore a design choice about which copy lives on which medium and for how long. The cheapest tier is not the cheapest system once retrieval, egress and staff time are counted.
:::

## Tiers and sizes

Hot storage is local NVMe, SSD or a parallel file system: milliseconds to first byte, and the highest cost per terabyte. Warm storage is object storage or a shared file system: minutes, moderate cost, for data read occasionally. Cold storage is tape or an archive object-storage class: hours to days, low storage cost, a retrieval fee and often a minimum storage duration. Offline copies on removable media depend on someone handling and verifying them.

A human whole-genome sequencing run at 30× produces roughly 80–100 GB of compressed FASTQ. A hundred samples amount to about 10 TB before alignment. A BAM is similar in size to the FASTQ it came from; CRAM is commonly 30–60% smaller than BAM because it stores reads against a reference. A small RNA-seq project may be 20–50 GB; deep metagenomes can exceed a terabyte. These are planning figures: measure the output of your assay and instrument, then multiply by the number of copies you keep. Working, backup and offsite copies triple the requirement.

## What belongs on each tier

Raw FASTQ is primary evidence and expensive to regenerate. Keep it on warm storage while the project is active, move it to cold storage after QC, and deposit a copy in a repository if the data can be published. CRAM alignments are large but regenerable; keep them warm during analysis and archive them afterwards. VCFs, count tables and QC summaries are small enough to stay hot or warm. Intermediates — sorted BAMs, temporary splits, logs from failed attempts — should be deleted after a successful run, with a record. Reference genomes, indexes and container images belong on the hot tier.

## Compression and formats

CRAM, reference-based compression and compressed FASTQ reduce the bill, but they change the compute profile: decoding CRAM costs CPU, and a highly compressed archive can be slow to scan. Keep checksums for every archived object and test a restore before relying on the archive. Repeated decompression and recompression adds risk without saving much; choose a format once and document the tool and version.

## The cost model

Storage price is only one line. A useful estimate adds retrieval, egress, requests, minimum duration and staff time. For illustration, list prices from one major provider at the time of writing were about $23 per TB-month for standard object storage, about $4 per TB-month for an instant-retrieval archive class, and about $1 per TB-month for a deep archive class. Outbound transfer was $90 per TB after the free allowance. Deep archive has a 180-day minimum and retrieval fees, so restoring 30 TB can add several hundred dollars and take hours, depending on retrieval. Cold storage suits data you do not expect to read, not a second working copy.

## A lifecycle policy

Write the policy down: when a project moves from hot to warm, when raw reads move to cold, which intermediates are deleted, who approves an exception, and how a restore is tested. Keep the policy in version control. Review it when storage prices change or when a project is extended. Without an owner and a review date, tiering becomes a one-off cleanup that is undone by the next large run.

| Tier | Typical medium | Time to first byte | Typical use | Main cost |
|---|---|---|---|---|
| Hot | NVMe, SSD, parallel file system | Milliseconds | Active runs, references, indexes | Capacity |
| Warm | Object storage, shared file system | Minutes | Current projects, CRAM | Storage and requests |
| Cold | Tape, archive object storage | Hours | Raw reads, completed projects | Retrieval and minimum duration |
| Offline | Removable media | Days | Disaster recovery, legal copy | Handling and verification |

*Table 1 — Tiers, their latency and the cost that dominates each one.*

## On the platform

On Omicslab, workspace storage is attached to the prepaid cycle. When a cycle ends, access is blocked and data is retained for seven days before archival for purge; an owner-deleted workspace is restorable for the same period. Plan large runs against the cycle that will hold their outputs, and export or archive data that must outlive the project before it ends. Audit records are kept separately from the data.

:::info
**Have your own data?** Omicslab helps teams structure, store and archive genomic data. [Contact us](/contact) to discuss scope.
:::

## References

1. Stephens, Z. D., Lee, S. Y., Faghri, F. et al. (2015). Big data: astronomical or genomical? *PLOS Biology*, 13(7), e1002195. https://doi.org/10.1371/journal.pbio.1002195
2. Muir, P., Li, S., Lou, S. et al. (2016). The real cost of sequencing: scaling computation to keep pace with data generation. *Genome Biology*, 17, 53. https://doi.org/10.1186/s13059-016-0917-0
3. Yuan, D., Ahamed, A., Burgin, J. et al. (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
4. Katz, K., Shutov, O., Lapoint, R. et al. (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053

- Cover image: [Front of server racks at NERSC](https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg) — Derrick Coetzee, Wikimedia Commons, CC0
