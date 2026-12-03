---
slug: code-review-bioinformatics
title: "Code review for bioinformatics"
description: "In bioinformatics, the errors that matter most are often invisible to tests: a swapped sample sheet, a mismatched pairing, a covariate left out of the model. This post describes what code review adds over testing in analysis code, and how small changes and a checklist help."
tags: [bioinformatics, code-review, article]
authors: [vieomics]
image: ./imgs/code-review-bioinformatics-cover.jpg
---

:::info
Code review is standard in software teams and uneven in analysis teams, partly because the payoff is less obvious. A unit test cannot detect that two sample groups were swapped in a metadata table, or that a paired analysis was run as unpaired — the code is correct, and the comparison is wrong. That is the gap review fills: a second person reads the intent, the design and the assumptions, not only the syntax. Studies of modern code review, such as the one by Bacchelli and Bird, found that practitioners value it mostly for these softer benefits — shared knowledge and better design — more than for defect detection alone.
:::

## Review the design before the lines

In analysis code, the highest-value review questions are statistical and biological, not stylistic. Are cases and controls matched the way the design claims? Is the pairing or blocking structure in the model consistent with how the samples were collected? Does the normalisation method suit this data, or was it inherited from a previous project? A reviewer who asks these questions at the samplesheet and the model formula can catch errors no test would, because the test was written against the same wrong assumption. In our experience, a review of the design document before the first commit returns more than a review of the finished script.

## Keep changes small

Reviewers read less thoroughly as the change grows, an effect documented in the code-review literature rather than a matter of opinion. In practice for analysis code, small means one step: a changed filter, a new summarisation, one table added to a report. Large changes that combine a new method with new data and a new figure are better split, so that the statistical choice can be reviewed on its own. The same argument applies to pipelines: a pull request that changes a parameter and one that swaps a tool version should not be a single commit.

## A short checklist keeps the base cases covered

A checklist does not replace judgement; it frees it. For bioinformatics code, the recurring items are specific: no absolute paths or credentials committed; sample identifiers checked against the samplesheet; random seeds set and recorded; intermediate outputs named so they can be traced to inputs; a version bump or changelog entry when behaviour changes. Most are mechanical, which is why a checklist handles them and leaves the reviewer's attention for the design questions.

## Comment on the code, and answer the comments

The tone findings in the review literature are consistent: comments about the code, phrased as questions or suggestions, lead to fewer disputes than judgements about the author. For analysis code one addition applies — when a reviewer questions a statistical choice, the response should cite something, whether a package vignette, a methods paper or a benchmark, so the discussion converges on evidence rather than preference. The comments and the author's replies also form a record: six months later, the reason a model included a batch term is documented in the thread, not in anyone's memory.

## Make review affordable

Review competes with analysis time, and it loses when it is expensive. Two practices keep it cheap enough to survive deadlines: reviewing design documents early, which takes minutes rather than hours, and automating what can be automated — formatting, linting and unit tests — so the reviewer never spends a comment on something a machine could check. In teams that maintain both analyses and pipelines, distinguishing the two review paths has helped in our tests: pipeline changes get the full checklist, exploratory notebooks a lighter pass focused on their conclusions.

| Review pass | Key question |
|---|---|
| Design | Does the statistical comparison match the study design? |
| Samplesheet | Do identifiers, pairing and group labels match the raw data? |
| Code | Any absolute paths, silent drops of samples, or unseeded randomness? |
| Output | Can each figure be traced to its input files and versions? |
| Thread | Are open comments resolved with evidence or a recorded decision? |

*Table 1 — One pass through a review, and the question each pass is responsible for answering.*

:::info
**Building a team workflow?** Omicslab runs and documents pipelines for private projects. [Contact us](/contact) to discuss scope.
:::

## References

- Bacchelli A, Bird C. Expectations, outcomes, and challenges of modern code review. *Proceedings of the 35th International Conference on Software Engineering (ICSE).* 2013:727–736. [doi:10.1109/ICSE.2013.110](https://doi.org/10.1109/ICSE.2013.110)
- Wilson G, Aruliah DA, Brown CT, et al. Best Practices for Scientific Computing. *PLoS Biol.* 2014;12(1):e1001745. [doi:10.1371/journal.pbio.1001745](https://doi.org/10.1371/journal.pbio.1001745)
- The Turing Way Community. The Turing Way: A handbook for reproducible, ethical and collaborative research. 2022. [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
