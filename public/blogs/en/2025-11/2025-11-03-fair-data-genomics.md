---
slug: fair-data-genomics
title: "FAIR data in genomics: identifiers, metadata and access"
description: "FAIR is a set of properties for data and metadata, not a synonym for open. In genomics it depends on persistent accessions, metadata that another team can reuse and access rules that are written down."
authors: [vieomics]
tags: [data-management, fair-data, article]
image: ./imgs/fair-data-genomics-cover.jpg
---

:::info
FAIR describes four properties: findable, accessible, interoperable, reusable (Wilkinson et al., 2016). It is often read as "open", but the principles separate access from openness: metadata can be public while the data remain controlled. In genomics the hard parts are identifiers that persist, metadata rich enough to reuse, and access rules that are explicit rather than implied.
:::

## Findable, with identifiers that resolve

A dataset is findable when someone outside the project can locate it and its metadata. Repository accessions do most of this work: ENA, SRA and BioSample records are indexed, searchable and stable (Yuan et al., 2023). A DOI serves the same purpose for a processed dataset, a workflow or a code release. A local sample code or a URL on a laboratory website does not, because it is neither globally unique nor guaranteed to resolve. Cite the accession in the paper, not only the project title, and keep the link between the local identifier and the public accession in the metadata.

## Accessible, with a documented route

Accessible means that a person or machine can obtain the data, or learn why they cannot, through a documented procedure. Public metadata and controlled data can coexist: the study and sample records may be public while reads require an application to a data access committee. That is compatible with FAIR. What is not compatible is an access route that exists only as an email address in a paper. State who reviews requests, what criteria apply, how long a response takes, what the data use agreement permits and when access ends. Where a repository supports managed access, use it rather than inventing a local process.

## Interoperable, with vocabularies and formats

Interoperability is the property that lets another tool parse the data without asking its author. In practice it means community formats such as FASTQ, CRAM and VCF, a declared reference genome build, explicit units, and metadata terms drawn from shared vocabularies such as MIxS, NCBITaxon, ENVO and UBERON. Keep the submitter's original labels next to the mapped terms; a mapping can lose detail that was present at collection. Avoid proprietary compression and undocumented column names, and record the version of every format and vocabulary used.

## Reusable, with provenance and a licence

Reuse requires enough context to repeat the analysis or to judge whether it should be repeated. That includes the protocol, the code and container versions, the parameters, the reference build, QC results and a licence that states what others may do. A variant table without a reference build and a filter chain is a list of positions, not a reusable result. Studies that share data tend to be cited more often, although the association is not a guarantee of citation or quality (Piwowar & Vision, 2013). A clear licence and a preferred citation make the terms of reuse visible.

## Assessing FAIR, not certifying it

Several frameworks turn the principles into questions and scores (Wilkinson et al., 2018), and FAIRsharing catalogues the standards and repositories that support them (Sansone et al., 2019). No single score establishes that a dataset is FAIR. Assessment is more useful at the level of a specific dataset and a specific reuse question: can a new team find this table, understand its columns, obtain the reads and repeat the filtering? Use the result to fix the weakest step, not to award a badge.

| Principle | Test question | Genomics example |
|---|---|---|
| Findable | Does it have a persistent identifier? | ENA accession and a dataset DOI |
| Accessible | Is the access route written down? | Public metadata; data access committee for controlled reads |
| Interoperable | Can another tool parse it? | CRAM with a declared reference build and MIxS terms |
| Reusable | Could another team repeat it? | Code, container, parameters, QC and a licence |

*Table 1 — Four questions we use to check a dataset before calling it FAIR.*

## On the platform

Omicslab keeps inputs, parameters and outputs in one workspace, and nf-core pipelines record software versions and container identifiers with each run. That helps with provenance, but it is not a FAIR certification. Data still needs to be exported to a repository with persistent identifiers, and the access conditions need to travel with the record rather than stay in a project chat.

:::info
**Have your own data?** Omicslab helps teams structure, store and archive genomic data. [Contact us](/contact) to discuss scope.
:::

## References

1. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J. et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. https://doi.org/10.1038/sdata.2016.18
2. Wilkinson, M. D., Sansone, S.-A., Schultes, E. et al. (2018). A design framework and exemplar metrics for FAIRness. *Scientific Data*, 5, 180118. https://doi.org/10.1038/sdata.2018.118
3. Sansone, S.-A., McQuilton, P., Rocca-Serra, P. et al. (2019). FAIRsharing as a community approach to standards, repositories and policies. *Nature Biotechnology*, 37, 358–367. https://doi.org/10.1038/s41587-019-0080-8
4. Yuan, D., Ahamed, A., Burgin, J. et al. (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
5. Piwowar, H. A. & Vision, T. J. (2013). Data reuse and the open data citation advantage. *PeerJ*, 1, e175. https://doi.org/10.7717/peerj.175

- Cover image: [The John Rylands Library Reading Room Enclosure](https://commons.wikimedia.org/wiki/File:The_John_Rylands_Library_Reading_Room_Enclosure.jpg) — Michael D Beckwith, Wikimedia Commons, CC0
