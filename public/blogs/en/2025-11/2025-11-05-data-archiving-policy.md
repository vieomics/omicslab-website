---
slug: data-archiving-policy
title: "Archiving sequencing data: what to keep and for how long"
description: "An archive keeps a defined subset of data interpretable for a defined period. The policy should name the files that carry the evidence, the retention period and the person who approves deletion."
authors: [vieomics]
tags: [data-management, archiving, article]
image: ./imgs/data-archiving-policy-cover.jpg
---

:::info
An archive is not a backup. A backup restores a system after failure; an archive keeps a defined subset of data readable and interpretable for a defined period. For sequencing projects the questions are which files carry the evidence, which can be regenerated, and what consent, funder and institution require. The answer is a policy, not a folder.
:::

## What to keep

The minimum reproducible set is raw reads, sample and library metadata, the code and container versions used, the reference genome build and the final result tables. Add the consent and ethics records, because they determine whether the data may be kept and reused at all. QC reports and a file manifest with checksums make the archive verifiable. CRAM alignments are worth keeping when reanalysis is likely, but they can be regenerated from FASTQ at a cost. Data that is archived and shared can be reused; an analysis of openly shared datasets found a citation advantage associated with reuse (Piwowar & Vision, 2013). Intermediate BAMs, temporary splits and logs from failed runs are not archive material; keep a record that they existed and were removed.

## How long

Retention is set by consent, ethics approval, funder terms, institutional policy and the journal's data-availability statement, and these do not always agree. Some funders specify that data remain available for five to ten years after the end of a grant, but the specific award and the ethics approval take precedence; check them rather than assuming a default (Michener, 2015). Human data may need a shorter period if consent is time-limited, or a longer one if a biobank agreement applies. Write down the period, the owner and a review date. "Forever" is not a policy unless someone is funded to maintain it.

## Formats and documentation

Archive in open, well-documented formats: FASTQ, CRAM, VCF, CSV or TSV, plain text for README and manifests. Avoid proprietary compression and software that requires a licence to read. Include a top-level README, a file manifest with checksums, the reference build, the code and container versions, the parameters and the licence. A person who has never seen the project should be able to find the raw reads, identify the reference and rerun the main analysis from the archive alone. Plan a format migration on a schedule, and verify checksums after every migration.

## Where

Raw reads and their metadata usually belong in a domain repository such as ENA or SRA, which provides accessions and a public record (Yuan et al., 2023; Katz et al., 2022). Processed results may fit an institutional repository or a general-purpose archive. A biobank holding material and associated data can be accredited to ISO 20387, which specifies requirements for competence and consistent operation (ISO, 2018). Whatever the destination, check its retention guarantee and its plan for closure. A repository copy does not remove the need for a local copy while the project is active.

## Deletion

Deletion should be planned, documented and auditable. Remove derivatives before primary data, record who approved the deletion and when, and keep the audit log separately from the data it describes. For human data, use secure deletion where the agreement requires it, and check that backups and replicas are included. Accidental deletion is not a retention policy, and a folder that no one can read is not an archive either.

| Data type | Keep? | Common expectation | Notes |
|---|---|---|---|
| Raw FASTQ | Yes, if consent permits | 5–10 years or funder terms | Repository copy plus a local copy |
| CRAM | Usually | Project plus 5 years | Regenerable from FASTQ at a cost |
| VCF, count tables | Yes | 5–10 years | Small; include the reference build |
| Intermediates | No | Delete after a successful run | Record what was removed |
| Metadata and consent | Yes | As long as the data | Controls reuse and deletion |
| Code and containers | Yes | As long as the data | Needed to interpret the results |

*Table 1 — A retention matrix we use as a starting point, not a legal rule.*

## On the platform

Omicslab retains workspace data for seven days after a prepaid cycle ends, then archives it for purge; the audit records are kept separately. An archive therefore has to be planned before expiry, not after access is blocked. Exporting the metadata, the final tables and the manifest at the end of a project is part of the analysis, not an administrative afterthought.

:::info
**Have your own data?** Omicslab helps teams structure, store and archive genomic data. [Contact us](/contact) to discuss scope.
:::

## References

1. ISO. (2018). *ISO 20387:2018 Biotechnology — Biobanking — General requirements for biobanking*. https://www.iso.org/standard/67888.html
2. Yuan, D., Ahamed, A., Burgin, J. et al. (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
3. Katz, K., Shutov, O., Lapoint, R. et al. (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053
4. Piwowar, H. A. & Vision, T. J. (2013). Data reuse and the open data citation advantage. *PeerJ*, 1, e175. https://doi.org/10.7717/peerj.175
5. Michener, W. K. (2015). Ten simple rules for creating a good data management plan. *PLOS Computational Biology*, 11(10), e1004525. https://doi.org/10.1371/journal.pcbi.1004525

- Cover image: [Archive storage](https://commons.wikimedia.org/wiki/File:Archive_storage_(Unsplash).jpg) — Samuel Zeller, Wikimedia Commons, CC0
