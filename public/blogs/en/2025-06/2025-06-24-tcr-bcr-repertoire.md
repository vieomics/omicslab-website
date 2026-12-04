---
slug: tcr-bcr-repertoire
title: "T-cell and B-cell receptor repertoire sequencing: what the data show"
description: "Immune receptor sequencing turns an adaptive immune response into counts of clonotypes. This post covers what a library actually measures, which diversity metrics are used, which findings have replicated, and where interpretation gets difficult."
tags: [clinical-genomics, genomics, article]
authors: [vieomics]
image: ./imgs/tcr-bcr-repertoire-cover.jpg
---

:::info
T-cell receptors (TCR) and B-cell receptors (BCR) are assembled by somatic recombination, which produces a combination of gene segments and junctions unique to each lymphocyte clone. Sequencing that rearranged DNA turns an immune response into a count table of clones. The measurement is straightforward in principle, but what a library actually represents — and what can be concluded from it — has limits that are easy to overlook.
:::

## What one library measures

Each clone is usually summarised by its CDR3 region, the hypervariable loop that contacts the antigen, annotated against known V and J gene segments. A bulk assay counts rearranged receptor molecules from the DNA or RNA in a sample; unique molecular identifiers let sequencing errors be corrected before the count table is built. A single-cell assay adds the pairing of chains — TCR alpha and beta, or heavy and light chains — which bulk methods cannot provide.

![Somatic recombination assembling a receptor gene from V, D and J segments](./imgs/repertoire-vdj-recombination.svg)

*Figure — The step that makes each clone unique: the locus starts as separate V, D and J segments; D joins J first, the intervening DNA is cut out into a circle, then V joins the DJ unit, and the joined segments sit next to the constant exons. Every join removes a different amount of DNA, which is what creates the junctional variation the assay reads out. Source: Wikimedia Commons, [File:V(D)J recombination-diagram.svg](https://commons.wikimedia.org/wiki/File:V(D)J_recombination-diagram.svg); Marek M (SVG), after an original by Rantes, CC BY-SA 4.0.*

The first limit is sampling. The assay measures the receptors present in the tissue collected, most often peripheral blood, which carries a small and variable fraction of the body's lymphocytes. The second is that only rearranged loci are seen, so the assay describes the existing repertoire, not its potential.

## Diversity and its measurement

The usual summaries are richness (number of distinct clonotypes), Shannon entropy or Simpson index, and clonality, which condenses how unevenly counts are distributed. All of these are sensitive to sequencing depth: a deeper run finds more rare clones and shifts every metric. Most published analyses therefore subsample libraries to equal depth before comparing, and report both raw and normalised values.

Template counts also need care. A clonotype supported by one molecule is far less certain than one supported by thousands, and blood draws taken days apart can differ substantially for biological as well as technical reasons. Replicate or longitudinal design, where feasible, does more for interpretation than any particular metric choice.

## Findings that have replicated

Three observations come up across independent studies. First, some receptor sequences are shared between unrelated individuals — "public" clonotypes — far more often than random recombination alone would predict, which suggests biases in the recombination machinery itself. Second, repertoire composition tracks with identifiable exposures: a study of immunosequencing in thousands of donors found TCR-beta signatures associated with cytomegalovirus serostatus and HLA type. Third, several groups report that the fraction of expanded clones increases with age, while naive diversity contracts.

Tracking is the other robust use. Because a rearrangement is a stable marker of a clone, the same sequence can be followed over time or across tissues, which is the basis of repertoire-based monitoring in blood cancers and in studies of vaccine or infection responses.

## Limits of interpretation

The main limitation is that receptor sequence does not, by itself, reveal the antigen. Antigen specificity can be inferred only indirectly — from known databases of antigen-specific receptors, from pairing with binding experiments, or from convergent recombination in unrelated donors. In bulk data the pairing of alpha and beta chains (or heavy and light chains) is missing, so a clone is a single-chain shadow of the actual receptor. Finally, germline V and J segment databases still differ between tools, which can change clonotype calls at the edges.

![Complementarity-determining regions in the variable domains of an antibody](./imgs/repertoire-cdr-regions.png)

*Figure — Where contact with antigen happens: an immunoglobulin variable region built from a heavy chain (yellow) and a light chain (green), with CDR1, CDR2 and CDR3 of the heavy domain in red; CDR3 is the loop formed at the V–J junction and is the part a repertoire assay sequences. A T-cell receptor variable region has the same three loops, and none of them tells you by itself what the receptor binds. Source: Wikimedia Commons, [File:Complementarity determining regions.PNG](https://commons.wikimedia.org/wiki/File:Complementarity_determining_regions.PNG); author Anypodetos, CC BY-SA 3.0.*

| Assay | What it measures | Chain pairing | Typical use |
|---|---|---|---|
| Bulk CDR3 amplicon | Rearrangement counts at high depth | Not available | Diversity summaries, clonal tracking |
| Bulk with UMIs | Error-corrected counts, template molecules | Not available | Rare-clone detection, longitudinal comparison |
| Single-cell V(D)J | Receptors per cell, with expression | Paired | Antigen-specific receptor reconstruction |

*Table 1 — Three common repertoire assay formats and what each one adds.*

## On the platform

nf-core/airrflow implements a B-cell and T-cell repertoire workflow with AIRR Community-format output, and we run it as the standard processing path for repertoire data, with MiXCR-based annotation and per-repertoire quality summaries.

:::info
**Have your own data?** Omicslab runs immunogenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Bolotin DA, Poslavsky S, Mitrophanov I, et al. (2015). MiXCR: software for comprehensive adaptive immunity profiling. *Nature Methods*, 12, 380–381. [doi:10.1038/nmeth.3364](https://doi.org/10.1038/nmeth.3364)
- Emerson RO, DeWitt WS, Vignali M, et al. (2017). Immunosequencing identifies signatures of cytomegalovirus exposure history and HLA-mediated effects on T cell repertoire. *Nature Genetics*, 49, 659–665. [doi:10.1038/ng.3822](https://doi.org/10.1038/ng.3822)
- Georgiou G, Ippolito GC, Beausang J, et al. (2014). The promise and challenge of high-throughput sequencing of the antibody repertoire. *Nature Biotechnology*, 32, 158–168. [doi:10.1038/nbt.2782](https://doi.org/10.1038/nbt.2782)
- Ye J, Ma N, Madden TL, Ostell JM (2013). IgBLAST: an immunoglobulin variable domain sequence analysis tool. *Nucleic Acids Research*, 41, W34–W40. [doi:10.1093/nar/gkt382](https://doi.org/10.1093/nar/gkt382)

- Cover image: [Dendritic cell](https://commons.wikimedia.org/wiki/File:Dendritic_cell_revealed.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
