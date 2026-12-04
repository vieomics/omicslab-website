---
slug: chip-seq-basics
title: "ChIP-seq: peaks, controls and artefacts"
description: "How a ChIP-seq experiment turns antibody-pulled DNA into peaks, what the control samples are for, and which artefacts produce peaks that are not binding."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/chip-seq-basics-cover.jpg
---

:::info
ChIP-seq maps where a protein of interest — a transcription factor or a histone carrying a particular modification — contacts DNA. The assay crosslinks cells, shears chromatin, pulls down the fragments bound by that protein with an antibody, and sequences the recovered DNA. A peak is, in the first instance, an enrichment of reads above a background model, and only by inference a binding site. Which sites end up called as peaks depends on the antibody, the controls, the fragmentation and the peak-caller assumptions at least as much as on the protein itself, so reading a ChIP-seq result starts with reading those choices.
:::

## From fragments to peaks

The experimental core is selective enrichment: chromatin is fragmented by sonication or enzymatic digestion, an antibody captures the fragments carrying the target protein, and a sequencing library is built from that subset (Ma and Zhang, 2020). After alignment, the genome shows a characteristic pattern — reads pile up at enriched sites and trail off on both sides.

![ChIP-seq workflow: nucleus, crosslinking, sonication, immunoprecipitation with antibody on beads, DNA purification, library preparation, sequencing](./imgs/chip-seq-workflow.png)

*Figure — The ChIP-seq workflow. Cells are fixed so that the target protein is cross-linked to the DNA it contacts, chromatin is sonicated into short fragments, an antibody against the protein captures the bound fragments on beads, the DNA is purified and a sequencing library is prepared, and the library is sequenced. The reads that come back are then mapped and counted over the genome. Cropped to panel a of Figure 1 from Ma and Zhang (2020), *Molecular Biomedicine* 1:9, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1186/s43556-020-00009-w](https://doi.org/10.1186/s43556-020-00009-w); otherwise unchanged.*

Peak callers formalise the comparison with background. MACS introduced a dynamic local background estimated from windows around a candidate site, a shift model that places the binding site at the midpoint between forward- and reverse-strand read summits for narrow transcription-factor peaks, and a similar treatment for broader histone-mark profiles. The caller's model must match the mark: narrow TF peaks and broad domains such as H3K36me3 are different problems, and a caller tuned for one will under- or over-call the other.

## What the controls are for

Two controls cover two different problems. Input DNA — chromatin processed through the same library preparation without immunoprecipitation — describes the background that the binding signal has to rise above: sonication bias, GC bias, open-chromatin fragments and copy-number effects in tumour samples. A mock IP with a nonspecific IgG or an isotype control adds the artefacts introduced by the antibody and the immunoprecipitation itself.

For histone marks and for transcription factors, the input control is the default choice in most published pipelines; mock controls are used when antibody artefacts are a specific concern. The control cannot repair a weak antibody, though. Nonspecific enrichment that the antibody shares with the input is indistinguishable from real binding if the antibody captures many loci, and no computational step fully separates those two cases afterwards.

| Control | What it describes | What it does not catch |
|---|---|---|
| Input DNA | Shearing, GC and open-chromatin bias, mappability | Antibody-specific capture |
| Mock IgG IP | Antibody and bead artefacts added by the IP | Background unrelated to the IP procedure |
| Matched sample, different antibody | Cross-antibody consistency | Background of either experiment |
| No control | — | Any of the above |

*Table 1 — Each control covers a subset of the artefact space; none covers all of it.*

## Artefacts that look like binding

Some artefacts are genomic: ENCODE publishes a blacklist of regions — centromeres, telomeres, segmental duplications and unmasked repeats — where reads map ambiguously or pile up artifactually in essentially any experiment, and these are filtered before peak interpretation rather than being treated as signal. Others are procedural: duplicated fragments from over-amplified libraries inflate enrichment at sites that were barely enriched; over-sonicated or highly accessible loci capture reads in every IP; and hyper-expressed or highly accessible regions have been reported to accumulate artefactual signal in ChIP experiments. For repeats and multi-mapping reads, the choice between discarding them and distributing them probabilistically changes the peak list in repeat-rich genomes.

## Replicates and reproducibility

The ENCODE and modENCODE guidelines specify biological replicates, and reproducibility between them is assessed quantitatively rather than by eye. The IDR framework models the concordance of two replicate experiments and returns sites whose ranking is reproducible, which is stricter than intersecting two peak lists. The same guidelines describe read depth, library complexity and antibody validation standards that a project can borrow when it has to design its own experiment.

A practical reading rule follows from all of this: a peak that disappears in the replicate, that sits in a blacklist region, or that coincides with a highly accessible locus with no supporting motif or orthogonal evidence should be treated with suspicion, whatever its height.

## On the platform

`nf-core/chipseq` runs alignment, QC, peak calling for narrow and broad modes and reproducibility assessment from one samplesheet, with the control and mode columns selecting the appropriate branch. The pipeline, its parameters and its containers are documented at [nf-co.re/chipseq](https://nf-co.re/chipseq). On Omicslab it runs as an Analysis job.

:::info
**Have your own data?** Omicslab runs epigenomics analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Zhang et al. (2008), *Genome Biology* — [doi:10.1186/gb-2008-9-9-r137](https://doi.org/10.1186/gb-2008-9-9-r137)
- Landt et al. (2012), *Genome Research* — [doi:10.1101/gr.136184.111](https://doi.org/10.1101/gr.136184.111)
- Li et al. (2011), *The Annals of Applied Statistics* — [doi:10.1214/11-aoas466](https://doi.org/10.1214/11-aoas466)
- Amemiya et al. (2019), *Scientific Reports* — [doi:10.1038/s41598-019-45839-z](https://doi.org/10.1038/s41598-019-45839-z)
- Ma and Zhang (2020), *Molecular Biomedicine* — [doi:10.1186/s43556-020-00009-w](https://doi.org/10.1186/s43556-020-00009-w)
