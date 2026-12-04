---
slug: trio-analysis
title: "Trio analysis: inheritance filters that narrow the search"
description: "Sequencing a child together with both parents turns a list of variants into a list of transmission patterns. This post describes the inheritance models a trio makes testable, which filters carry the most weight, and where they can mislead."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/trio-analysis-cover.jpg
---

:::info
A trio — an affected child sequenced together with both biological parents — converts a variant list into statements about transmission: which variants are new, which were inherited, and in what phase. De novo detection is the best-known use, but the same structure resolves recessive compound-heterozygous calls and X-linked patterns that a single sample cannot. The filters are probabilistic, not certain, and each has documented ways of misleading.
:::

## What a trio adds over a single sample

With only a child's exome, every rare variant is equally unexplained: nothing distinguishes a variant that the child is the first in the family to carry from one inherited from a healthy parent. Adding the parents' genotypes changes this. A variant absent in both parents is a candidate de novo event; a variant in the father and in the affected son is inconsistent with strict X-linked dominant inheritance; two rare variants in the same gene, each inherited from one parent, can be phased into a compound-heterozygous recessive explanation.

The idea predates cheap exomes: the first full family-based sequencing study of a quartet estimated de novo mutation rates and inheritance directly from whole genomes (Roach et al., 2010). Within a year, trio exomes were used to identify de novo mutations in a sizeable cohort of individuals with intellectual disability (de Ligt et al., 2012).

## The filters that carry the most weight

De novo filtering is the most powerful and the most fragile. It is powerful because a new damaging variant in a known neurodevelopmental gene is, in most cases, a strong candidate for the cause of the phenotype. It is fragile because de novo calls concentrate errors: mapping artefacts, low coverage and allele-balance anomalies all mimic non-inheritance. Modern callers model this explicitly, but any de novo shortlist still needs manual review of read evidence before it is reported.

![A de novo variant in a trio: pedigree and Sanger traces](./imgs/trio-de-novo-pedigree.jpg)

*Figure 1 — A de novo variant in a trio: the affected child carries the variant while both parents and the unaffected siblings do not, shown by the pedigree and the Sanger traces. Image: [Matthis Synofzik](https://commons.wikimedia.org/wiki/File:Pedigree-and-electropherogram-of-de-novo-KCND3-mutation-Pedigree-of-the-Belgian-family.jpg), Wikimedia Commons, CC BY 4.0.*

Inheritance-model filters for recessive disease depend on phase and completeness. A compound-heterozygous explanation requires that the two variants lie on different copies of the chromosome, which trio data provide directly through the parents' genotypes. But the filter assumes the parents are unrelated and both alleles were transmitted; consanguinity, uniparental disomy and reduced penetrance in a carrier parent all break that assumption. Review papers on de novo mutation in rare disease set out these patterns and their limits systematically (Veltman and Brunner, 2012).

![True homozygosity versus compound heterozygosity](./imgs/trio-homozygous-vs-compound-het.png)

*Figure 2 — The two recessive configurations a trio can distinguish: the same variant on both copies (true homozygosity) versus two different variants on opposite copies (compound heterozygosity). Diagram: [Mtomanel](https://commons.wikimedia.org/wiki/File:True_homozygous_versus_compound_heterozygous.png), Wikimedia Commons, CC BY-SA 4.0.*

## What large trio cohorts have shown

Population-scale trio data sharpened the priors used in filtering. A study of 1,548 Icelandic trios measured how de novo mutation counts increase with paternal age and characterised the mutation spectrum across the genome (Jónsson et al., 2017). Clinically, large trio collections continue to establish new disease genes, and the observed de novo burden per child is stable enough to serve as a filter: a candidate de novo variant in a gene with an unusually high observed de novo rate is read differently from one in a gene with none.

| Inheritance model | What the trio filter checks | Documented caveats |
|---|---|---|
| De novo dominant | Variant absent from both parents | Artefacts, parental mosaic or germline mosaicism, reduced penetrance |
| Autosomal recessive, compound heterozygous | Variants in trans, one per parent | Consanguinity, shared haplotypes, carrier parents with mild features |
| Autosomal recessive, homozygous | Variant inherited from both parents | Common in consanguineous families; can mask compound-heterozygous truth |
| X-linked | Transmission pattern by parent and child sex | X-inactivation skew; affected carrier females exist |
| Mitochondrial | Maternal transmission pattern | Heteroplasmy levels differ across tissues |

*Table 1 — Inheritance filters a trio enables, with the caveats reported in clinical and population studies.*

## Where the filters mislead

Every filter trades sensitivity for specificity. De novo-only filtering misses inherited causes; strict recessive filtering discards dominant cases; and phenotype-agnostic frequency filters are agnostic to anything the databases do not know yet. Parental mosaicism is a recurring exception to the "absent in parents" rule: a variant present in a small fraction of a parent's cells can transmit and appear absent at standard read depths.

Family structure also matters practically. A trio assumes both parents are the biological parents, and sample mix-ups or non-paternity are usually detected by the same kinship checks that confirm the pedigree — which is why those checks belong in the validation of any clinical trio workflow, alongside the regulatory question of what may be reported to families about parental findings.

## Practice

The example classifies eight trio genotypes into de novo, recessive homozygous, compound heterozygous and inherited, using only the three-way genotype comparison a clinical filter performs.

![Workflow: input VCF through filter and inheritance to a shortlist table](./imgs/clinical-variant-workflow.svg)

*Figure — The trio post covers the inheritance step: after frequency and consequence filtering, genotypes in the child and both parents decide which model each variant fits.*

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run trio
```

Expected output — one row per variant, with the model it fits:

| VARIANT | GENE | FATHER | MOTHER | CHILD | CLASSIFICATION |
|---|---|---|---|---|---|
| v1 | GENE_A | 0/0 | 0/0 | 0/1 | de novo |
| v2 | GENE_B | 0/1 | 0/1 | 1/1 | recessive homozygous (both parents carriers) |
| v3 | GENE_C | 0/1 | 0/0 | 0/1 | inherited from father |
| v4 | GENE_D | 0/0 | 0/1 | 0/1 | inherited from mother |
| v5 | GENE_E | 0/1 | 0/0 | 0/1 | compound het (in trans, one per parent) |
| v6 | GENE_E | 0/0 | 0/1 | 0/1 | compound het (in trans, one per parent) |
| v7 | GENE_F | 0/0 | 0/0 | 0/0 | not in child |
| v8 | GENE_G | 0/1 | 0/1 | ./. | uninformative (no call in child) |

*Expected output of `pixi run trio` — `8 variants, 1 de novo, 2 compound het`.*

- The compound-het verdict needs both variants together: v5 and v6 alone would each look like an ordinary inherited heterozygote; only their combination — one per parent, in the same gene — makes them in trans.
- De novo (v1) is the highest-weight filter for dominant disease, and the one most exposed to parental mosaicism: a variant in a small fraction of a parent's cells can look absent at standard read depth.
- Rows like v7 and v8 are the honest part of the output: a reference call or a missing genotype is uninformative, not evidence of absence.
- Genotype logic alone does not decide anything — penetrance, phenotype and the pedigree's own consistency are checked after this table, not by it.

Full example: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## On the platform

`nf-core/raredisease` supports family-based analysis with pedigree-aware calling and inheritance-aware filtering for small variants, structural variants and mitochondrial variants, and documents its parameters publicly at [nf-co.re/raredisease](https://nf-co.re/raredisease). Validation of the configured pipeline against a laboratory's own reference trios remains the laboratory's responsibility before clinical use.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Roach et al. (2010), *Science* — [doi:10.1126/science.1186802](https://doi.org/10.1126/science.1186802)
- de Ligt et al. (2012), *Nature* — [doi:10.1038/nature10941](https://doi.org/10.1038/nature10941)
- Veltman and Brunner (2012), *Nature Reviews Genetics* — [doi:10.1038/nrg3294](https://doi.org/10.1038/nrg3294)
- Jónsson et al. (2017), *Nature* — [doi:10.1038/nature24018](https://doi.org/10.1038/nature24018)
