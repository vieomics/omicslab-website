---
slug: llm-in-bioinformatics
title: "Large language models in bioinformatics: where they help and where they mislead"
description: "General-purpose language models are useful for code, documentation and literature triage, and unreliable for sequence-level claims. A short account of the tasks where we use them, with the checks that keep errors out of the results."
authors: [vieomics]
tags: [platform, large-language-models, article]
image: ./imgs/llm-in-bioinformatics-cover.jpg
---

:::info
Two different things are called a large language model in bioinformatics. One is a general assistant trained on text and code, used to draft scripts, explain errors and summarise papers. The other is a domain model trained on sequences or biomedical text, such as BioGPT or DNABERT. They have different failure modes, and most of the disappointment we have seen comes from using the first for tasks that need the second.
:::

## What text models do well

The tasks where a general model consistently saved us time are the ones with a fast check. Drafting a Snakemake rule or a small parsing script is one: the code either runs or it does not, and the error message is immediate. Explaining a stack trace, converting a table between formats, and writing the first draft of documentation follow the same pattern, because verification is cheap.

Literature triage also works, with a caveat. A model can group abstracts by topic, propose search terms, or summarise a methods section in plain language. It cannot be trusted to report what a paper found, because a plausible summary and a fabricated one read the same.

## What they are weak at

Citations are the clearest failure. Language models generate references that look correct — author, journal, year, volume — and do not exist. Any bibliography produced with assistance has to be resolved against a database before it is used.

Numeric reasoning is the second. Effect sizes, p-values, coverage thresholds and memory requirements are frequently garbled, and a model will state a wrong figure with the same confidence as a right one. The third is tool specifics: flag names, default parameters and version behaviour change, and a model trained on older documentation will describe a pipeline that no longer exists.

Sequence-level work belongs to domain models, and even there the evidence is mixed. Protein language models learn useful representations from sequence databases, and DNA language models such as DNABERT learn k-mer context, but a chat model asked to interpret a variant is producing text, not a prediction.

## A working division of labour

| Task | Evidence available | How we use it |
|---|---|---|
| Draft pipeline code | Runs or fails immediately | Generate, then test on a small dataset |
| Explain an error message | Verifiable against the log | Use as a first hypothesis |
| Summarise a paper | Checkable against the source | Draft only; cite the original |
| Extract fields from methods | Compared with a curated set | Assist, with human review |
| Interpret a variant | Requires curated evidence | Not used; use annotation resources |

*Table 1 — Five tasks, the evidence available to check them, and the role we give a language model in each.*

The pattern is that the model accelerates the first draft and the human keeps the judgement. Where a task has no cheap check — a clinical interpretation, a claim about a pathway, a recommendation for a patient — assistance is not worth the review burden it creates.

## Evaluation before adoption

For extraction tasks we build a small gold set: fifty methods sections or abstracts annotated by hand, with the fields we care about. A model is useful if it recovers those fields at a rate that reduces review time, measured against the same set each time a model or prompt changes. Without that set, impressions dominate, and a model that is fluent but wrong will look better than one that is terse and right.

Two operational rules have held up. First, no unpublished or personal data goes into a third-party service; the privacy terms of a consumer chat interface are not a data processing agreement. Second, any generated text that reaches a report is treated as untrusted input until a person has checked it against a source.

## What to expect in practice

The honest summary is that these tools are good at language and code, and weak at biology. That is still useful: a large share of bioinformatics work is language and code — documentation, glue scripts, error messages, reading. The mistake is to extend the competence from the part that is checkable to the part that is not.

:::info
**Running this in production?** Omicslab runs GPU and CPU pipelines with pinned versions and cost estimates. [Contact us](/contact) to discuss scope.
:::

## References

- Zhao et al. (2023), *arXiv* — [arXiv:2303.18223](https://arxiv.org/abs/2303.18223)
- Thirunavukarasu et al. (2023), *Nature Medicine* — [doi:10.1038/s41591-023-02448-8](https://doi.org/10.1038/s41591-023-02448-8)
- Clusmann et al. (2023), *Communications Medicine* — [doi:10.1038/s43856-023-00370-1](https://doi.org/10.1038/s43856-023-00370-1)
- Luo et al. (2022), *Briefings in Bioinformatics* — [doi:10.1093/bib/bbac409](https://doi.org/10.1093/bib/bbac409)
- Ji et al. (2021), *Bioinformatics* — [doi:10.1093/bioinformatics/btab083](https://doi.org/10.1093/bioinformatics/btab083)
