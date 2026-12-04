---
slug: genomic-report-structure
title: "The structure of a genomic test report"
description: "A clinical genomic report follows a broadly standard skeleton — specimen and test details, variant findings in HGVS nomenclature, a classification, methods and limitations. This post walks through the sections and what each one is for."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/genomic-report-structure-cover.jpg
---

:::info
A genomic test report is read by people with very different backgrounds — laboratory specialists, clinicians, genetic counsellors, and sometimes the tested person themselves. To make that possible, reports follow a broadly common structure: who and what was tested, which variants were found, how they were classified, how the test was performed, and what it cannot detect. No single format is mandated everywhere, and laboratories differ in layout, but the sections described here appear in most reports, and knowing where to look for each makes a report considerably easier to evaluate.
:::

## Header: patient, specimen and test

The first block identifies the sample and the request. It typically carries the patient identifiers, the specimen type, the accession number, the dates of collection and receipt, the referring provider, and the test that was ordered. Sample-identity errors are a recognised source of laboratory error, so matching the name and date of birth on the report against the requisition is worth the minute it takes. The ordering context also matters: a panel requested for a cardiology indication may cover a different gene set from one requested for oncology, and the reported result only makes sense against the test that was actually performed.

## The result section and variant nomenclature

Findings are described with HGVS nomenclature: the gene, the reference transcript, the coding change and, where relevant, the predicted protein change. A typical line looks like `NM_000059.4:c.6266C>T (p.Thr2089Met)` in the BRCA2 gene. The transcript version is not decoration — the same coding change can have different protein consequences on different transcripts, so a report that omits it leaves room for ambiguity. The result section also states zygosity (heterozygous, homozygous, hemizygous) and, for tumour testing, the variant allele fraction.

## Classification

For sequence variants, most laboratories classify pathogenicity as pathogenic, likely pathogenic, uncertain significance, likely benign or benign, following the ACMG/AMP framework. The framework specifies evidence categories — population frequency, computational prediction, functional data, segregation — but leaves room for judgement, and classifications of the same variant have been reported to differ between laboratories. A reasonable habit is to check which framework version the laboratory used and whether the evidence categories behind the call are shown, not only the final label. For exome and genome sequencing, laboratories may additionally report a defined minimum list of secondary findings under ACMG policy; whether this option is offered, and how it is handled, is described in the laboratory's consent materials.

## Methods, limitations and interpretation

The methods section summarises the platform, the targeted regions or genes, and the analytic performance achieved in the laboratory's own validation. The limitations section is the part most often skipped by readers and the part that most constrains what a negative result means: structural variants below the resolution of the assay, low-level mosaicism, regions of poor coverage, variants outside the ordered genes, and interpretation limits for variants that are novel or still being reclassified. The interpretation section then connects the findings to the clinical indication — disease relevance, expected inheritance, and suggested next steps, which may include testing relatives or confirmatory testing by another method.

| Report section | What it is worth checking |
|---|---|
| Header | Sample identity, specimen type, test ordered matches the indication |
| Result | HGVS with transcript version, zygosity, allele fraction where relevant |
| Classification | Which framework and evidence categories were applied |
| Methods and performance | Genes or regions covered, analytic sensitivity from validation |
| Limitations | What the test does not detect |
| Interpretation | Disease relevance, inheritance, recommended next steps |

*Table 1 — The usual sections of a clinical genomic report and what each one supports.*

![Example template of a clinical sequencing report: specimen details, a results table with nucleotide change, inferred protein change, read depth and classification, followed by interpretation, methods, limitations, comments and authorisation blocks](./imgs/example-clinical-report-template.jpg)

*Figure 1 — The sections of Table 1 as they reach the reader: an example template for a clinical amplicon-panel sequencing report, with specimen details at the top, a variant table carrying nucleotide and protein change, read depth and classification, then interpretation, methods, limitations and comments, ending in the reporting and authorised-by blocks. The layout is laboratory-specific — this one was built for a cancer amplicon assay — but the blocks themselves are the common skeleton described above, including the limitation statement that the test is designed for single-nucleotide variants and indels in the targeted regions and should not be read beyond it. From [Doig et al. (2017), *Genome Medicine* 9:38](https://doi.org/10.1186/s13073-017-0427-z), CC BY 4.0; figure file via [PMC5404673](https://pmc.ncbi.nlm.nih.gov/articles/PMC5404673/), used unchanged.*

Reading a report with these sections in mind takes minutes rather than hours, and it separates the questions the report was designed to answer from the questions it cannot answer. This overview is a reading aid and not a substitute for the reporting standards themselves or for advice from the laboratory that issued the report.

:::info
**Setting up a clinical pipeline?** Omicslab supports validation and reporting on private data. [Contact us](/contact) to discuss scope.
:::

## References

- Richards S, Aziz N, Bale S, et al. Standards and guidelines for the interpretation of sequence variants: a joint consensus recommendation of the American College of Medical Genetics and Genomics and the Association for Molecular Pathology. *Genetics in Medicine.* 2015;17(5):405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- den Dunnen JT, Dalgleish R, Maglott DR, et al. HGVS recommendations for the description of sequence variants: 2016 update. *Human Mutation.* 2016;37(6):564–569. [doi:10.1002/humu.22981](https://doi.org/10.1002/humu.22981)
- Miller DT, Lee K, Abul-Husn NS, et al. ACMG SF v3.2 list for reporting of secondary findings in clinical exome and genome sequencing: a policy statement of the American College of Medical Genetics and Genomics (ACMG). *Genetics in Medicine.* 2023;25(8):100866. [doi:10.1016/j.gim.2023.100866](https://doi.org/10.1016/j.gim.2023.100866)
- Landrum MJ, Lee JM, Benson M, et al. ClinVar: public archive of relationships among sequence variation and human phenotype. *Nucleic Acids Research.* 2016;44(D1):D862–D868. [doi:10.1093/nar/gkv1222](https://doi.org/10.1093/nar/gkv1222)
