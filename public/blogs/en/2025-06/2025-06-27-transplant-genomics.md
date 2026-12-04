---
slug: transplant-genomics
title: "Transplant genomics: donor-derived cell-free DNA in blood"
description: "Cell death in a transplanted organ releases donor DNA fragments into the recipient's blood, and their fraction can be measured from plasma sequencing. This post explains the measurement, what the early studies reported, and why interpretation is deliberately careful."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/transplant-genomics-cover.jpg
---

:::info
A transplanted organ carries a genome different from the recipient's, so cell death in the graft leaves a trace: donor-derived cell-free DNA (dd-cfDNA) circulating in plasma. Measuring that trace has become one of the main genomics applications in transplantation monitoring research. The measurement is technically well characterised, but what an elevated fraction means is a question that the literature answers with care rather than with a single rule.
:::

## What donor-derived cfDNA is

All plasma carries cell-free DNA released from dying cells throughout the body. After transplantation, a small part of it comes from the graft. Because donor and recipient genomes differ at millions of positions, those fragments can be told apart by genotyping: a pretransplant donor–recipient pair of samples establishes the discriminating SNP set, and sequencing of post-transplant plasma then estimates what fraction of cfDNA carries donor alleles. Targeted approaches measure a few hundred informative SNPs; untargeted approaches count non-recipient reads genome-wide.

![Where donor-derived and recipient-derived cell-free DNA come from after organ transplantation](./imgs/transplant-dd-cfdna-distribution.jpg)

*Figure — Why there are two genomes' worth of cfDNA in one tube: fragments from the transplanted organ (black symbols) enter the blood alongside fragments from the recipient's own cells (blue symbols), and for a kidney transplant donor-derived DNA also appears in urine from the donor-derived urinary tract. The mixture in blood is what genotyping separates into a donor fraction. Source: Martuszewski A, Paluszkiewicz P, Król M, Banasik M, Kępińska M (2021), Donor-Derived Cell-Free DNA in Kidney Transplantation as a Potential Rejection Biomarker, Journal of Clinical Medicine, [Figure 1](https://doi.org/10.3390/jcm10020193); CC BY 4.0.*

The result is a fraction — typically around or below one percent in stable recipients, as reported across organ types. The quantity reflects cell death in the graft, not a specific diagnosis: rejection, infection and other forms of injury can all raise it.

## What the early studies reported

A foundational heart-transplant study used genome-wide counting of donor-derived reads and reported that fractions rose with biopsy-detected rejection, in some cases before histological evidence was available. A later study in lung transplantation, where biopsy surveillance is particularly invasive, reported elevated fractions in association with both rejection and infection — an early demonstration that the signal is not rejection-specific. In kidney transplantation, the DART study reported that dd-cfDNA fractions were higher in patients with active rejection, especially antibody-mediated rejection, than in those with stable graft function.

Together these studies established the direction of the association and its organ-specific magnitudes. They also, implicitly, established its limits: the same elevation appears under different causes of graft injury.

## Why interpretation is careful

Three properties of the measurement drive careful interpretation. First, specificity: because several conditions raise dd-cfDNA, an elevated fraction indicates graft injury but does not identify its type; distinguishing rejection from infection requires clinical context and, in many protocols, biopsy. Second, thresholds: reported cut-offs differ by organ and by assay, and values near the threshold carry little discriminating power. Third, kinetics: the fraction reflects recent cell death, so timing relative to treatment matters, and a falling value during therapy is informative in a way that a single value is not.

Assay differences matter as well. Targeted SNP panels and whole-genome counting yield fractions that are not strictly interchangeable, and differences in error handling — using unique molecular identifiers to suppress sequencing errors at the low fractions involved — affect the floor of detection. A validation study of a clinical-grade assay reported consistent performance across transplant types, which is a prerequisite for comparisons, but platforms still differ in what they measure.

## The assay pieces

For laboratories implementing the measurement, the components are stable: a pretransplant genotyping reference, plasma cfDNA extraction with quality controls, sequencing or digital PCR for the informative sites, and error-aware counting. The analytical work is mostly in calling the donor fraction robustly at low concentrations and in reporting it with the uncertainty the depth supports.

| Organ | Study context | Reported association |
|---|---|---|
| Heart | Genome-wide donor read counting | Higher fractions with biopsy-detected rejection |
| Lung | Longitudinal plasma sequencing | Elevated fractions with rejection and with infection |
| Kidney | DART observational study | Higher fractions in active rejection, notably antibody-mediated |

*Table 1 — Early organ-level studies of donor-derived cfDNA and the associations they reported.*

:::info
**Have your own data?** Omicslab runs immunogenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Snyder TM, Khush KK, Valantine HA, Quake SR (2011). Universal noninvasive detection of solid organ transplant rejection. *Proceedings of the National Academy of Sciences*, 108, 6229–6234. [doi:10.1073/pnas.1013924108](https://doi.org/10.1073/pnas.1013924108)
- De Vlaminck I, Martin L, Kertesz M, et al. (2015). Noninvasive monitoring of infection and rejection after lung transplantation. *Proceedings of the National Academy of Sciences*, 112, 13318–13323. [doi:10.1073/pnas.1517494112](https://doi.org/10.1073/pnas.1517494112)
- Bloom RD, Bromberg JS, Poggio ED, et al. (2017). Cell-free DNA and active rejection in kidney allografts. *Journal of the American Society of Nephrology*, 28, 2221–2232. [doi:10.1681/asn.2016091034](https://doi.org/10.1681/asn.2016091034)
- Grskovic M, Hiller DJ, Ely LK, et al. (2016). Validation of a clinical-grade assay to measure donor-derived cell-free DNA in solid organ transplant recipients. *The Journal of Molecular Diagnostics*, 18, 876–889. [doi:10.1016/j.jmoldx.2016.07.003](https://doi.org/10.1016/j.jmoldx.2016.07.003)

- Cover image: [Blood research laboratory](https://commons.wikimedia.org/wiki/File:Blood_Research-_Saving_Lives_(8487)_(9759258714).jpg) — NIH/NIDDK, Wikimedia Commons, Public domain
