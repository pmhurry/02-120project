# Checkpoint 4: Compound shortlist, final evidence, and submission — due December 1, 2026

Finish the [deployed engine](CHECKPOINT_3.md), evaluate compounds associated with
its top genes using published experiments, and submit the app, code, video, and
required documentation. The final product is a shortlist of compounds worth
testing, with evidence and open questions for each.
It also includes a model predicting one selected protein's measured response to
compounds from their chemical structures, evaluated on compounds withheld from
training, subject to the checkpoint 3 data-feasibility gate.

Three sessions of roughly 60–90 minutes on November 22, 24, and 30. November 23
and 25 are movable catch-up slots. Keep November 26–29 free of essential work;
December 1 is the final deadline and demo day. Save journals and review/commit each session.

## Conditional virtual screening

The core predictive result is the frozen scaffold-held-out evaluation from
checkpoint 3, including weak or negative results. Before opening the final test,
document what performance relative to the mean baseline and what chemical coverage
would justify screening. Feasible data alone do not establish useful predictions.
Only proceed if the held-out evidence supports the intended use; otherwise report
the limitation and retain experimental evidence review as the shortlist basis.

## Session 1 — November 22: Findings and reproducibility

- [x] Resolve correctness/usability issues without adding major features.
- [x] Review the three initial top-gene profiles and their compounds; expand toward five genes only if evidence and time permit. Retain missing-compound and unresolved cases in the report.
- [x] For each candidate, state spatial observations, replicate agreement, tractability, tissue context, reported liabilities, and unresolved intervention direction.
- [x] Review functional evidence and contradictions with citations; explain a concrete experiment to test the hypothesis.
- [x] Audit each target's "blocking may help", "activation may help", "mixed/context-dependent", or "unknown" label against the cited experiments. Explain potential damage-versus-repair roles and whether evidence matches the injury stage and liver model; preserve uncertainty rather than forcing a harmful/helpful classification.
- [x] For each shortlisted compound, explain what it affects, what published experiments show, whether the desired action is supported, and what remains unknown. Separate measured observations from predictions.
- [x] Compare compounds using the documented evidence categories; avoid comparing raw activity numbers across incompatible experiments or treating approval for another condition as evidence of benefit here.
- [x] Propose a follow-up experiment for the strongest supported gene–compound pair: relevant liver model, compound dose range and duration, untreated/solvent control, injury-related outcome, and cell-survival measurement. If no pair is adequately supported, explain what evidence is needed first.
- [x] Include early injury and later recovery measurements in the proposed experiment so reduced damage can be distinguished from delayed healing; specify liver-function or repair outcomes where appropriate. Account for effects on other proteins before attributing a compound's result to the selected gene.
- [x] State that reviewing only top genes cannot show that the ranking outperforms other selection methods. If feasible, review one or two lower-ranked genes with the same rules as an illustrative comparison, without claiming statistical validation.
- [x] Report ranking sensitivity and compare with the spatial-only screen, including coverage and knowledge bias.
- [x] Distinguish hypotheses from causal, clinical efficacy, or toxicity claims; collagen-label agreement is not independent validation.
- [x] Test clean setup/offline rebuild using README, checksums, and exported configuration; verify hosted results agree.
- [x] Reproduce the frozen model's test predictions and baseline comparison without selecting new settings from test results. Report RMSE, MAE, and R² against the training-mean baseline on the same test compounds, sample sizes, Murcko scaffold split rules, fingerprint radius/size, exclusions, and limitations; distinguish target-activity prediction from liver-injury outcomes.
- [x] Decide whether held-out performance and chemical coverage meet the screening criteria documented before final evaluation. A dataset passing feasibility checks is insufficient on its own. If performance is weak or data inadequate, document the result and leave virtual screening unperformed.
- **Not applicable.** If justified, choose a small versioned virtual library of untested or unsynthesized candidates with traceable identifiers, structures, provenance, and any known activity records. Remove training/evaluation compounds and standardize structures with the same RDKit policy used for modeling.
- **Not applicable.** Score the eligible library with the frozen Morgan-fingerprint/Random Forest pipeline, rank by predicted pActivity, and record filtering rules and all exclusion counts. Do not tune the model using the desired shortlist.
- **Not applicable.** Export a diverse candidate shortlist with predicted endpoint/scale, model version, nearest-training-compound Tanimoto similarity, scaffold, and experimental-evidence status. Flag unfamiliar chemistry; similarity is not a calibrated confidence interval. Avoid filling the shortlist with near-identical high scorers and keep predictions separate from measured activity.
- [x] Explain that candidates are hypotheses for experimental testing; predicted potency/affinity does not establish intervention direction, selectivity, synthesis feasibility, safety, or liver benefit. Retain published-evidence candidates even when screening is not supported.

See the [final evidence review](FINAL_EVIDENCE.md) for findings, sensitivity,
and the screening decision. Library selection, scoring, and prediction-based
shortlisting are conditional and did not apply.

## Session 2 — November 24: Demonstration and materials

- [x] Finalize narration: question, dataset, gene ranking, one gene–compound example, published experimental evidence, model predictions versus held-out measurements and baseline, proposed next experiment, sensitivity, and limitations. State any model feasibility failure plainly.
- [x] Verify the 3:07 demonstration draft for duration, audio, and legibility.
- [ ] Record the final demonstration in the student’s own voice and verify duration, audio, and playback.
- [ ] Publish the student-narrated video, verify access from both the README and the app, and confirm any additional hosting instructions in Canvas.
- [x] Assemble submission links against the project description and review the required journals.
- [x] Keep historical logs intact; do not reconstruct missing work as if recorded contemporaneously.

See the [submission materials and final Vimeo recording](SUBMISSION.md).

Use November 25 for any recording retry rather than reserving essential video work
for the deadline.

## Session 3 — November 30: Final review

- [x] Verify the public guide in a fresh browser and compare the hosted report, video draft, and downloads with the local artifacts.
- [x] Confirm repository, versioned model configuration, data manifests, citations, and known limitations are current.
- [x] Verify the compound download, action directions, measurement units, and evidence labels against the reviewed records. Check citations against the original studies or their PubMed records where publisher requests are blocked.
- [x] Verify the model version, prediction downloads, measurement scale, training-similarity labels, and agreement between displayed and saved predictions; confirm reproducible setup includes the required chemistry/model dependencies.
- [ ] Verify code/docs are committed and pushed and the deployment uses the same reviewed version.
- [ ] Practice explaining barcode alignment, normalization, mouse-level contrasts, mapping uncertainty, weights, and why missing safety data are not evidence of safety.
- [ ] Practice explaining why high gene expression does not establish that blocking its protein helps, and why a compound shortlist is not a demonstrated treatment. Describe RL as a future way to choose experiments as results arrive.
- [x] Document the future RL feedback requirements: experimental outcomes, timing, controls, and an evaluation against fixed ranking and random selection. Explain why expression changes and literature labels alone cannot establish treatment benefit; do not claim an RL result without implementing and evaluating it on suitable data.
- [x] Prepare the [demo script](DEMO_NARRATION.md) and [practice materials](journal/README.md) for demo day and the December 3 assessment.

### Future sequential experiment selection

A future reinforcement-learning study would need outcomes from defined
target–compound experiments, including dose and time of administration,
matched injured vehicle and uninjured controls, early injury and survival,
and later liver function and repair. Evaluate experiment selection against
fixed ranking and random selection under the same budget and outcome
criteria, using independent evaluation data. Expression changes and
literature labels alone cannot establish treatment benefit. This project
reports no reinforcement-learning evaluation.

## December 1 — Final deadline

- [x] Audit the project description and recheck available deliverable links.
- [x] Update the README and project guide source to link to the student’s Vimeo recording.
- [ ] Verify signed-out playback, duration, and narration on Vimeo.
- [ ] Submit all course-required materials and verify the submission receipt/status.

**Done means:** the engine, auditable results, gene–compound evidence table,
justified shortlist (or documented evidence gaps), proposed follow-up experiment, video, sources,
and journals are accessible and submitted, and the model's assumptions and limits
can be explained. The predictive component has an honest held-out evaluation
against a baseline, or an explicitly reported unmet objective due to inadequate
data. RL remains a future extension. No essential work depends on Thanksgiving break.
