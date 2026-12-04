---
slug: neoantigen-prediction
title: "Neoantigen prediction: the pipeline and its uncertainty"
description: "From tumour variants to candidate peptides to predicted MHC binding, neoantigen prediction is a chain of estimates. This post walks through the standard pipeline and describes where the uncertainty enters at each step."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/neoantigen-prediction-cover.jpg
---

:::info
A neoantigen is a tumour-derived peptide that can be presented by a patient's HLA molecules and recognised by T cells as non-self. Since such peptides cannot be enumerated directly in most settings, they are predicted from sequencing data. The prediction chain — variants, peptides, presentation, prioritisation — is now standard, but every link is an estimate, and the final list should be read with that in mind.
:::

## The standard pipeline

The usual starting point is matched tumour–normal sequencing. Somatic variants — primarily nonsynonymous SNVs and indels, sometimes gene fusions and splice variants — are called from the tumour against the matched normal. From those variants, peptide sequences are generated: typically every possible 8–11-mer spanning a missense change for HLA class I, and longer peptides for class II.

Binding prediction follows. Each candidate peptide is scored against the patient's HLA alleles using trained predictors such as NetMHCpan and NetMHCIIpan or MHCflurry, and peptides passing an affinity or presentation threshold are retained. Finally, additional filters are applied — tumour expression of the source gene, variant allele fraction, clonality — and the remaining peptides are ranked. Tools such as pVACtools package these steps into a reproducible workflow.

![The standard neoantigen prediction workflow, with the variant classes and tool families behind it](./imgs/neoantigen-prediction-pipeline.webp)

*Figure — The pipeline as usually run: tumour RNA-seq and tumour/normal whole-exome data pass quality control, then five branches run — somatic variant detection, HLA typing, peptide processing, peptide–MHC binding prediction and T-cell recognition — before the candidates are ranked; the lower panels show the variant classes those callers have to handle and the tool families commonly used for the remaining branches. Source: Ting Fan, [File:Prediction of neoantigen candidates.webp](https://commons.wikimedia.org/wiki/File:Prediction_of_neoantigen_candidates.webp), via Wikimedia Commons, CC BY 4.0 (uploaded from Signal Transduction and Targeted Therapy, doi:10.1038/s41392-023-01674-3).*

## What the binding predictors can and cannot do

The predictors have improved substantially. NetMHCpan-4.1 and NetMHCIIpan-4.0 integrate mass-spectrometry data of naturally eluted peptides alongside binding measurements, and their reported performance on held-out data is considerably better than earlier affinity-only versions. That improvement applies to presentation — whether a peptide appears on the cell surface — more than to immunogenicity.

Binding and presentation are necessary but not sufficient for a neoantigen. A presented peptide still needs to be transported appropriately, escape tolerance mechanisms, and encounter a T-cell clone that can bind it. Experimental studies consistently find that only a fraction of predicted binders elicit a measurable T-cell response, so binding scores should be treated as an ordering device, not as a verdict.

![Neoantigen presentation to a CD8 T cell and the killing of a tumour cell by the activated clone](./imgs/neoantigen-cd8-t-cell-immunity.png)

*Figure — What a binding score does not model: (a) a dendritic cell presents the neoantigen on MHC class I, the T-cell receptor and CD8 engage it alongside CD28–CD80/86 co-stimulation, and the CD8 T-cell clone is activated and expanded; (b) the effector cell then recognises the same peptide on the tumour cell and kills it through perforin and granzyme B, the Fas/FasL pathway and cytokine release. Source: Li F, Wu H, Du X, et al. (2023), Vaccines 11:1460, [Figure 3](https://doi.org/10.3390/vaccines11091460), via Wikimedia Commons, CC BY 4.0.*

## Where candidates are lost or inflated

Several known effects move peptides in and out of the list. Requiring gene expression from RNA-seq removes candidates when transcript data are noisy or absent. Loss of an HLA allele in the tumour — a recurrent event — removes the presenting context for variants that were predicted against that allele. Noncanonical sources such as altered splicing or untranslated regions expand the candidate space, with correspondingly weaker evidence per candidate. And prediction against a mis-typed or incomplete HLA genotype invalidates the downstream scores without necessarily failing loudly.

Normal-tissue presentation matters as well: a peptide identical to a normal protein risks tolerance or off-tumor reactivity, so candidate ranking in careful workflows includes a check against normal expression and databases of self-peptides.

## Uncertainty in practice

In practice the useful outputs are not single lists but annotated ones: each candidate with its binding score, expression support, clonality and HLA context, so that the reasons for ranking are visible. Where candidate peptides are taken to the laboratory, reactivity testing remains the decisive filter. We therefore present prediction results as ranked hypotheses to be validated, and avoid framing them as confirmed targets.

| Pipeline step | Purpose | Main uncertainty |
|---|---|---|
| Variant calling | Identify somatic changes | False positives and misses in difficult regions |
| Peptide generation | Enumerate candidate sequences | Which variant sources to include |
| MHC binding prediction | Score presentation | Binding is not immunogenicity |
| Filtering and ranking | Prioritise candidates | Expression data quality; HLA typing errors |

*Table 1 — The standard neoantigen prediction pipeline and the dominant uncertainty at each step.*

:::info
**Have your own data?** Omicslab runs immunogenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Hundal J, Kiwala S, McMichael J, et al. (2020). pVACtools: a computational toolkit to identify and visualize cancer neoantigens. *Cancer Immunology Research*, 8, 409–420. [doi:10.1158/2326-6066.cir-19-0401](https://doi.org/10.1158/2326-6066.cir-19-0401)
- Reynisson B, Alvarez B, Nielsen M (2020). NetMHCpan-4.1 and NetMHCIIpan-4.0: improved predictions of MHC antigen presentation by comprehensive motif deconvolution. *Nucleic Acids Research*, 48, W449–W454. [doi:10.1093/nar/gkaa379](https://doi.org/10.1093/nar/gkaa379)
- O'Donnell TJ, Drews LR, Perlmann WR, et al. (2018). MHCflurry: open-source class I MHC binding affinity prediction. *Cell Systems*, 7, 42–48.e4. [doi:10.1016/j.cels.2018.05.014](https://doi.org/10.1016/j.cels.2018.05.014)
- Yarchoan M, Johnson BA, Lutz ER, Laheru DA, Jaffee EM (2017). Targeting neoantigens to augment antitumour immunity. *Nature Reviews Cancer*, 17, 569. [doi:10.1038/nrc.2016.154](https://doi.org/10.1038/nrc.2016.154)

- Cover image: [3D melanoma cell](https://commons.wikimedia.org/wiki/File:3D_melanoma_cell.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
