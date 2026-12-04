---
slug: msi-detection
title: "Microsatellite instability from sequencing data"
description: "How microsatellite instability is estimated from tumour sequencing by comparing allele length distributions at microsatellite loci, what MSIsensor, MANTIS and mSINGS measure, and where their thresholds come from."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/msi-detection-cover.jpg
---

:::info
Microsatellite instability (MSI) is a hypermutation phenotype caused by a deficiency of the mismatch-repair system, visible in sequencing data as accumulated length changes at repeat loci. Classical assays measure it with a small PCR panel and protein immunohistochemistry; sequencing makes it possible to estimate the same phenotype from the tumour-normal data already used for variant calling. This post describes what the sequence-based estimators measure and where their thresholds come from.
:::

## Why repeats are unstable

During DNA replication, polymerases can slip on short tandem repeats — mono- and di-nucleotide runs above all — inserting or deleting repeat units. The mismatch-repair pathway normally corrects these errors. When that pathway is disabled, for example through biallelic loss of an MMR gene, the errors accumulate and the tumour shows an altered distribution of repeat lengths: the MSI phenotype. Tumours with MSI-H carry high mutation burdens overall, which is one reason the phenotype is watched in cancer research.

## From a PCR panel to genome-wide counts

The classical laboratory tests are MSI-PCR on a small panel of recommended markers, and immunohistochemistry of the mismatch-repair proteins. Both are established, but they sample a handful of loci and the protein readout is indirect. Sequencing approaches take a different route: they scan many microsatellite loci across the genome or panel, and compare the allele length distribution between tumour and normal, or against a learned baseline. Instability shows up as a systematic shift in those distributions, summarised into one score per sample.

## What the tools measure

| Tool | Input | Basis of the score | Typical report |
|---|---|---|---|
| mSINGS | Tumour, WES/WGS | Read count deviations at homopolymer and microsatellite loci vs a baseline | Binary MSI call |
| MSIsensor | Paired tumour–normal | Per-locus allele length distributions compared between partners | Percentage of unstable sites |
| MANTIS | Paired tumour–normal | Average distance between allele length distributions across loci | Continuous score, cut at a threshold |

*Table 1 — Three sequence-based MSI estimators and the signals they use.*

mSINGS was developed for cases without matched normal tissue, using a baseline learned from many samples. MSIsensor and MANTIS use the paired normal as an error baseline and compare length distributions locus by locus. In a study of 458 normal–tumour pairs across six cancer types, the MANTIS authors reported 97.18% sensitivity and 99.68% specificity at their chosen threshold, and higher accuracy than the two comparison tools under the conditions tested — numbers from one evaluation, not a guarantee for other datasets.

## Thresholds are cohort-specific

The score distributions of MSI-high and microsatellite-stable tumours overlap to a degree that depends on the tumour type, the number of loci assayed and the sequencing depth. The often-quoted MANTIS threshold of 0.4 was selected on that study's own data; other panels and assays end up with different cutoffs, which is why published thresholds are a starting point rather than a constant. For a new dataset, the threshold has to be checked against controls — for example known MMR-deficient cases — before the calls are interpreted.

## Practical notes

Three aspects of the data matter more than the choice of tool. First, a matched normal gives the estimator a per-patient baseline; tumour-only calling is possible but less robust. Second, the panel or assay must contain enough informative microsatellite loci — the same study found accuracy degraded as loci were removed. Third, quality features such as FFPE-related damage shift length distributions and can look like instability, so sample quality is worth reviewing before trusting a borderline score.

## Practice

The IGV Web page from the repeat-expansion example also has a BAT-25 preset. It streams GIAB HG002 Illumina, MGI/BGI, ONT and PacBio alignments over HTTPS; only the BAM index and the reads in the current view are fetched.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/repeat-expansion-igv
pixi install
pixi run serve
```

Open `http://localhost:8000/?locus=chr4:55,598,000-55,598,100`:

![IGV Web at the BAT-25 MSI locus with four sequencing technologies](./imgs/repeat-expansion-igv-bat25.png)

*Figure — BAT-25 in IGV Web. The T-tract is visible above the tracks; the four technologies show how the same repeat is covered. GIAB HG002 is a normal control, so the tract is stable — replace the BAM/BAI URLs with a tumour sample to inspect an unstable marker.*

The point is the inspection pattern: read length, tract length and the distribution of alignments across the repeat are visible before any caller is trusted. The same page accepts any other MSI marker through the `locus` parameter.

Full example: [repeat-expansion-igv](https://github.com/vieomics/solutions/tree/main/repeat-expansion-igv).

## On the platform

`nf-core/sarek` includes MSI estimation in its variant-calling step: MSIsensorpro for paired tumour–normal samples and MSIsensor2 for tumour-only samples, selected with `--tools`. The pipeline, its parameters and its containers are documented at [nf-co.re/sarek](https://nf-co.re/sarek). On Omicslab it runs as an Analysis job, and the MSI score files are returned alongside the VCFs.

:::info
**Have your own data?** Omicslab runs cancer-genomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Niu et al. (2014), *Bioinformatics* — [doi:10.1093/bioinformatics/btt755](https://doi.org/10.1093/bioinformatics/btt755)
- Kautto et al. (2017), *Oncotarget* — [doi:10.18632/oncotarget.13918](https://doi.org/10.18632/oncotarget.13918)
- Salipante et al. (2014), *Clinical Chemistry* — [doi:10.1373/clinchem.2014.223677](https://doi.org/10.1373/clinchem.2014.223677)
- Baudrin et al. (2018), *Frontiers in Oncology* — [doi:10.3389/fonc.2018.00621](https://doi.org/10.3389/fonc.2018.00621)
