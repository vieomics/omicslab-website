---
slug: r-for-biologists
title: "R for biologists: data frames and models"
description: "R remains the usual environment for statistical genomics, and most of its daily use comes down to two ideas: the data frame and the model formula. This post describes how they fit together, and where silent coercion and environment state cause trouble."
tags: [genomics, reproducibility, article]
authors: [vieomics]
image: ./imgs/r-for-biologists-cover.jpg
---

:::info
R holds its place in genomics not because it is a convenient scripting language — it is not, in several respects — but because the statistical methods biologists need are published in R packages first: Bioconductor, edgeR, DESeq2, limma. Working well in R therefore means being comfortable with two structures: the data frame that holds the samples and measurements, and the formula that states the model. Most of the recurring problems in our experience sit at the edges of those two ideas — untidy tables and silent type coercion.
:::

## The data frame is the unit of work

A data frame is a table whose columns can hold numbers, characters or factors, and it is the structure that nearly every statistical function in R accepts. Samples as rows, measurements and metadata as columns is the arrangement that matches how the modelling functions expect their input. Two habits tend to keep data frames workable: keeping one table per concept rather than many half-copies, and never relying on row order to match two tables — a join on a key column is safer than an assumption that rows were sorted the same way.

## Keep the table tidy before modelling

Analyses in our tests run more smoothly when the data reach the model in a tidy shape: one observation per row, one variable per column, variables as columns named for what they measure. Count matrices from RNA-seq work are an exception in storage, but the sample metadata table and the results tables benefit from this shape. A sorting or aggregation step done in a spreadsheet before import is a step whose history is lost; doing it in R code keeps the transformation visible and repeatable, which is the part that matters when a reviewer asks how a number was derived.

## The formula syntax is the model specification

Expressions such as `counts ~ batch + condition` are not documentation — they are the model. The design matrix that R builds from the formula determines what the coefficients mean, and a term left out or added changes the comparison being tested. Interactions (`condition:batch`) and random effects (in mixed models) are declared in the same syntax, so reading the formula aloud is a reasonable review step for any modelling script. The regression chapters of the R manual and each package's vignette state exactly how the design matrix is constructed, and checking them has prevented more than one mis-specified comparison.

## Watch the silent coercions

R converts between types quietly, and that is where most surprising behaviour in our experience has come from. Since R 4.0, `stringsAsFactors` defaults to false, so older scripts and answers written before that change behave differently on the same data. Reading a table with a column of mixed values can silently turn numbers into text; a factor whose level order does not match the intended reference group changes the intercept a coefficient is measured against. Checking column types with `str()` after every import is a small step with a good return.

## Record the session, not only the script

The same script with different package versions can give different numbers, so the session that produced a figure belongs with the result: `sessionInfo()` output, the seed set with `set.seed()` for anything random, and the versions of the packages used. Tools that pin package versions per project exist for exactly this purpose. In the statistical documentation and in practice, a figure without its session record is harder to defend months later.

| Task | Base R | Tidyverse equivalent |
|---|---|---|
| Read a table | `read.csv()` | `read_csv()` |
| Filter rows | `df[df$x > 5, ]` | `filter(df, x > 5)` |
| Summarise by group | `aggregate()` | `group_by()` + `summarise()` |
| Join two tables | `merge()` | `left_join()` |
| Plot | `plot()` | `ggplot()` |

*Table 1 — Common tasks written in base R and in the tidyverse; both are acceptable, but one style per project reads better.*

:::info
**Building a team workflow?** Omicslab runs and documents pipelines for private projects. [Contact us](/contact) to discuss scope.
:::

## References

- R Core Team (2025). R: A Language and Environment for Statistical Computing. R Foundation for Statistical Computing, Vienna. [cran.r-project.org](https://cran.r-project.org)
- Wickham H. Tidy Data. *J Stat Softw.* 2014;59(10):1–23. [doi:10.18637/jss.v059.i10](https://doi.org/10.18637/jss.v059.i10)
- Wickham H, Averick M, Bryan J, et al. Welcome to the Tidyverse. *J Open Source Softw.* 2019;4(43):1686. [doi:10.21105/joss.01686](https://doi.org/10.21105/joss.01686)
- Sandve GK, Nekrutenko A, Taylor J, Hovig E. Ten simple rules for reproducible computational research. *PLoS Comput Biol.* 2013;9(10):e1003285. [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
