---
slug: hla-typing-basics
title: "HLA typing from sequencing data: methods and remaining ambiguity"
description: "The HLA genes are among the hardest loci to genotype from short reads. This post outlines why, how read-based and assembly-based typing approaches work, and where ambiguity remains even with high-throughput data."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/hla-typing-basics-cover.jpg
---

:::info
The human leukocyte antigen (HLA) genes encode the proteins that present peptides to T cells, and the HLA genotype is part of many immunogenomics analyses. Sequencing has largely replaced serological typing, but the HLA loci are among the hardest to genotype from short reads. This post outlines why that is, how the main computational approaches work, and which ambiguities remain even with high-throughput data.
:::

## Why HLA typing is its own problem

The classical class I genes (HLA-A, -B, -C) and class II genes are the most polymorphic coding loci in the human genome. The IPD-IMGT/HLA database currently lists tens of thousands of alleles, and new ones are described regularly. Many alleles differ at only a few nucleotides, and those differences are concentrated in the exons that encode the peptide-binding domain — exons 2 and 3 for class I.

![Structure of an MHC class I molecule with its peptide-binding groove](./imgs/hla-mhc-class-i-structure.svg)

*Figure — The protein those exons encode: the α1 and α2 domains form the peptide-binding groove (magenta), α3 reaches down to the transmembrane segment, and β2-microglobulin sits beside the α chain. Alleles that differ only in the sequences encoding these groove domains are the ones a short read cannot separate. Source: Wikimedia Commons, [File:MHC Class 1.svg](https://commons.wikimedia.org/wiki/File:MHC_Class_1.svg); author atropos235, CC BY 2.5.*

Short reads of 100–150 bases that cover those exons cannot always be assigned to one allele, especially when a sample carries two similar alleles. Reads from these regions also align poorly or incorrectly against a standard genome reference, which contains one haplotype rather than the full range of alleles. Genotyping therefore has to be treated as a separate step with its own reference data and its own assumptions.

## Read-based and assembly-based approaches

Published methods fall into two broad families. Read-based methods align reads against a curated HLA reference or summarise them as k-mers, then match that evidence to an allele database. Assembly-based methods first build a consensus sequence of the typed exons from the reads and only then search the database.

![Read-based HLA typing: extracting informative reads, matching them to allele databases and building a consensus](./imgs/hla-read-based-typing-fufihla.jpg)

*Figure — A read-to-database typing workflow, shown from a long-read implementation because the logic is the same: (a) informative reads are extracted and mapped to all alleles of the six classical genes, the best-supported allele pair per gene becomes the template, reads are assigned to each template allele, a consensus is built for both, and a final alignment against the allele database yields the calls; (b) when two alignments compete, the variants in the overlapping region are used to prefer the allele explained by a real SNP rather than a sequencing error. Source: Hu J, Qin Q, Li H, Zhou Y (2026), FuFiHLA: a tool for full-field HLA typing from long-read data, Bioinformatics, [Figure 1](https://doi.org/10.1093/bioinformatics/btag231); CC BY 4.0.*

OptiType is a representative enumeration approach: it considers candidate allele pairs for class I and reports the combination that best explains the observed reads, in four-digit resolution. xHLA takes whole-genome or whole-exome reads through a staged alignment against a comprehensive HLA reference and reports both class I and class II calls. ATHLATES works the other way around, assembling alleles de novo from whole-genome data. Which method is suitable depends on the input: RNA-seq only sees expressed alleles and is affected by allelic imbalance, while whole-genome data covers all loci but at exome-like depth for the HLA region unless deliberately enriched.

## Where ambiguity remains

A four-digit call made from exon-limited data is often ambiguous in a formal sense: several allele combinations explain the reads equally well because they differ outside the typed exons. The database handles this by grouping alleles that are identical across the exons encoding the antigen-binding domain (G groups), and a pipeline may report such a group rather than a single allele. Zygosity can be unclear for the same reason when one allele is transcribed much more strongly than the other.

Sequence spanning the full genes resolves most of this, which is where long-read sequencing has been applied. Under the budgets and workflows in common use, however, short-read typing with exon-level resolution is still widespread, so the distinction between a unique four-digit call and an allele group matters when results are compared.

## Agreement between methods

Comparisons of typing tools report high concordance at two-digit resolution and lower concordance at four-digit resolution, with the extent depending on input data type, coverage and database version. In the analyses described here, the tool version and database release are recorded with every HLA call.

| Input data | Typical achievable resolution | Example tools | Main limitation |
|---|---|---|---|
| RNA-seq | Four-digit class I, when the gene is expressed | OptiType | Only expressed alleles; allelic imbalance |
| Whole genome or exome | Four-digit class I and II, sometimes ambiguous | xHLA, ATHLATES | Exons only; ambiguity from shared exon sequences |
| Targeted HLA capture | High across more exons | Panel-specific pipelines | Panel design determines what is typed |
| Long reads | Full genes, phased | Assembly plus database matching | Cost and read depth |

*Table 1 — Common input types for HLA typing and what they can deliver under favourable conditions.*

## On the platform

nf-core/hlatyping runs OptiType-based typing on RNA-seq and whole-exome data, and it is used as a standard entry point for class I typing alongside variant-calling and expression pipelines. Database release and ambiguity status are part of what is returned, not extras.

:::info
**Have your own data?** Omicslab runs immunogenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Robinson J, Mistry K, McWilliam H, et al. (2015). The IPD and IMGT/HLA database: allele variant databases. *Nucleic Acids Research*, 43, D423–D431. [doi:10.1093/nar/gku1161](https://doi.org/10.1093/nar/gku1161)
- Szolek A, Schubert B, Mohr C, et al. (2014). OptiType: precision HLA typing from next-generation sequencing data. *Bioinformatics*, 30, 3310–3317. [doi:10.1093/bioinformatics/btu548](https://doi.org/10.1093/bioinformatics/btu548)
- Xie C, Yeo ZX, Wong M, et al. (2017). Fast and accurate HLA typing from short-read next-generation sequence data with xHLA. *Proceedings of the National Academy of Sciences*, 114, 8059–8064. [doi:10.1073/pnas.1707945114](https://doi.org/10.1073/pnas.1707945114)
- Boegel S, Löwer M, Schäfer M, et al. (2012). HLA typing from RNA-Seq sequence reads. *Genome Medicine*, 4, 102. [doi:10.1186/gm403](https://doi.org/10.1186/gm403)

- Cover image: [MHC class I molecule, PDB 1A1M](https://commons.wikimedia.org/wiki/File:MHC_Class_I_molecule_b5301_complexed_with_peptide_TPYDINQML_from_GAG_protein_of_HIV2_-_1A1M.png) — structural render, Wikimedia Commons, CC0
