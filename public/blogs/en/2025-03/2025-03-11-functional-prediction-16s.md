---
slug: functional-prediction-16s
title: "Predicting function from 16S: what PICRUSt2 and Tax4Fun2 assume"
description: "Tools such as PICRUSt2 and Tax4Fun2 infer gene content from marker-gene data. This post explains the assumptions behind that inference, where it tends to fail, and how to report a predicted function without treating it as a measurement."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/functional-prediction-16s-cover.jpg
---

:::info
A 16S study describes who is present, not what those organisms are doing. PICRUSt2 and Tax4Fun2 bridge that gap by inferring gene content from taxonomy, and the resulting tables of pathways are often read as if they were measurements. This post describes the assumptions the two tools rest on, the conditions under which the inference is more or less defensible, and how predicted function is reported when a shotgun profile is not available.
:::

## Why predict function at all

Amplicon sequencing is cheap, works on degraded or low-biomass samples, and can be applied to hundreds of samples in one run. Shotgun metagenomics answers the functional question more directly but costs more per sample and loses sensitivity for low-abundance taxa. When the budget allows only one approach, a predicted functional table is sometimes the only functional view available, provided the reader is told what kind of statement it supports.

## The assumption that carries the method

Both tools assume that gene content is predictable from taxonomy, because closely related organisms tend to carry similar genes. This holds reasonably well at the level of phylum and family for housekeeping and core metabolic functions. It holds much less well for accessory genes: virulence factors, antibiotic resistance, niche-specific transporters and secondary metabolism can differ substantially between strains of the same species. A prediction is therefore strongest where the question is broad and weakest exactly where the interesting biology usually sits.

## What the tools do

PICRUSt2 places amplicon sequences into a reference phylogenetic tree and uses hidden-state prediction to infer gene family copy numbers for each placed sequence, then aggregates those copies into pathways. Tax4Fun2 takes a different route: it finds the closest reference genome for each amplicon by alignment and uses that genome's functional profile as a proxy, with a separate estimate of how well the reference set covers the community.

The two approaches share a dependency on the reference genomes available at the time of training. A taxon with no sequenced relative contributes nothing, or contributes the profile of a distant relative, and neither outcome is visible in the final pathway table unless it is looked for.

| Approach | Input | Output | Central assumption |
|---|---|---|---|
| PICRUSt2 | ASV table with representative sequences | Predicted gene family and pathway copy numbers | Gene content is conserved along the reference tree |
| Tax4Fun2 | OTU table with representative sequences | Predicted KEGG ortholog and pathway profiles | The nearest reference genome represents the amplicon's functional content |
| Shotgun metagenomics | Reads | Measured gene abundances | Reads map to genes that are actually present |

*Table 1 — Predicted and measured functional profiles rest on different kinds of evidence.*

## Where the inference breaks

The first failure mode is novelty. In soil, marine sediments and host-associated communities, a large share of taxa have no cultivated or sequenced representative, and the prediction silently borrows the nearest available genome. The second is strain variation, which is invisible to a method that works at genus level. The third is environment: a tool trained mostly on human gut genomes is applied to rhizosphere samples, and the reference coverage falls.

Sun and colleagues compared predicted and measured profiles across sample types and found that accuracy varied by environment and by functional category, with some categories performing poorly. That result does not invalidate the tools, but it does argue for reporting prediction accuracy alongside the prediction whenever a matched shotgun dataset exists.

![How predicted and measured functional profiles are compared: shotgun metagenome sequencing and metagenome prediction tools are processed the same way, group-versus-group significance is correlated between the two routes, and rho of inference P-values is reported for PICRUSt1, PICRUSt2 and Tax4Fun across seven datasets, with prediction-versus-metagenome scatter plots for three of them](./imgs/prediction-vs-measurement-sun2020.jpg)

*Figure 1 — Predicted versus measured, and where agreement weakens: the same dataset compared through both routes, with the inference P-values (rho) for PICRUSt1, PICRUSt2 and Tax4Fun varying across sample types. From Sun S, Jones RB and Fodor AA, "Inference-based accuracy of metagenome prediction tools varies across sample types and functional categories", *Microbiome* 8 (2020), Figure 3, CC BY 4.0, [PMC7118876](https://pmc.ncbi.nlm.nih.gov/articles/PMC7118876/figure/Fig3/); unchanged.*

## Reporting a prediction

These outputs are described as predicted functional potential, never as activity or flux. The methods paragraph names the tool and version, the reference database or training set, the input feature type, and any weighted nearest-neighbour score that the tool reports. Where a shotgun dataset from the same samples exists, the two are compared and the agreement is reported rather than choosing the more convenient result. Statements about what a community is doing require expression or metabolite data, and even then the step from potential to activity is an inference.

## Practice

A predicted pathway table is taxon abundance multiplied by an assumed gene content. The example keeps six amplicons and a small genus-to-pathway table in which one genus borrows its profile from a nearest relative and one genus has no reference at all.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run picrust
```

Expected output:

```text
reads in ASV table	3750
covered by reference	3600	96.0%
  via borrowed profile	400	11.1% of covered
no reference, dropped	150	4.0%

pathway	predicted_copies	borrowed_pct	taxa
Glycolysis I	42000	11.4	Bacteroides,Enterobacter<-Escherichia,Escherichia,Lactobacillus,Salmonella
Lipopolysaccharide biosynthesis	21600	0.0	Escherichia
TCA cycle VIII	19200	16.7	Enterobacter<-Escherichia,Escherichia,Salmonella
Flagellar assembly	17600	0.0	Salmonella
Starch and sucrose metabolism	12600	0.0	Bacteroides
Pentose phosphate pathway	2700	0.0	Lactobacillus
# dropped: Cloacibacillus carries 150 reads (4.0%) and no reference row
```

- Core metabolism is the stable part of the assumption: Glycolysis I totals 42,000 predicted copies, and only 11.4% of them come from the borrowed Enterobacter profile.
- Flagellar assembly and LPS biosynthesis exist only for the genera with direct rows. Accessory functions are where the assumption is weakest, and nothing in the table warns about the gap.
- Cloacibacillus carries 150 reads (4.0%) and no reference row, so it contributes nothing to any pathway — the prediction drops rather than admits, and only the footnote says so.
- Every number here is functional potential, not activity: no row claims the community expresses any of these pathways, and a shotgun profile would be needed to check.

Full example: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## On the platform

Amplicon processing for PICRUSt2 input runs through [nf-core/ampliseq](https://nf-co.re/ampliseq), which produces the ASV table and representative sequences the tool expects. When the project can support shotgun sequencing, [nf-core/taxprofiler](https://nf-co.re/taxprofiler) provides measured taxonomic and functional profiles, and the predicted table is used only as a comparison.

:::info
**Have your own data?** Omicslab runs microbiome analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Langille MGI, Zaneveld J, Caporaso JG, McDonald D, Knights D, Reyes JA, Clemente JC, Burkepile DE, Vega Thurber RL, Knight R, Beiko RG, Huttenhower C. Predictive functional profiling of microbial communities using 16S rRNA marker gene sequences. *Nat Biotechnol.* 2013;31(9):814–821. [doi:10.1038/nbt.2676](https://doi.org/10.1038/nbt.2676)
- Douglas GM, Maffei VJ, Zaneveld JR, Yurgel SN, Brown JR, Taylor CM, Huttenhower C, Langille MGI. PICRUSt2 for prediction of metagenome functions. *Nat Biotechnol.* 2020;38(6):685–688. [doi:10.1038/s41587-020-0548-6](https://doi.org/10.1038/s41587-020-0548-6)
- Wemheuer F, Taylor JA, Daniel R, Johnston E, Meinicke P, Thomas T, Wemheuer B. Tax4Fun2: prediction of habitat-specific functional profiles and functional redundancy based on 16S rRNA gene sequences. *Environ Microbiome.* 2020;15:11. [doi:10.1186/s40793-020-00358-7](https://doi.org/10.1186/s40793-020-00358-7)
- Sun S, Jones RB, Fodor AA. Inference-based accuracy of metagenome prediction tools varies across sample types and functional categories. *Microbiome.* 2020;8:46. [doi:10.1186/s40168-020-00815-y](https://doi.org/10.1186/s40168-020-00815-y)
