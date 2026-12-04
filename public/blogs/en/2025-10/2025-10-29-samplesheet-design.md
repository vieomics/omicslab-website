---
slug: samplesheet-design
title: "Designing a sample sheet that survives real data"
description: "A sample sheet joins files to meaning. One row per library, stable identifiers and a schema that can be validated prevent most of the failures that appear months later."
authors: [vieomics]
tags: [data-governance, article]
image: ./imgs/samplesheet-design-cover.jpg
---

:::info
A sample sheet is the join between files and meaning. It maps each FASTQ pair to a sample, a condition and a batch; pipelines read it, and people read it months later. Most failures are not computational: a duplicated identifier, a renamed file, a date coerced by a spreadsheet. The design goal is a table that a script can validate and a person can still understand.
:::

## What the sheet has to carry

Three kinds of information belong in a sample sheet: identity (sample, library, run), technical detail (files, read length, strandedness, platform) and design (condition, batch, replicate, timepoint). They can live in one file or be split between a sample registry and a run sheet, provided the join key is explicit. Trouble comes from a table in which one row sometimes means a sample and sometimes means a sequencing run.

## One row, one library

Many nf-core pipelines, including rnaseq, expect one row per sequencing library, with `fastq_1` and `fastq_2` paths and a `sample` column that may repeat. If one sample was sequenced across two lanes, two rows with the same sample ID and different library values are correct. In rnaseq, merging two files into one cell is not: the pipeline sees one path and fails, or reads only the first. For single-end data, leave `fastq_2` empty rather than writing "none". An empty cell has one meaning; a sentinel string has several.

## Identifiers that do not move

A sample ID should be assigned when the sample is collected and should never be derived from a file name, a date or a freezer position. File names change when data moves between systems, freezer positions are reused, and dates collide. A short ASCII identifier with no spaces avoids a class of parsing problems; leading zeros are best avoided because spreadsheets may strip them. Keep the original label — tube barcode, patient code, field number — in a separate column, and keep that mapping under version control. If an identifier has to be human-readable, put the description in another column rather than encoding it into the ID itself.

## Columns worth fixing early

Every sheet needs the sample identifier and the file paths. RNA-seq needs strandedness, because the counting step uses it to decide which strand a read came from. Design columns such as condition, timepoint and batch are not always required by the pipeline, but they are the reason the sheet exists. Record batch even when batch is not in the model: the information is cheap to keep at collection and expensive to reconstruct later. Library and instrument columns help when the same sample appears more than once.

| Column | Required | Why it is there |
|---|---|---|
| `sample` | Yes | Joins files to the design; may repeat across libraries |
| `fastq_1`, `fastq_2` | Yes, `fastq_2` for paired data | Locates reads; no wildcards or multiple paths per cell |
| `strandedness` | For RNA-seq | Sets the counting rule; a wrong value changes gene assignment |
| `condition` | Design-dependent | Defines the contrast; keep raw labels and a short code |
| `batch` | Recommended | Records a known technical grouping, whether or not it is modelled |
| `library_id` | Recommended | Distinguishes libraries made from the same sample |

*Table 1 — A minimum set used here; the exact columns depend on the assay.*

## Making it machine-checkable

A schema turns a convention into a check. Data-management guidance treats documentation and validation as part of the dataset rather than an afterthought (Michener, 2015; Goodman et al., 2014). The nf-core project publishes sample-sheet schemas that declare required columns, allowed values and file existence; the same idea can be applied to a local sheet with a small validation script. Checks worth running before every launch include unique library identifiers, valid `fastq_2` pairing, allowed strandedness values and paths that resolve from the working directory.

Spreadsheet software adds its own failure modes. Gene names such as *MARCH1* and *SEPT2* may be converted to dates, long identifiers lose precision, and a comma inside a quoted field can shift every column after it. Exporting to CSV UTF-8 and re-reading the file catches some of these; a schema catches the rest. Avoid merged cells and multiple header rows, and do not use colour as the only record of a condition.

## Practice

The validator is a small script, but it encodes the checks that matter: required columns, unique sample names, paired files present, and files that actually exist. The example sheet contains one valid row and three typical mistakes.

![Workflow: samplesheet, validator, report and non-zero exit](./imgs/samplesheet-workflow.svg)

*Figure — The value is the exit code: a pipeline should stop here, not three hours later.*

The sheet:

```text
sample,fastq_1,fastq_2,condition
S1,S1_R1.fastq.gz,S1_R2.fastq.gz,control
S1,S1b_R1.fastq.gz,S1b_R2.fastq.gz,treated
S2,S2_R1.fastq.gz,,treated
,S3_R1.fastq.gz,S3_R2.fastq.gz,control
```

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/samplesheet-validation
pixi install
pixi run all
```

Equivalent commands inside the environment:

```bash
# equivalent to:
python bin/make_example.py --out data/samplesheet.csv
python bin/validate.py data/samplesheet.csv --root data
```

Expected:

```text
8 problem(s):
- line 2: file not found: S1_R1.fastq.gz
- line 3: duplicate sample S1
- line 4: only one mate given for S2
- line 5: empty sample name
```

Four of the eight are missing files because the example does not create FASTQs. The other four are the sheet's own errors. Fix them and the script prints `samplesheet ok`.

Full example: [samplesheet-validation](https://github.com/vieomics/solutions/tree/main/samplesheet-validation).

## On the platform

Omicslab runs nf-core pipelines, and their sample sheets are validated before launch. The sheet is stored with the run, so the link between files and design remains after the analysis. Starting from the pipeline's documented columns is usually faster than inventing a local format.

Platform documentation: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) and [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Have your own data?** Omicslab helps teams structure, store and archive genomic data. [Contact us](/contact) to discuss scope.
:::

## References

1. Michener, W. K. (2015). Ten simple rules for creating a good data management plan. *PLOS Computational Biology*, 11(10), e1004525. https://doi.org/10.1371/journal.pcbi.1004525
2. Goodman, A., Pepe, A., Blocker, A. W. et al. (2014). Ten simple rules for the care and feeding of scientific data. *PLOS Computational Biology*, 10(4), e1003542. https://doi.org/10.1371/journal.pcbi.1003542
3. nf-core. (2025). *rnaseq: samplesheet*. nf-core documentation. https://nf-co.re/rnaseq/usage#samplesheet

- Cover image: [ELISA TMB](https://commons.wikimedia.org/wiki/File:ELISA_TMB.jpg) — Ajpolino, Wikimedia Commons, CC0
