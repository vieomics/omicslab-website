---
slug: liquid-biopsy-ctdna
title: "Circulating tumour DNA: what a liquid biopsy can and cannot support"
description: "Circulating tumour DNA is a small fraction of the cell-free DNA in plasma. This post describes what the test measures, which clinical questions it can support, and why a negative result does not exclude cancer."
tags: [cancer-genomics, article]
authors: [vieomics]
image: ./imgs/liquid-biopsy-ctdna-cover.jpg
---

:::info
Circulating tumour DNA (ctDNA) is tumour-derived cell-free DNA in plasma. Its fraction can be very low, and detection depends on how much the tumour sheds, how sensitive the assay is and how the sample was handled. In some settings ctDNA supports genotyping and monitoring; it does not replace tissue in all of them.
:::

## What is in the tube

Cell-free DNA in plasma comes mainly from apoptotic and necrotic cells, including tumour and haematopoietic cells. Most fragments are around 150–200 base pairs. The tumour-derived fraction varies widely: it can exceed 10% in advanced disease and fall below 0.1% after surgery or in early-stage disease.

![Where ctDNA comes from and how it sits among the other DNA in plasma](./imgs/ctdna-in-circulation.png)

*Figure — The blood draw contains more than ctDNA: the figure shows the three release routes proposed for tumour-derived DNA — apoptosis, necrosis and secretion — and those tumour-derived molecules (ctDNA) mixing with cfDNA from normal cells, phagocytes and circulating tumour cells; the tube on the right shows where each fraction ends up after centrifugation, with ctDNA recovered from the plasma layer. Source: Wikimedia Commons, [File:CtDNA in circulation.png](https://commons.wikimedia.org/wiki/File:CtDNA_in_circulation.png); author Racheljunewong, CC BY-SA 4.0.*

The pre-analytical steps matter as much as the sequencing. Blood is usually collected in EDTA or a cell-stabilising tube, plasma is separated within a few hours, and the plasma is separated from any remaining cells before storage. Delayed processing or haemolysis releases genomic DNA from white cells, dilutes the tumour signal and can create false positives. These steps should be recorded.

## What it can support

The clearest use is genotyping when tissue is unavailable, insufficient or too old for a fresh biopsy. In non-small-cell lung cancer, plasma testing can identify activating EGFR variants and the T790M resistance variant. Some plasma assays have regulatory approval for specific indications, and professional guidelines describe when plasma may substitute for tissue.

ctDNA can also support monitoring. After resection, detectable ctDNA has been associated with a higher risk of relapse, and in the TRACERx study, ctDNA analysis depicted the evolutionary trajectory of early-stage lung cancer. During treatment, a falling ctDNA fraction may precede a radiological response, although the evidence differs by tumour type.

Multicancer early detection is a different proposition. Research programmes have shown that multi-analyte blood tests can detect some cancers, but sensitivity is strongly stage-dependent and the clinical benefit of screening has not been established for most tests. A positive result needs diagnostic confirmation; a negative result does not rule out cancer.

![Conventional biopsy compared with liquid biopsy across tumour progression](./imgs/ctdna-clinical-applications.png)

*Figure — The sampling problem liquid biopsy is meant to ease: a conventional biopsy takes one tissue sample at one time point and cannot follow the tumour (top row), while a blood draw can be repeated at each stage — transformation, growth of the primary tumour, regression under treatment, relapse and metastasis — and returns a mixture of normal DNA and ctDNA whose tumour clones shift as the disease evolves (bottom row). Source: Wikimedia Commons, [File:Clinical applications of ctDNA.png](https://commons.wikimedia.org/wiki/File:Clinical_applications_of_ctDNA.png); author Anmery, CC BY-SA 4.0.*

| Use case | What the evidence supports | Main caveat |
|---|---|---|
| Genotyping when tissue is unavailable | Actionable variants in some advanced cancers | Low shedding can produce a false negative |
| Resistance testing | Emerging resistance variants during treatment | Not all resistance mechanisms are detectable |
| Minimal residual disease | Risk stratification after resection | Optimal timing and assay are not settled |
| Treatment monitoring | Trends may precede imaging changes | Evidence varies by tumour type |
| Early detection | Detection of some cancers in research cohorts | Stage-dependent sensitivity; benefit unproven |

*Table 1 — Clinical uses of ctDNA and the limitations that accompany each one.*

## The analytical problem

A ctDNA variant may be present in only a few of thousands of DNA molecules. Detecting it requires deep sequencing, molecular barcodes or duplex reads to suppress background errors, and a limit of detection that is stated. A targeted panel can reach a lower limit of detection than a broad panel.

Clonal haematopoiesis is a recurring confounder. Age-related haematopoietic clones can carry DNMT3A, TET2 or ASXL1 variants that appear in plasma without any tumour. A matched white-blood-cell sample helps distinguish them.

## A negative result is not absence

The negative predictive value of ctDNA is limited by tumour shedding. A small, localised tumour may release too little DNA to detect, and the same tumour may shed more or less at different times. A negative result therefore cannot be used to withhold treatment or to declare remission on its own. Imaging, histology and clinical follow-up remain part of the assessment.

The assay's limit of detection, the volume of plasma, the panel content and the timing of collection all influence the result. A test that is adequate for resistance testing in advanced disease may be inadequate for residual disease after surgery. Reports should state these parameters rather than presenting a negative as a clean bill of health.

## Reporting and clinical use

A ctDNA report should name the assay, the genes covered, the limit of detection and the variants found, with allele frequencies and quality metrics. It should state which variants were not assessed and whether a white-cell control was used. The interpretation should consider tumour type, stage, treatment history and imaging.

Clinical use requires a validated assay, accreditation and compliance with local regulation. In Vietnam, laboratory testing is regulated by the Ministry of Health, and ISO 15189 accreditation is the recognised quality standard for medical laboratories. A plasma result that would change management is often confirmed on tissue, and discordant results should be reviewed rather than resolved by choosing the more convenient one.

## On the platform

`nf-core/sarek` can align and call variants from plasma sequencing data, and the pipeline is documented at [nf-co.re/sarek](https://nf-co.re/sarek). A ctDNA assay needs additional steps that sarek does not provide by default: molecular barcode consensus, background error modelling, a stated limit of detection and clonal-haematopoiesis filtering. On Omicslab, sarek runs as an Analysis job; it is not presented as a validated liquid-biopsy test.

:::info
**Have your own data?** Omicslab runs clinical-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Diaz and Bardelli (2014), *Journal of Clinical Oncology* — [doi:10.1200/JCO.2012.45.2011](https://doi.org/10.1200/JCO.2012.45.2011)
- Abbosh et al. (2017), *Nature* — [doi:10.1038/nature22364](https://doi.org/10.1038/nature22364)
- Cohen et al. (2018), *Science* — [doi:10.1126/science.aar3247](https://doi.org/10.1126/science.aar3247)
- Ignatiadis et al. (2021), *Nature Reviews Clinical Oncology* — [doi:10.1038/s41571-020-00457-x](https://doi.org/10.1038/s41571-020-00457-x)
- Jaiswal et al. (2014), *New England Journal of Medicine* — [doi:10.1056/NEJMoa1409405](https://doi.org/10.1056/NEJMoa1409405)
