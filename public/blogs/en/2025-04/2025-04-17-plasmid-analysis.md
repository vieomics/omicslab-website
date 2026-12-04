---
slug: plasmid-analysis
title: "Finding and typing plasmids in bacterial assemblies"
description: "Plasmids carry genes the chromosome does not, and a draft assembly rarely says which contig is which. This post covers detection, reconstruction and typing, and the ambiguity that remains."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/plasmid-analysis-cover.jpg
---

:::info
A bacterial genome is not one molecule. Plasmids replicate separately, vary in copy number and can be lost or gained between isolates, and an assembly represents them as extra contigs — when it represents them at all. Calling a contig a plasmid, and assigning it a type, is an inference from sequence and coverage. The confidence of that inference depends on how the assembly was made.
:::

## Why plasmids are hard to define in an assembly

The first difficulty is coverage. A plasmid present at ten copies per cell produces more reads per base than the chromosome; a large, low-copy plasmid produces fewer. Assembly algorithms that filter by depth can drop the low-coverage replicon, and short-read graphs often fragment a plasmid into several contigs.

The second difficulty is repeats. Insertion sequences are shared between plasmid and chromosome, so a short-read assembly can merge the two or split them at the wrong point. Long-read assemblies separate them more reliably, but a plasmid that has integrated into the chromosome — an integrative conjugative element, for instance — is by definition not a separate replicon in that isolate.

## Detecting plasmid sequence

Coverage is the simplest signal: contigs whose depth differs consistently from the chromosomal median are candidates, and depth alone does not say whether the difference comes from copy number, from a repeat, or from contamination.

Database methods are more specific. MOB-suite's reconstruction step compares contigs with a curated set of complete plasmids and assigns each contig to a plasmid reconstruction or to the chromosome, reporting the closest match. PlasmidFinder searches for replicon sequences and assigns Inc groups where the database supports them. Both depend on the database version, and both report the best match rather than a certainty.

![Four assemblies of the same Klebsiella pneumoniae isolate: the hybrid assembly keeps a circular chromosome and shows four plasmids as separate circles with their lengths, while SPAdes, HGAP and Canu output linear contigs, each row with a plasmid read-depth plot](./imgs/plasmid-replicons-and-depth.png)

*Figure 1 — The same isolate assembled four ways. The hybrid assembly (top) keeps the chromosome circular and shows plasmids 1–4 as separate replicons with their lengths, while plasmids 5 and 6 stay incomplete because they share sequence; the SPAdes, HGAP and Canu assemblies below output linear contigs, and plasmid 3 is fragmented or missing. The plot at the right of each row is the coverage signal described above: plasmid depth sits at a different level from the chromosome instead of being averaged away. Figure 8 from [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick et al., PLOS Computational Biology, CC BY 4.0; resized to 1600 px wide, otherwise unchanged.*

## Typing

Plasmid typing has moved from replicon-only to a combination of markers. MOB-typer reports the replicon type, the relaxase type, the mating-pair formation system and, where found, the origin of transfer; together these place a plasmid in a MOB cluster and support a prediction of whether it is conjugative, mobilisable or non-mobilisable.

That prediction is about machinery, not behaviour. A plasmid carrying a complete conjugation system can still be non-transferable in a given host, and a mobilisable plasmid needs a helper plasmid to move. Inc typing adds a labelling convention that is useful for surveillance and unreliable as a species-level statement, because the same replicon type occurs across hosts.

![Circular map of plasmid R1: a large transfer (tra) region of green genes, the origin of transfer, and cargo genes such as blaTEM-1 and the mer operon elsewhere on the circle](./imgs/r1-plasmid-map.jpg)

*Figure 2 — A map of the conjugative plasmid R1. The green `tra` genes of the transfer region cover most of the circle, `oriT` marks where transfer starts, and cargo such as `blaTEM-1` and the `mer` operon sits in other sectors — the replicon, transfer machinery and cargo a typing call is assembled from. It is a property of the plasmid, not of the host it was found in. Map by Katherine E L Cox and Joel F Schildbach, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Figure_1._Map_of_the_R1_Plasmid_isolated_by_Katherine_E_L_Cox_and_Joel_F_Schildbach.jpg), CC BY-SA 4.0.*

## What a plasmid call does not establish

| Question | Evidence used | What the evidence cannot show |
|---|---|---|
| Is this contig a plasmid? | coverage, MOB-suite reconstruction, circularity | whether it is a separate replicon in every cell |
| What type is it? | replicon, relaxase, MPF, oriT | phenotype or transfer frequency |
| Is it conjugative? | presence of a complete MPF system | whether transfer occurs in this host |
| What does it carry? | annotation of cargo genes | expression, or fitness cost |

*Table 1 — Questions asked of a plasmid contig, the evidence behind each answer, and its limit.*

Cargo deserves separate treatment. A resistance gene found on a plasmid contig is a statement about the assembly, not about the isolate's resistance profile, and a gene split across a contig boundary may be an artefact of assembly rather than a pseudogene.

## Reporting

The assembly method is reported first, because a short-read draft and a closed long-read assembly support different claims. For each plasmid, the contig identifier, length, mean coverage, circularity if established, the typing markers found, and the closest database match with its version are given. Where a plasmid could not be separated from the chromosome, this is stated instead of assigning it by resemblance.

## On the platform

[nf-core/bacass](https://nf-co.re/bacass) assembles and annotates the isolate, and the annotation covers plasmid contigs along with the chromosome, so the gene content of each contig is available. Plasmid reconstruction and typing are not part of that pipeline and run as a separate step with MOB-suite. Where the cargo matters, resistance genes on the plasmid contigs can be screened with [nf-core/funcscan](https://nf-co.re/funcscan), which runs AMRFinderPlus among other tools. On Omicslab each step runs as an Analysis job and the outputs stay linked to the same sample.

:::info
**Have your own data?** Omicslab runs assembly and annotation on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Robertson J, Nash JHE. MOB-suite: software tools for clustering, reconstruction and typing of plasmids from draft assemblies. *Microbial Genomics.* 2018;4(8):e000206. [doi:10.1099/mgen.0.000206](https://doi.org/10.1099/mgen.0.000206)
- Carattoli A, Zankari E, García-Fernández A, et al. In silico detection and typing of plasmids using PlasmidFinder and plasmid multilocus sequence typing. *Antimicrobial Agents and Chemotherapy.* 2014;58(7):3895–3903. [doi:10.1128/AAC.02412-14](https://doi.org/10.1128/AAC.02412-14)
- Robertson J, Bessonov K, Schonfeld J, Nash JHE. Universal whole-sequence-based plasmid typing and its utility to prediction of host range and epidemiological surveillance. *Microbial Genomics.* 2020;6(10):000435. [doi:10.1099/mgen.0.000435](https://doi.org/10.1099/mgen.0.000435)
- `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
