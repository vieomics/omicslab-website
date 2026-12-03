---
slug: tumour-cohort-summary
title: "Summarising a tumour cohort: variant tables to figures"
description: "How per-sample VCFs become a cohort view — MAF files, prevalence tables, oncoplots and mutational spectra — and which choices in aggregation shape what the summary shows."
authors: [vieomics]
tags: [cancer-genomics, cohort-analysis, article]
image: ./imgs/tumour-cohort-summary-cover.jpg
---

:::info
A sequencing project produces one variant file per sample, and the questions that matter usually live at the cohort level: which genes are altered most often, which alterations exclude each other, how the mutation burden is distributed. Cohort summarisation is the step that turns per-sample calls into those tables and figures. This post describes the standard route — aggregation into a common format, summary tables, and the standard cohort figures — and the choices in it that quietly change what the summary shows.
:::

## From per-sample files to one table

Each sample's VCF records variants against the reference; it says nothing about what the other samples carry. Summarisation reorganises these calls into one structure — usually one row per variant per sample, with gene, consequence, allele fraction and coverage — and harmonises them across samples. The harmonisation matters: if the samples were called by different tools or annotated at different times, the aggregated table will contain artefactual heterogeneity before any biology is counted.

## MAF as the common interchange format

| Deliverable | Typical content | Typical tooling | Main caution |
|---|---|---|---|
| Aggregated variant table | One row per variant per sample, annotated | Conversion to MAF, maftools | Annotation version consistency |
| Gene-level summary | Alteration frequency, type breakdown per gene | maftools summary functions | Filtering rules shape frequencies |
| Cohort figures | Oncoplot, prevalence, co-occurrence, TMB, spectra | maftools, cBioPortal | Small cohorts, batch structure |

*Table 1 — Deliverables of a tumour cohort summary, from the variant table up.*

Mutation Annotation Format (MAF) has become the common interchange format for this step: one row per variant with gene and consequence annotation. The maftools package reads a MAF and provides the summarisation and visualisation modules commonly used in cancer studies; cBioPortal offers an alternative route, storing studies in a portal where oncoprints and prevalence views are generated interactively.

## The standard cohort figures

Four figure types cover most summarisation needs. An oncoplot places samples as columns and the most-altered genes as rows, with glyphs for the alteration type — the first view most audiences ask for. Prevalence bars show alteration frequencies per gene or pathway. Co-occurrence and mutual-exclusivity tests ask whether pairs of alterations appear together more or less often than expected. Mutation-burden plots and mutational spectra summarise the variants themselves. Each figure answers a specific question, and a cohort report that names its questions up front is usually shorter than one that includes everything.

## Choices that change the picture

The summary is sensitive to several decisions that are easy to make once and forget. Filtering thresholds — minimum allele fraction, read depth, panel-of-normals removal — decide which variants enter the table at all. Variant classification rules decide whether a splice-region variant counts as coding. Multi-sample patients have to be collapsed to one row per patient, or the cohort size changes depending on how many biopsies each patient had. And the annotation database version shifts gene-level counts as transcripts are redefined. None of these choices is wrong; each changes the summary, so recording them with the output is what makes the summary reproducible. In our experience, cohort size is the dominant constraint: with tens of samples, most gene-level frequencies are too imprecise to support more than descriptive statements.

## On the platform

Cohort summarisation sits on top of variant calling. `nf-core/sarek` produces the per-sample VCFs — somatic, germline, structural and copy-number as configured — that a summary aggregates; the pipeline and its parameters are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the aggregated tables and figures are produced downstream from its output.

:::info
**Have your own data?** Omicslab runs cancer-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Mayakonda et al. (2018), *Genome Research* — [doi:10.1101/gr.239244.118](https://doi.org/10.1101/gr.239244.118)
- Cerami et al. (2012), *Cancer Discovery* — [doi:10.1158/2159-8290.CD-12-0095](https://doi.org/10.1158/2159-8290.CD-12-0095)
- Gao et al. (2013), *Science Signaling* — [doi:10.1126/scisignal.2004088](https://doi.org/10.1126/scisignal.2004088)
- Vogelstein et al. (2013), *Cell* — [doi:10.1016/j.cell.2013.09.011](https://doi.org/10.1016/j.cell.2013.09.011)
