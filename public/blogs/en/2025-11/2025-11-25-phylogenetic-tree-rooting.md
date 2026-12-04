---
slug: phylogenetic-tree-rooting
title: "Rooting a phylogenetic tree: outgroup and midpoint methods, and what each assumes"
description: "An unrooted tree shows relationships but not direction. This note compares outgroup and midpoint rooting, the assumptions behind each, and the checks that make a rooting choice defensible."
authors: [vieomics]
tags: [genomics, platform, article]
image: ./imgs/phylogenetic-tree-rooting-cover.jpg
---

:::info
An unrooted tree describes which sequences are similar, not which lineage came first. Rooting adds that direction, and every rooting method carries an assumption that the alignment alone cannot test. This note compares the two approaches used most often — an outgroup and a midpoint root — and the checks worth running before either is reported.
:::

## What an unrooted tree can and cannot say

Most inference programs return an unrooted topology for reversible substitution models, because the likelihood does not change when the root moves along the tree. The topology describes splits between taxa; the root is additional information that has to come from somewhere else.

If the question is whether two samples are closer to each other than to a reference, no root is needed. If it concerns the order of divergence or an ancestral state, the root is the answer, and the method used to obtain it belongs in the methods section.

![A rooted tree on the left with a branch labelled Root separating A, B and C from D, E and F, and the same six taxa drawn unrooted on the right, with no branch marked as the start](./imgs/phylogenetic-tree-rooted-vs-unrooted.jpg)

*Figure 1 — The same six taxa drawn twice, on dummy data. Left: rooted, with the root on the branch that separates A, B and C from D, E and F, which is what fixes the order of the divergences. Right: unrooted, the same tips and the same groupings (A with B, D with E), with no branch identified as where the tree starts. The difference between the two panels is direction, and direction is not carried by the topology — it has to be supplied by an outgroup, a midpoint or a clock, which is what the next two sections are about. Diagram: [OUStudent2023](https://commons.wikimedia.org/wiki/File:Rooted_vs_unrooted_phylogenetic_tree.jpg), Wikimedia Commons, CC BY-SA 4.0, used unchanged.*

## Outgroup rooting

The usual approach places a taxon outside the group of interest, based on evidence independent of the alignment, and roots on the branch that separates it from the ingroup.

The assumption is strong and external: the outgroup must be closer to the ingroup than to any other taxon analysed. A distant outgroup accumulates substitutions and may be attracted to long branches, which can displace the root; an outgroup that is actually a member of the ingroup roots the tree inside the group. When two plausible outgroups disagree, the disagreement is information — it usually points to a model problem or to genuinely ambiguous placement.

## Midpoint rooting

Midpoint rooting places the root at the point that divides the path between the two most distant tips equally. It assumes an approximately constant rate across lineages, the same assumption as a strict molecular clock.

The method is fast and needs no external taxon, which explains its use in viral and bacterial work where sampling dates constrain the rate. It is also easy to over-read: under rate variation the midpoint can fall on a branch with no biological meaning, and an "ancestral" sequence reconstructed from that root is an artefact of the assumption.

## Checks before trusting a root

- Root with more than one outgroup and confirm the ingroup remains monophyletic.
- Compare outgroup and midpoint results. Agreement is weak evidence; disagreement is a reason to look closer.
- Inspect branch lengths. A root on a very long branch, or on one with poor support, deserves suspicion.
- State the assumption. "Rooted with X as outgroup" and "rooted at the midpoint" are different claims.

:::info
**Have your own data?** Omicslab runs these analyses on private datasets. [Contact us](/contact) to discuss scope.
:::

## References

- Huelsenbeck, Bollback & Levine (2002), *Systematic Biology* — [doi:10.1080/106351502753475862](https://doi.org/10.1080/106351502753475862)
- Holland, Penny & Hendy (2003), *Systematic Biology* — [doi:10.1080/10635150390192771](https://doi.org/10.1080/10635150390192771)
- Drummond & Rambaut (2007), *BMC Evolutionary Biology* — [doi:10.1186/1471-2148-7-214](https://doi.org/10.1186/1471-2148-7-214)
- Figure source: OUStudent2023, *Rooted vs unrooted phylogenetic tree* — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rooted_vs_unrooted_phylogenetic_tree.jpg), CC BY-SA 4.0
