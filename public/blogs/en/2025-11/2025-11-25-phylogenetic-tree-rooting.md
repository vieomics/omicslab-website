---
slug: phylogenetic-tree-rooting
title: "Rooting a phylogenetic tree: outgroup and midpoint methods, and what each assumes"
description: "An unrooted tree shows relationships but not direction. This note compares outgroup and midpoint rooting, the assumptions behind each, and the checks that make a rooting choice defensible."
authors: [vieomics]
tags: [phylogenetics, tree-building, methods, article]
image: ./imgs/phylogenetic-tree-rooting-cover.jpg
---

:::info
An unrooted tree describes which sequences are similar, not which lineage came first. Rooting adds that direction, and every rooting method carries an assumption that the alignment alone cannot test. This note compares the two approaches used most often — an outgroup and a midpoint root — and the checks worth running before either is reported.
:::

## What an unrooted tree can and cannot say

Most inference programs return an unrooted topology for reversible substitution models, because the likelihood does not change when the root moves along the tree. The topology describes splits between taxa; the root is additional information that has to come from somewhere else.

If the question is whether two samples are closer to each other than to a reference, no root is needed. If it concerns the order of divergence or an ancestral state, the root is the answer, and the method used to obtain it belongs in the methods section.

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
