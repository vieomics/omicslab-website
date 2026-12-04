---
slug: pharmacogenomics-basics
title: "Pharmacogenomics: star alleles, diplotypes and what a report can say"
description: "Pharmacogenomic testing names haplotypes of drug-metabolism genes, pairs them into a diplotype and derives a predicted phenotype. This post explains the nomenclature, the activity scores behind it, and the technical limits that a report should state."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/pharmacogenomics-basics-cover.jpg
---

:::info
Pharmacogenomics uses inherited variation to anticipate how a person may respond to a medicine. Star alleles give names to haplotypes of a pharmacogene, a diplotype pairs the two alleles, and a phenotype follows from an activity score. The interpretation is only as reliable as the allele definitions and the assay's ability to resolve them.
:::

## Star alleles are haplotypes, not single variants

A star allele is a named haplotype of a pharmacogene: a particular combination of variants that travel together on one chromosome. The nomenclature is maintained by PharmVar, and each gene has a set of core variants that define its alleles. Suballeles add further variants within a haplotype.

`*1` is usually the reference allele and is conventionally assigned normal function, but that is a naming convention rather than a measurement. An allele is only excluded if the assay detects its defining variant. A panel that tests a handful of positions cannot report *1/*1 with confidence, because an untested allele may still be present. Reports should state which alleles the assay can and cannot detect.

## From diplotype to phenotype

A diplotype is the pair of alleles a person carries, one from each chromosome: for example, CYP2D6 *1/*4. Each allele has an activity value, and the activity score is the sum of the two. For CYP2D6, *1 and *2 are assigned 1, while *4 and *5 are assigned 0. A *1/*4 diplotype therefore scores 1, *4/*4 scores 0 and *1/*1 scores 2. A duplication of a functional allele, written *1xN, raises the score above 2.

CPIC maps these scores to phenotype terms such as poor, intermediate, normal and ultrarapid metaboliser, and then to drug-specific recommendations. The terms are useful shorthand, but they describe an expected metabolic capacity, not a measured enzyme activity. A strong CYP2D6 inhibitor can make a genetically normal metaboliser behave like a poor metaboliser, a phenomenon called phenoconversion. Liver disease, age and adherence add further variation.

![Clinical pharmacogenomics workflow from genotype result through diplotype and phenotype to a reporting priority](./imgs/pharmacogenomics-genotype-to-report.jpg)

*Figure — The path from a genotype result to a clinical action. Variants are translated into haplotypes, the diplotype is translated into a phenotype (CYP2D6 *1/*4 → intermediate metaboliser), and a priority decision determines whether the result is reported with dosing guidance and decision support, or with drug–gene information and patient education alone. The genotype-to-phenotype step depends on the allele definitions and on what the assay could resolve. From [Crews et al. (2012)](https://doi.org/10.1038/clpt.2012.120), *Clinical Pharmacology & Therapeutics*, CC BY 3.0; file via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intermediate_Metabolizer_Genotype_to_Reporting_example.jpg).*

## Genes and the contexts they inform

The genes most often tested illustrate different kinds of evidence. CYP2D6 and CYP2C19 affect drug activation and clearance, DPYD and TPMT/NUDT15 predict toxicity risk, and HLA-B alleles predict immune-mediated hypersensitivity.

| Gene | Example alleles | Clinical context | Technical note |
|---|---|---|---|
| CYP2D6 | *4, *5, *10, *1xN | Opioids, tamoxifen, some antidepressants | Copy-number changes and hybrids with CYP2D7/2D8 |
| CYP2C19 | *2, *3, *17 | Clopidogrel, proton-pump inhibitors, voriconazole | Common alleles; *17 affects expression |
| DPYD | *2A, c.2846A>T, c.1236G>A | Fluoropyrimidine toxicity | Risk alleles are not all star alleles |
| TPMT, NUDT15 | *2, *3A, *3C; NUDT15 *2, *3 | Thiopurine toxicity | Both genes need to be interpreted |
| HLA-B | *57:01, *15:02 | Abacavir, carbamazepine | Requires HLA typing or imputation |

*Table 1 — Examples of pharmacogenes, the alleles commonly tested and the main technical caveat.*

## Where short-read tests struggle

CYP2D6 is the clearest example. The gene sits next to the highly similar pseudogenes CYP2D7 and CYP2D8, and alleles include whole-gene deletions (*5), duplications and gene-pseudogene hybrids. Short reads have difficulty mapping to the gene, phasing variants onto the correct copy and resolving structural alleles. Exome capture may not cover the region evenly. WGS improves coverage but still needs a caller designed for the locus, and some alleles are best resolved by long-read sequencing, targeted long-range PCR or MLPA.

Other limitations are more general. A panel tests common alleles and may miss rare loss-of-function variants. Different guidelines can assign different recommendations for the same diplotype. Allele frequencies vary between populations, so a panel designed for one ancestry group may perform less well in another. HLA-B typing from short reads is possible but requires dedicated tools.

## What a report should contain

A useful report states the gene, the allele-definition version, the diplotype, the predicted phenotype and the activity score. It names the drug and the guideline source, gives the recommendation with its evidence level, and lists the alleles the assay did not test. It should also mention phenoconversion, interacting medicines and the possibility of a rare or structural allele that the method cannot exclude.

The report is an interpretation aid, not a prescription. Clinical use requires an accredited laboratory, validated thresholds and compliance with local regulation; in Vietnam, laboratory testing is regulated by the Ministry of Health, and ISO 15189 accreditation is the recognised quality standard for medical laboratories. Confirmatory testing is appropriate when the result conflicts with the clinical picture or when a structural allele is suspected.

## Practice

The example resolves three diplotypes — `CYP2C19 *1/*2`, `CYP2D6 *4/*10` and `DPYD *1/*2A` — from a ten-row star-allele table to summed activity and a metabolizer phenotype.

Clone the repository first and run the example from its folder:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run pgx
```

Expected output — one row per call:

| GENE | DIPLOTYPE | ALLELES | ACTIVITY | PHENOTYPE |
|---|---|---|---|---|
| CYP2C19 | *1/*2 | *1=normal, *2=loss_of_function | 1 | intermediate metabolizer |
| CYP2D6 | *4/*10 | *4=loss_of_function, *10=decreased_function | 0.5 | intermediate metabolizer |
| DPYD | *1/*2A | *1=normal, *2A=loss_of_function | 1 | intermediate metabolizer |

*Expected output of `pixi run pgx` — `activity = sum of the two allele activities (simplified CPIC-style)`.*

- The lookup is per allele, not per variant: `*10` is defined by its own variant set, and the diplotype is the pair of star alleles the assay reports.
- Activity is additive: one loss-of-function copy halves the score, two impaired copies at CYP2D6 leave 0.5, and the same total can arise from different allele pairs.
- The phenotype thresholds are a simplified CPIC-style teaching model — real reporting uses the gene-specific CPIC/DPWG tables, and the same diplotype is not interpreted the same way in every gene.
- All three examples are called `intermediate metabolizer`, which is a reminder that the phenotype label compresses a range of activity, not a measurement of enzyme rates.

Full example: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## On the platform

`nf-core/sarek` produces germline variant calls that can serve as the input to a pharmacogenomic interpretation, and the pipeline is documented at [nf-co.re/sarek](https://nf-co.re/sarek). Star-allele assignment itself is a separate step performed by a dedicated tool such as PharmCAT; structural alleles at CYP2D6 may require a copy-number or long-read assay. On Omicslab, sarek runs as an Analysis job, and the pharmacogenomic interpretation is reviewed separately rather than reported automatically.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Relling and Klein (2011), *Clinical Pharmacology & Therapeutics* — [doi:10.1038/clpt.2011.84](https://doi.org/10.1038/clpt.2011.84)
- Crews et al. (2021), *Clinical Pharmacology & Therapeutics* — [doi:10.1002/cpt.2149](https://doi.org/10.1002/cpt.2149)
- Gaedigk et al. (2020), *Clinical Pharmacology & Therapeutics* — [doi:10.1002/cpt.1643](https://doi.org/10.1002/cpt.1643)
- Mallal et al. (2008), *New England Journal of Medicine* — [doi:10.1056/NEJMoa0706135](https://doi.org/10.1056/NEJMoa0706135)
- Scott et al. (2013), *Clinical Pharmacology & Therapeutics* — [doi:10.1038/clpt.2013.105](https://doi.org/10.1038/clpt.2013.105)
