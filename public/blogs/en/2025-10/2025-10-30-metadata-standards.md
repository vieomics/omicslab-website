---
slug: metadata-standards
title: "Metadata standards for genomics projects: choosing a minimum set"
description: "Community checklists define the minimum information a sequencing dataset needs. The practical work is choosing the right layer, recording the standard version and keeping values consistent enough to reuse."
authors: [vieomics]
tags: [data-management, metadata, article]
image: ./imgs/metadata-standards-cover.jpg
---

:::info
Metadata is what turns a file into a dataset someone else can interpret. For sequencing projects it records the organism, the sample, how the library was made, how the run was configured and what the study was for. Community standards define a minimum set; the practical work is choosing which standard applies, recording its version, and keeping values consistent across samples.
:::

## Three layers

Metadata is easier to manage when it is separated into three layers. The study layer carries the title, principal investigator, funder, ethics approval, consent conditions and licence. The sample layer describes what was collected: organism, tissue, developmental stage, phenotype, environment, collection date and place. The assay layer describes what was done: library kit, library strategy and selection, instrument model, read configuration and pipeline version. Separating the layers lets one sample description serve several assays and makes clear who is responsible for each field.

## What the standards cover

MIxS is a family of minimum-information checklists for marker genes, genomes and metagenomes, with extensions for host-associated, environmental and other sample types (Yilmaz et al., 2011; Field et al., 2011). MIMARKS covers marker-gene surveys, and MINSEQE covers high-throughput sequencing experiments, including RNA-seq. The ENA and SRA publish checklists and submission templates that map many of these fields onto repository accessions (Yuan et al., 2023; Katz et al., 2022). These standards specify minimum information, not a complete schema, and they overlap. Choosing one matters less than applying it consistently and recording which version was used.

## A minimum set that travels

A workable set for a sequencing project includes a sample identifier, organism name with an NCBI Taxonomy identifier, tissue or source, developmental stage, treatment, collection date and place, library strategy, library source, library selection, instrument model, read length, RNA integrity value where relevant, and batch. Not every project needs every field. Fields that change how the data can be interpreted — organism, library strategy, strandedness, reference genome — should not be optional in practice.

## Controlled values and free text

Use a community vocabulary where one exists: NCBI Taxonomy for organisms, ENVO for environments, UBERON for anatomical terms, OBI for assays. Keep the submitter's original label beside the ontology term, because a mapped term can lose detail that was present at collection. Record units explicitly and use ISO 8601 dates. Distinguish missing values: "not collected", "not applicable" and "restricted" mean different things, while a blank cell is ambiguous. Do not replace raw values with mappings; keep both columns.

## Validation and versioning

A template and a schema turn metadata policy into something checkable. Declare required fields, allowed values and formats, then validate before submission rather than after a reviewer asks. Record the checklist name and version, keep a data dictionary, and store the metadata with the data and under version control when it changes. Plain-text formats such as CSV and TSV are easier to preserve than a proprietary spreadsheet, and they diff cleanly. At submission, map local fields to the repository's fields and keep the resulting accession.

## Access is part of the record

Consent conditions, ethics approval, embargo dates, licence and the data access committee belong in the study layer, not in a separate email. Public metadata can coexist with controlled data: ENA and SRA allow study and sample records to be public while access to reads is managed. A dataset can be findable and its access conditions clear without being openly downloadable; the FAIR principles describe this separation explicitly (Wilkinson et al., 2016).

| Layer | Example fields | Vocabulary or standard |
|---|---|---|
| Study | Title, PI, funder, ethics approval, consent, licence | Institutional policy; DataCite metadata |
| Sample | Organism, tissue, stage, environment, collection date | MIxS; NCBITaxon, UBERON, ENVO |
| Assay | Library kit, strategy, selection, instrument, read length | MIxS; MINSEQE |
| Analysis | Pipeline, version, reference build, parameters | Workflow documentation; nf-core schema |

*Table 1 — Metadata layers and where their vocabularies come from.*

:::info
**Have your own data?** Omicslab helps teams structure, store and archive genomic data. [Contact us](/contact) to discuss scope.
:::

## References

1. Yilmaz, P., Kottmann, R., Field, D. et al. (2011). Minimum information about a marker gene sequence (MIMARKS) and minimum information about any (x) sequence (MIxS) specifications. *Nature Biotechnology*, 29(5), 415–420. https://doi.org/10.1038/nbt.1823
2. Field, D., Amaral-Zettler, L., Cochrane, G. et al. (2011). The Genomic Standards Consortium. *PLOS Biology*, 9(6), e1001088. https://doi.org/10.1371/journal.pbio.1001088
3. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J. et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. https://doi.org/10.1038/sdata.2016.18
4. Yuan, D., Ahamed, A., Burgin, J. et al. (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
5. Katz, K., Shutov, O., Lapoint, R. et al. (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053

- Cover image: [Engineering Societies Library Card Catalog](https://commons.wikimedia.org/wiki/File:Engineering_Societies_Library_Card_Catalog.jpg) — TheEngineerHistorian, Wikimedia Commons, CC0
