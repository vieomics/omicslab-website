---
slug: ai-model-breast-cancer-deployment-part3
title: "Building an AI model for breast cancer classification (Part 3): from experiment to deployment with MLflow on Omicslab"
description: "A deployment is more than a saved model. This post describes how we run experiments in Studio, track runs and register models with MLflow, and move a cfDNA classifier through submit, review, release, monitoring and rollback on Omicslab. MLflow is a dedicated lifecycle service; Omicslab controls authentication, roles, storage and audit. Research use only."
series: AI for breast-cancer classification
seriesOrder: 3
authors: [vieomics]
tags: [machine-learning, platform, cancer-genomics, AI, article, custom-solutions]
image: ./imgs/mlflow-deployment-cover.jpg
citations:
  - https://mlflow.org/docs/latest/
  - https://mlflow.org/docs/latest/tracking.html
  - https://mlflow.org/docs/latest/model-registry.html
---

:::info
A model that stays in a notebook is not a deployment. Between a trained model and a service that another person can use, there are versioned artifacts, an input schema, access control, an approval step, a release record and a way to roll back.

This post covers that path on Omicslab. MLflow is the dedicated model-lifecycle service: it tracks experiments and runs the model registry. Omicslab remains the identity and governance layer: authentication, workspace roles, storage, compute and audit. The cfDNA classifier from [Part 2](/en/blogs/ai-model-breast-cancer-cfdna-practice-part2) is the example. The deployment is for research use; it is not a clinical validation.
:::

## 1. Why deployment is a separate problem

A model file is not a service. A saved `model.pkl` or `model.json` does not tell you which features it expects, which data version it was trained on, which threshold was chosen, or who approved it. It also does not give you a way to replace it when a new version performs better — or to put the old one back when it does not.

The notebook-to-production gap is usually made of small, unglamorous omissions:

- the environment is not pinned, so the model cannot be rebuilt;
- the feature list is implicit in the notebook, not in a schema;
- the decision threshold is not recorded, so the reported sensitivity cannot be reproduced;
- the training data version is unknown;
- there is no owner, no approval and no rollback path.

In omics, the constraints are stronger. Artifacts can be large, data access is role-sensitive, batch effects can change the input distribution, and a model that looks stable on a case–control cohort may not transfer to a screening population. Deployment has to preserve the evaluation evidence, not just the weights.

MLflow helps with the lifecycle: experiments, runs, parameters, metrics, artifacts, model versions and aliases. It does not validate the model clinically, clean the data, replace the platform’s authentication, or decide whether a model should be used. Those remain platform and governance responsibilities.

## 2. The architecture: Omicslab + MLflow

MLflow documents three tracking setups: localhost with local files, localhost with separate artifact and metadata stores, and remote tracking with a tracking server. Omicslab supports all three. The first two are useful for a single user in Studio; the third is the shared service described here, with the platform gateway in front.

![Three MLflow tracking setups: localhost, localhost with separate stores, and remote tracking with a tracking server](./imgs/mlflow-tracking-setup-overview.png)

*Figure 1 — The three MLflow tracking setups: (1) localhost with local files, (2) localhost with separate artifact and metadata stores, and (3) remote tracking with a tracking server. Omicslab supports all three: Studio can use the local/default mode for a quick run, a workspace can attach separate stores, and the platform’s remote tracking service provides the shared, authenticated setup for teams. Source: MLflow documentation, [Tracking setup overview](https://mlflow.org/docs/latest/tracking.html), Apache 2.0; unchanged.*

| Component | Responsibility |
|---|---|
| Omicslab identity | SSO, MFA, short-lived tokens, workspace roles |
| Studio | Experiment authoring, run launch, MLflow UI access |
| Platform jobs | Training, batch scoring, containerised serving |
| MLflow tracking | Experiments, runs, params, metrics, artifacts |
| MLflow registry | Model versions, aliases, metadata, approval state |
| Object storage | Model files, plots, evaluation reports |
| Platform gateway | Authentication, authorisation, rate limits, audit |

MLflow is a dedicated service behind the platform gateway. Users do not get a separate MLflow account and do not reach the tracking server directly. They authenticate to Omicslab; the platform issues a short-lived token; the gateway validates the token and forwards the request with the workspace and role context. MLflow is not the identity provider — Omicslab remains the source of truth.

The same pattern applies to a self-hosted deployment: the MLflow service, metadata store and artifact store run inside the customer’s environment, behind the same platform authentication and authorisation model.

## 3. Experiments in Studio

A data scientist opens Studio in a workspace, starts an environment, and runs an experiment. The platform injects the tracking URI and a scoped token, so the user does not copy credentials into a notebook.

A run logs four kinds of evidence:

- **Parameters:** model family, feature budget k, random seed, threshold policy.
- **Metrics:** AUC, sensitivity at the chosen specificity, calibration error, and the metric interval across repeats.
- **Artifacts:** the model, the confusion matrix, the calibration plot, the feature list and the evaluation report.
- **Tags:** dataset version or hash, code commit, environment lock, owner and intended use.

The comparison view is where MLflow earns its place. Runs can be sorted by AUC, filtered by feature family, or compared across seeds. The parallel-coordinates view makes the trade-off between feature budget and sensitivity visible. The point is not to find the single best run; it is to keep the evidence for why a version was chosen.

At the end of the experiment, one run is promoted to a registered model version. The rest remain as history.

## 4. The model registry

A registered model is a named entity, such as `cfdna-bc-classifier`. Each version is immutable: version 1, version 2, and so on. The registry stores:

- the model artifact and its environment;
- the input/output signature;
- the training data version and code commit;
- the evaluation metrics and the chosen operating point;
- the intended use, limitations and owner;
- the approval state.

Aliases are the deployment pointers: `candidate`, `production`, `archived`. They are easier to reason about than mutable stages. A release is an alias change, not a rebuild. A rollback is the reverse alias change. The old artifact is still there, so rollback does not depend on retraining.

The model signature matters for deployment. It states which feature columns are expected, their types, and what the model returns. A serving layer can reject a request that does not match the schema instead of silently producing a prediction from the wrong columns.

## 5. Submit, release, rollback

A model version moves through a controlled lifecycle:

| Step | Action | Who | Evidence |
|---|---|---|---|
| **Submit** | Register the version, attach metrics and artifacts, request review | Data scientist | Run ID, model version, signature, evaluation report |
| **Review** | Check data provenance, leakage controls, calibration and limitations | Reviewer or model owner | Approval note |
| **Release** | Assign the `production` alias, deploy the serving or batch job | ML lead or platform admin | Release record, deployment ID |
| **Monitor** | Track input drift, prediction distribution, errors and, when labels arrive, performance | Model owner | Monitoring dashboard |
| **Rollback** | Move the alias back to the previous version | On-call engineer or owner | Rollback record with reason |

Release gates should be explicit. A model should not reach `production` just because its AUC is high. The review should check:

- the evaluation design and the data version;
- the operating point and its calibration;
- external validation, if the claim requires it;
- the intended use and the limitations;
- the rollback version and the monitoring plan.

A canary or shadow release is useful when the model is served online: route a small fraction of traffic, or run the new version in shadow mode, before moving the alias. For batch scoring, the equivalent is to run the new version on a fixed evaluation cohort and compare the outputs before switching the production job.

## 6. What the platform controls

The platform is not just a proxy in front of MLflow. It owns the controls that make the service usable in an organisation:

- **Authentication.** SSO and MFA at the platform; MLflow trusts the platform token. There is no separate MLflow password store.
- **Authorisation.** Workspace roles decide who can run experiments, register a model, approve a release or move the production alias. A viewer can read metrics but cannot release.
- **Storage and retention.** Artifacts live in platform object storage; retention and deletion follow the workspace policy. Model files, evaluation reports and plots are treated as project data.
- **Audit.** The platform records who ran what, with which data version, which model version and which release decision. That record is the difference between a deployment and an untracked model file.
- **Cost attribution.** Compute and storage are attributed to the workspace and the run, so a model’s operating cost is visible.
- **Data governance.** The public platform is intended for non-human, simulated or lawfully published/de-identified data. Sensitive human genomic data belongs in a self-hosted deployment, where the same MLflow pattern runs inside the customer’s environment.

## 7. A worked example: the cfDNA classifier

The model from Part 2 is a useful example because its evaluation is documented end to end. The selected feature set is trained in a platform job, the run logs the feature budget, the random seed, the AUC, the sensitivity at the chosen specificity and the calibration plot, and the model is registered as `cfdna-bc-classifier` version 1.

The review does not ask “is the AUC high?” It asks:

- Which cohort and which label definition?
- Was the feature selection fitted inside the training fold?
- What is the operating point, and how stable is it across repeats?
- Is there an external cohort, and what does it contain?
- What is the intended use, and what does the model not claim?

Only then does the version receive the `candidate` alias. A batch scoring run on a fixed evaluation set checks that the packaged model reproduces the evaluation. If it does, the version moves to `production` for research use. If a later version has worse calibration or a drift alert, the alias moves back to version 1 and the reason is recorded.

This is the part that matters: the deployment preserves the evidence. The model card, the run, the data version and the release record stay linked.

## 8. Limitations

MLflow is a lifecycle tool, not a validation framework. It does not prove that a model is clinically useful, and it does not replace a prospective study, a quality-management system or regulatory review.

It also does not solve data problems. If the training data has batch confounding, a non-exchangeable split or a label definition that does not match the intended use, MLflow will faithfully version a model that should not be released. The evaluation work in Parts 1 and 2 remains the gate.

Monitoring is another limit. In omics, labels may arrive months later, so performance monitoring lags. Input drift, prediction distribution and data-quality checks can be monitored earlier, but they are proxies, not proof. A model that is stable in the registry can still be wrong in a new population.

Finally, deployment is a shared responsibility. The platform controls authentication, storage and audit; the model owner controls the data, the evaluation and the release decision. Neither side can substitute for the other.

## 9. Checklist

Before a model moves to `production`:

- [ ] The training data version and code commit are recorded.
- [ ] The environment is pinned and the model can be rebuilt.
- [ ] The feature list and input signature are explicit.
- [ ] The evaluation includes the operating point, calibration and an interval.
- [ ] The limitations and intended use are documented.
- [ ] The rollback version and the monitoring plan are defined.
- [ ] The release is approved by someone other than the author.
- [ ] The release and rollback are recorded in the platform audit log.

:::info
**Deploying a model on Omicslab?** The platform provides the Studio environment, authentication, workspace roles, storage and compute; MLflow provides the experiment tracking and model registry. [Contact us](/contact) to discuss a research deployment or a self-hosted setup.
:::

## References

- MLflow documentation — [mlflow.org/docs/latest](https://mlflow.org/docs/latest/)
- MLflow Tracking — [mlflow.org/docs/latest/tracking.html](https://mlflow.org/docs/latest/tracking.html)
- MLflow Model Registry — [mlflow.org/docs/latest/model-registry.html](https://mlflow.org/docs/latest/model-registry.html)
- MLflow and the MLflow logo are trademarks of their respective owners; the logo is used here for identification only.
