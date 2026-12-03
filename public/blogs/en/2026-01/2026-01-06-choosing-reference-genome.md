---
slug: choosing-reference-genome
title: "Choosing a reference genome for a project"
description: "How to choose between reference assemblies for an organism, why the newest or most complete assembly is not automatically the right one, and what to record once the choice is made."
authors: [vieomics]
tags: [reference-genome, bioinformatics-planning, article]
image: ./imgs/choosing-reference-genome-cover.jpg
---

:::info
The reference genome is the coordinate system every downstream result inherits, and it is usually chosen once, at the start of a project, with little ceremony. The choice is not always obvious: for many organisms several assemblies coexist, differing in completeness, in annotation quality and in how comparable their results are with public databases. This post outlines the considerations we weigh when selecting a reference, and what to record so the choice stays auditable.
:::

<!--truncate-->

## What the choice decides

Alignments, variant positions, gene counts and coverage numbers are all expressed in the reference's coordinates and gene models. Choosing a reference therefore decides, implicitly, which annotations are available and how results can be compared with published datasets. A sample aligned against one assembly cannot be compared position-by-position with a study that used another without a conversion step — the same issue discussed in the previous post on genome builds.

For non-model organisms there is an additional layer: assemblies differ not only in version but in source strain, and results on a distant strain may not transfer to the sample at hand.

## Where references come from

Most projects start from curated repositories. NCBI RefSeq maintains reference assemblies and annotations with explicit accessions for a wide range of organisms, and the NCBI Assembly database indexes assemblies with versioned accessions. Ensembl and Ensembl Genomes provide parallel sets with their own annotation pipelines, and many taxa have dedicated community databases that carry strain-matched references. Where none of these fits, a de novo assembly becomes the reference, which raises its own questions about contiguity and contamination that we discussed in an earlier post on bacterial assembly QC.

| Source | Strengths | Watch out for |
|---|---|---|
| NCBI RefSeq / Assembly | Versioned accessions, broad coverage | Annotation lags sequence for some taxa |
| Ensembl / Ensembl Genomes | Consistent gene sets across species | Different gene IDs from RefSeq |
| Community/species databases | Strain-matched references | Variable release discipline |
| De novo assembly | Matches the sample's population | QC burden falls on the project |

*Table 1 — Common sources of reference genomes and the trade-offs each carries.*

## Matching the reference to the question

The most complete assembly is not automatically the best fit. For comparative analyses against historical datasets, staying on the build those datasets used can outweigh the gains of a newer assembly. For microbial isolates, a complete, well-annotated genome of a closely related strain is often more informative than the newest draft assembly of the species. For human work, complete telomere-to-telomere assemblies such as T2T-CHM13 resolved regions missing from GRCh38, and the draft pangenome of Liao et al. represents structural diversity that a single reference cannot; both are valuable for questions that the standard reference answers poorly, while most routine pipelines still run on GRCh38 for database compatibility. In our experience the deciding question is which reference the comparison set used, not which one is newest.

## Record the choice

Once chosen, the reference behaves like a reagent: it needs an accession, a version and a date. Recording the assembly accession, the annotation release and, for custom references, the QC evidence (completeness, contamination checks) in the project documentation keeps the choice reproducible — and it is what makes results interpretable months later, when the newest assembly has moved on again.

## On the platform

`nf-core/rnaseq` selects the reference genome and gene annotation with `--genome`, and accepts custom combinations through `--fasta` with `--gtf`/`--gff`, so a project's genome and annotation stay matched through the whole workflow. The pipeline, its parameters and its containers are described at [nf-co.re/rnaseq](https://nf-co.re/rnaseq). On Omicslab the reference selection is part of the run parameters, so the assembly used for any result can be read back from the run record.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- O'Leary et al. (2016), *Nucleic Acids Research* — [doi:10.1093/nar/gkv1189](https://doi.org/10.1093/nar/gkv1189)
- Kitts et al. (2016), *Nucleic Acids Research* — [doi:10.1093/nar/gkw937](https://doi.org/10.1093/nar/gkw937)
- Nurk et al. (2022), *Science* — [doi:10.1126/science.abj6987](https://doi.org/10.1126/science.abj6987)
- Liao et al. (2023), *Nature* — [doi:10.1038/s41586-023-05896-0](https://doi.org/10.1038/s41586-023-05896-0)
- `nf-core/rnaseq` — [nf-co.re/rnaseq](https://nf-co.re/rnaseq)
