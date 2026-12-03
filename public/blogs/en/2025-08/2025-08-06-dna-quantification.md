---
slug: dna-quantification
title: "DNA quantification: fluorometry vs spectrophotometry"
description: "Absorbance-based and dye-based estimates of DNA concentration rarely agree exactly. This post describes what each method measures, where the two diverge, and how the choice affects library preparation."
tags: [sample-quality, nucleic-acid-quantification, article]
authors: [vieomics]
image: ./imgs/dna-quantification-cover.jpg
---

:::info
Every sequencing workflow starts from a concentration number, but the two families of instruments used to obtain that number do not measure the same thing. Spectrophotometry reports how much a solution absorbs ultraviolet light; fluorometry reports how strongly a dye glows after binding its target. Because neither instrument reads "intact genomic dsDNA" directly, the values they produce diverge whenever the extract contains anything else.
:::

## What each method measures

Absorbance at 260 nm scales with all nucleic acids: dsDNA, ssDNA, RNA and free nucleotides all contribute, and the accompanying 260/280 and 260/230 ratios are the usual checks for protein and reagent carry-over. That ratio is also sensitive to the measurement itself. The study by Wilfinger, Mackey and Chomczynski showed that the pH and ionic strength of the solution shift the 260/280 ratio on their own, with RNA ratios rising when measured at pH 8.0–8.5 instead of in acidic water. Fluorometric assays bind a dye — PicoGreen and the Qubit reagents are the common examples — to a defined target such as dsDNA and report a signal proportional to that molecule alone. In the characterisation of PicoGreen, the response was linear over four orders of magnitude, with a reported detection floor of 25 pg/mL of dsDNA.

## Where the two methods disagree

The estimates diverge most on impure or mixed extracts. RNA remaining in a "DNA" preparation inflates the absorbance reading; degraded DNA and free nucleotides inflate it further; protein or phenol carry-over can move it in either direction. A dsDNA-specific dye is largely blind to all of these. In the FFPE comparison by Simbolo et al., fluorometric readings were the ones that stayed reproducible and consistent with qPCR measurements, while UV spectra were used mainly to flag contamination. This suggests assigning each method the role it supports: absorbance for purity screening, fluorescence for the quantity that feeds library preparation.

## Choosing the number that reaches the protocol

Library protocols and normalisation steps consume a defined mass of dsDNA, so the fluorometric value is usually the input number. Absorbance still earns its place: it is fast, needs no reagents, and the ratios catch problems a fluorometer cannot see. Many laboratories report both — concentration by fluorometry, ratios by spectrophotometry — and reconcile mismatches before committing a sample to library prep.

| Aspect | Spectrophotometry | Fluorometry |
|---|---|---|
| Signal | Absorbance at 260 nm | Dye fluorescence after binding |
| Specificity | All nucleic acids plus many contaminants | The dye-bound target only |
| Influenced by | pH, ionic strength, RNA carry-over | Dye and standard calibration |
| Typical role | Purity check, quick estimate | Input quantification for library prep |
| Sample cost | Minimal, sample recoverable | Small aliquot consumed |

*Table 1 — How the two quantification methods differ in routine practice.*

## Reporting what was measured

The MIQE guidelines ask authors to state how nucleic acids were quantified and to report purity ratios alongside the concentration — a reasonable minimum for any sequencing project. When the two methods disagree by more than roughly a factor of two, the cause is usually in the sample rather than the instrument, and a repeat measurement on a fresh dilution tends to be more informative than averaging the two readings.

:::info
**Have your own data?** Omicslab runs sequencing analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Singer VL, Jones LJ, Yue ST, Haugland RP. Characterization of PicoGreen reagent and development of a fluorescence-based solution assay for double-stranded DNA quantitation. *Anal Biochem.* 1997;249(2):228–238. [doi:10.1006/abio.1997.2177](https://doi.org/10.1006/abio.1997.2177)
- Wilfinger WW, Mackey K, Chomczynski P. Effect of pH and ionic strength on the spectrophotometric assessment of nucleic acid purity. *BioTechniques.* 1997;22(3):474–481. [doi:10.2144/97223st01](https://doi.org/10.2144/97223st01)
- Simbolo M, Gottardi M, Corbo V, Fassan M, Mafficini A, Malpeli G, Lawlor RT, Scarpa A. DNA qualification workflow for next generation sequencing of histopathological samples. *PLoS One.* 2013;8(6):e62692. [doi:10.1371/journal.pone.0062692](https://doi.org/10.1371/journal.pone.0062692)
- Bustin SA, Benes V, Garson JA, Hellemans J, Huggett J, Kubista M, Mueller R, Nolan T, Pfaffl MW, Shipley GL, Vandesompele J, Wittwer CT. The MIQE guidelines: minimum information for publication of quantitative real-time PCR experiments. *Clin Chem.* 2009;55(4):611–622. [doi:10.1373/clinchem.2008.112797](https://doi.org/10.1373/clinchem.2008.112797)
