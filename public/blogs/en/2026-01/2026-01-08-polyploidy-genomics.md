---
slug: polyploidy-genomics
title: "Polyploid genomes: why variant calling gets harder"
description: "In polyploid crops a variant is not present or absent but a dosage; a note on subgenomes, pairing behaviour, and what diploid-oriented calling pipelines get wrong in tetraploids and hexaploids."
authors: [vieomics]
tags: [plant-genomics, polyploidy-genomics, article]
image: ./imgs/polyploidy-genomics-cover.jpg
---

:::info
Many of the world's staple crops are polyploid: potato is tetraploid, bread wheat is hexaploid, strawberry octoploid. Polyploidy is no rare exception — Ramsey and Schemske estimated that flowering-plant lineages have reached polyploidy repeatedly through history — but it complicates every step that diploid pipelines treat as solved. A variant is no longer present or absent but a dosage among several copy-number states, and dosage errors propagate into GWAS, genomic prediction and diversity analyses. This note sets out where the difficulty comes from and what dose-aware analysis does about it.
:::

## Four copies, five dosage classes

In a diploid, a biallelic site has three genotype classes. In a tetraploid it has five: nulliplex, simplex, duplex, triplex and quadruplex, reflecting how many of the four chromosome copies carry the alternative allele. A read-based caller must now decide not only whether the alternative allele is present, but how many copies carry it, from data where sampling noise is proportional to ploidy. Dosage matters because it is not nuisance information: an allele in simplex dosage acts differently from the same allele in duplex dosage, and selecting on a marker that cannot distinguish the two discards exactly the layer breeding wants to use. Discrete dosage scores drawn from SNP arrays carry this uncertainty silently, and the probabilistic-genotype approaches reviewed by Bourke et al. exist because that silence is part of the problem.

## Subgenomes and pairing behaviour

Polyploid genomes are rarely uniform. An allopolyploid carries distinct subgenomes that pair like diploids, so a variant's behaviour depends on which subgenome it sits in; an autopolyploid has no such separation, and homologues pair at random or preferentially. Between these poles lie segmental cases where pairing behaviour varies by chromosome, as polymapR was built to detect and correct for. Subgenome identity is therefore an input to the analysis rather than a label attached afterwards, and treating it that way changes what the data can support. The same marker can require a different model in one chromosome region than in another, which is a modelling decision, not a detail — and one that most diploid-oriented pipelines have no place to express.

| Step | Diploid assumption | Consequence when carried into a polyploid |
|---|---|---|
| Genotype likelihoods | Two copies per locus | Alternative copy-number states are mis-scored |
| Variant filters | Heterozygosity near 0.5 is expected | Duplex and triplex sites are removed as artefacts |
| Allele frequency estimates | Biallelic diploid counts | Dosage uncertainty inflates variance |
| GWAS model | One effect per marker | Simplex and dosage effects are confounded |

*Table 1 — Diploid assumptions, and what each one does when carried into polyploid data.*

## Dose-aware analysis

Tools built for polyploids handle the problem at different layers. For SNP-array data, dosage calling methods such as fitPoly estimate copy number probabilistically before mapping; polymapR constructs linkage maps from dosage scores in outcrossing polyploids; and GWASpoly, described by Rosyara et al. on potato, models distinct modes of polyploid gene action — additive, simplex-dominant and others — rather than one effect per marker. For Illumina short-read data, the workflow documented by Solano-González et al. on *Coffea arabica* walks through read-based variant calling in a tetraploid genome end to end. Each layer exists because the diploid default breaks there, and results in our experience depend on matching the layer to the data at hand.

:::info
**Have your own data?** Omicslab runs plant and agricultural genomics on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Ramsey & Schemske (1998), *Annual Review of Ecology and Systematics* — [doi:10.1146/annurev.ecolsys.29.1.467](https://doi.org/10.1146/annurev.ecolsys.29.1.467)
- Bourke et al. (2018), *Bioinformatics* — [doi:10.1093/bioinformatics/bty371](https://doi.org/10.1093/bioinformatics/bty371)
- Rosyara et al. (2016), *The Plant Genome* — [doi:10.3835/plantgenome2015.08.0073](https://doi.org/10.3835/plantgenome2015.08.0073)
- Solano-González et al. (2026), *Current Protocols* — [doi:10.1002/cpz1.70514](https://doi.org/10.1002/cpz1.70514)
