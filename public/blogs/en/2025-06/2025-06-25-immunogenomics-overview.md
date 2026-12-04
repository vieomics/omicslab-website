---
slug: immunogenomics-overview
title: "Immunogenomics: the questions sequencing can help answer"
description: "Immunogenomics spans HLA genotypes, immune repertoires, germline immune genes and the tumour–immune interface. This post maps the main data types, the questions each can address, and what sequencing alone cannot settle."
tags: [clinical-genomics, platform, article]
authors: [vieomics]
image: ./imgs/immunogenomics-overview-cover.jpg
---

:::info
Immunogenomics is the part of genomics concerned with the immune system: the highly polymorphic HLA loci, the rearranged receptor genes of T and B cells, germline variation in immune genes, and the interaction between tumour mutations and immune recognition. Because these questions span several data types, it helps to be explicit about which question a given dataset can and cannot address.
:::

## What the field covers

Four data types come up most often. HLA genotyping asks which antigen-presenting alleles an individual carries. Immune receptor sequencing profiles the repertoire of T- and B-cell clones. Germline sequencing of immune genes — HLA, KIR, cytokine and receptor loci — looks for variation associated with immune traits. And in cancer, somatic variants and tumour expression are read through the lens of immune recognition: which peptides could be presented, and how strongly an immune response appears to be active. Allele and haplotype frequencies vary between populations, so a genotype is read against the population it came from: in a survey of 149 Vietnamese cord-blood units, the authors reported the HLA-A, -B, -C, -DRB1 and -DQB1 allele and haplotype distributions for that sample (Yang et al., 2026).

These are connected: the HLA genotype determines which tumour peptides can be presented at all, and the repertoire shows whether clones reacting to such peptides are present and expanded.

![From one sample to immunogenomic features: sequencing, quality control and mapping feed both receptor reconstruction and gene-level features](./imgs/immunogenomics-repertoire-workflow.png)

*Figure — One route from a sample to two kinds of feature. DNA, RNA and receptor reads are sequenced in bulk or at single-cell level, pass quality control and mapping, and the same alignment step yields both TCR/BCR sequence reconstruction and genomic or transcriptomic features; receptor reads continue into clonotype frequency, clonotype diversity, gene usage and CDR3 properties. The two branches can be correlated, which is what allows repertoire state to be read alongside expression. Source: Seo K, Choi JK (2025), "Comprehensive Analysis of TCR and BCR Repertoires: Insights into Methodologies, Challenges, and Applications", *Genomics & Informatics* 23:6, [Figure 1](https://doi.org/10.1186/s44342-024-00034-z); [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); used unchanged.*

## Questions from tumour sequencing

Tumour data support a family of descriptive questions. Expression of granzyme A and perforin can be combined into a cytolytic activity score; a pan-cancer analysis associated this score with mutation load and clinical outcomes, suggesting that tumours differ measurably in the immune killing signal they carry. Large multi-omics studies have grouped tumours into immune-oriented subtypes and related those groups to genotype and microenvironment features. In individual tumours, loss of a specific HLA allele can remove the presentation window for particular mutations, an event reported across several cancer types.

None of these measurements settles a clinical question by itself. They describe signals that correlate with other features, and their value depends on the quality of the underlying variant calls, expression estimates and HLA typing.

## Questions from repertoire sequencing

Repertoire data address whether particular clones exist and how their frequencies change: tracking a response over time, comparing tissues, or testing whether a signature associated with an exposure is present. The repeated finding is that repertoire state reflects both history (infections, vaccinations) and current selection, but that absolute frequencies in blood are a noisy proxy for what happens in tissue. In a study of 28 colorectal cancer patients, combining peptide–HLA binding with TCRβ repertoire data from tumour-infiltrating lymphocytes gave more specific and more sensitive neoantigen prioritisation than either feature alone (Pham et al., 2024).

## What sequencing alone cannot settle

Three things remain outside reach. Antigen specificity is not measured directly by bulk repertoire sequencing, so claims about what a clone reacts to need orthogonal evidence — binding assays, stimulation experiments or curated databases of antigen-specific receptors. Function is another: an expanded clone is not necessarily an effective one. And causality is generally open: associations between genotypes, signatures and outcomes are best treated as hypotheses for further testing rather than as mechanisms.

| Data type | Question it can address | Common first-pass approach |
|---|---|---|
| Tumour DNA and RNA | Is an immune killing signal present? | Cytolytic score from gene expression |
| HLA typing | Which peptides can be presented? | Four-digit typing with ambiguity status |
| Repertoire | Are specific clones present or expanding? | Clonotype counts, tracked over time |
| Germline immune loci | Is variation associated with immune traits? | Association testing with careful phasing |

*Table 1 — The main immunogenomics data types, the questions they address, and a typical first analysis.*

## On the platform

Immunogenomics runs are built from standard pipelines: nf-core/sarek for variant calling, nf-core/rnaseq for expression, nf-core/hlatyping for HLA typing and nf-core/airrflow for repertoire processing. The immunogenomics-specific steps sit on top of these outputs rather than replacing them.

:::info
**Have your own data?** Omicslab runs immunogenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Rooney MS, Shukla SA, Wu CJ, Getz G, Hacohen N (2015). Molecular and genetic properties of tumors associated with local immune cytolytic activity. *Cell*, 160, 48–61. [doi:10.1016/j.cell.2014.12.033](https://doi.org/10.1016/j.cell.2014.12.033)
- Thorsson V, Gibbs DL, Brown SD, et al. (2018). The immune landscape of cancer. *Immunity*, 48, 812–830.e14. [doi:10.1016/j.immuni.2018.03.023](https://doi.org/10.1016/j.immuni.2018.03.023)
- Charoentong P, Finotello F, Angelova M, et al. (2017). Pan-cancer immunogenomic analyses reveal genotype–immunophenotype relationships and predictors of response to checkpoint blockade. *Cell Reports*, 18, 248–262. [doi:10.1016/j.celrep.2016.12.019](https://doi.org/10.1016/j.celrep.2016.12.019)
- Robins HS, Campregher PV, Srivastava SK, et al. (2009). Comprehensive assessment of T-cell receptor β-chain diversity in αβ T cells. *Blood*, 114, 4097–4109. [doi:10.1182/blood-2009-04-217604](https://doi.org/10.1182/blood-2009-04-217604)
- Yang KL, Phu CD, Chen SP, Wen SH, Lin PY (2026). Human leukocyte antigen study on a cohort of 149 Vietnamese umbilical cord blood samples. *Tzu Chi Medical Journal*, 38(2), 197–202. [doi:10.4103/tcmj.tcmj-d-25-00100](https://doi.org/10.4103/tcmj.tcmj-d-25-00100)
- Pham TMQ, Nguyen TN, Tran Nguyen BQ, et al. (2024). The T cell receptor β chain repertoire of tumor infiltrating lymphocytes improves neoantigen prediction and prioritization. *eLife*, 13, e94658. [doi:10.7554/eLife.94658](https://doi.org/10.7554/eLife.94658)

- Cover image: [Interleukin-4 receptor in complex with interleukin-4, PDB 1IAR](https://commons.wikimedia.org/wiki/File:Interleukin-4_receptor_in_complex_with_interleukin-4_-_1IAR.png) — structural render, Wikimedia Commons, CC0
