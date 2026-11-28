# Checkpoint 4 evidence review

The three reviewed targets remain hypotheses for follow-up after acetaminophen
(APAP) injury. TD139 is a probe for the Gal-3 hypothesis if mouse liver exposure
and selectivity can be established. Milatuzumab remains an antibody comparator.
LY3000328 has evidence in chronic fibrosis. The acute APAP shortlist has no
compound with established benefit and recovery in the same model. The
[compound table](results/compound_activity/reviewed_compounds.csv) retains all
three cases and links the underlying experiments.

## Spatial and ranking evidence

Contrasts are annotated-region minus other-region mean log-normalized RNA,
with 48 h mice m4/m5 and 72 h mice m1/m2. All four later contrasts are
positive for each featured gene. The 24 h necrotic-region annotation provides
separate context. Two mice per time limit replication, and collagen-linked
annotations make agreement for collagen markers partly circular.

| Target | 48 h contrasts | 72 h contrasts | Spatial / tractability / disease | Default / spatial-only rank | Spatial-heavy / equal / 48 h / 72 h |
| --- | --- | --- | --- | --- | --- |
| CD74 | 1.051, 0.659 | 1.245, 1.305 | 0.476 / 1.0 / 0.024 | 1 / 26 | 2 / 1 / 4 / 1 |
| LGALS3 | 1.169, 0.902 | 1.179, 1.448 | 0.508 / 0.8 / 0.114 | 2 / 17 | 3 / 3 / 3 / 2 |
| CTSS | 1.011, 0.918 | 1.189, 1.451 | 0.511 / 0.8 / 0.015 | 3 / 15 | 4 / 12 / 5 / 4 |
| COL3A1 | 1.653, 1.487 | 1.597, 1.816 | 0.606 / 0.0 / 0.027 | 47 / 2 | 12 / 672 / 46 / 42 |

Of 32,285 screened features, 4,789 pass the stable-ID orthology gate and 2,248
enter the complete ranking. The two top tens have zero overlap. Lyz2 leads the
spatial screen and has ambiguous orthology. COL3A1 illustrates how a strongly
enriched marker falls when tractability enters the score. Its RNA is 91.0 nTPM
in normal human liver and 2,222.3 in cervix, and its profile carries a ToxCast
record. Its direction remains unknown here and the review establishes no
candidate compound. The ranking favors mapped and previously studied targets.
The illustrative comparison and top-target review provide no estimate of which
selection method finds better interventions. [Ranking methods and coverage](RANKING.md) · [Auditable ranks](results/ranking/HP_0001395/complete_ranking.csv)

## Compound and direction audit

- **CD74, mixed/context-dependent.** Anti-MIF reduced acute APAP injury in mice,
  while CD74 knockdown reduced MIF-induced signaling in a CCl₄ context.
  MIF–CD74 signaling also protected hepatocytes in metabolic stress models.
  Which role dominates during APAP recovery remains open. Milatuzumab binds
  human CD74, with infusion reactions reported in a lymphoma study. Direct
  blockade of hepatic MIF–CD74 signaling and mouse target engagement are
  unresolved. Normal human RNA is 1,093.3 nTPM in liver and 4,925.3 in tonsil.
  The collected target records list no liabilities. A direct small-molecule
  candidate with APAP evidence remains missing.
  [APAP study](https://doi.org/10.1002/iid3.840) · [CCl₄ study](https://doi.org/10.1038/srep27665) · [Metabolic study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4232286/) · [Antibody study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4855286/)
- **LGALS3, mixed/context-dependent.** Whole-body Gal-3 loss reduced later APAP
  hepatotoxicity and altered macrophages and hepatocyte proliferation during
  repair. TD139 binds purified human Gal-3 (ITC Kd 68 nM) and Gal-1.
  In HBs-transgenic mice it raised ALT, consistent with an injury-protective
  role for Gal-3 in that setting. Post-injury drug dosing in APAP is unresolved.
  Normal human RNA is 25.5 nTPM in liver and 1,118.6 in colon. The collected
  ClinPGx record concerns a beta-lactam reaction and does not establish a TD139
  effect. The HBs-transgenic ALT result is the compound-specific liability signal.
  [APAP injury](https://pubmed.ncbi.nlm.nih.gov/22461450/) · [APAP repair](https://doi.org/10.4049/jimmunol.1201851) · [TD139 binding](https://www.nature.com/articles/srep29457.pdf) · [HBs-transgenic study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11125742/)
- **CTSS, acute APAP direction unknown.** CTSS promoted matrix remodeling and
  stellate cell activation in chronic fibrosis. LY3000328 reduced fibrosis
  markers and ALT in a chronic CCl₄ mouse model. Its purified human CTSS
  fluorogenic IC50 was 7.7 nM. Plasma CTSS activity rebounded after an initial
  drop in a healthy-volunteer study. Whether inhibition changes acute injury or
  later repair remains open. Normal human RNA is 37.6 nTPM in liver and 127.8
  in spleen. The collected target records list no liabilities.
  [Fibrosis experiments](https://www.sciencedirect.com/science/article/pii/S0016508523008120) · [Enzyme assay](https://pmc.ncbi.nlm.nih.gov/articles/PMC4190634/) · [Volunteer study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4256622/)

Target-level tractability tiers describe available evidence for acting on a
protein. Normal-tissue RNA and sparse safety records cannot establish toxicity
or safety. The Kd, fluorogenic IC50, and lymphoma observations describe different
endpoints, so the compounds are compared by model relevance, target engagement,
and unresolved selectivity.

## Follow-up for LGALS3–TD139

Start with APAP-injured mouse precision-cut liver slices and matched uninjured
vehicle, injured vehicle, and uninjured compound controls. Randomize slices
within donor, blind readouts, and analyze independent donor mice as biological
replicates. An exploratory 0.1–10 µM concentration range brackets concentrations
used in published cell experiments and would first be checked for solubility,
tissue exposure, and viability in this model. Start after injury, then assess
early injury and survival at 6–24 h using released ALT or LDH and viable tissue
area. Confirm mouse Gal-3 engagement and measure Gal-1 engagement across the
range. Use a Gal-3-specific perturbation as a comparator to help attribute effects.

Advance only if a tolerated, target-engaging range exists. In a randomized mouse
APAP follow-up, select exposure-based doses from a tolerability and engagement
pilot. Compare injured vehicle, post-injury TD139, and uninjured controls.
Measure ALT, necrosis, and viable hepatocyte area during early injury, then
assess proliferation, resolution of necrosis, and liver function at 48–72 h.
An early injury reduction with poorer late function or regeneration would
indicate a recovery trade-off. [Published concentration context](https://pmc.ncbi.nlm.nih.gov/articles/PMC11134550/)

## Frozen model and screening decision

Galectin3-rf-v1 predicts pIC50 for one human Gal-3 HTRF competition assay
(CHEMBL5737905). For IC50 in nM, pIC50 equals 9 minus log10(IC50).
RDKit standardized parent structures and aggregated median exact measurements
for the selected assay. From 496 prefiltered rows, 162 were from other assays
and nine had a validity flag or potential duplicate. The upstream censored
count is unavailable. The 325 retained measurements formed 322 compounds.
Size-descending Murcko scaffold groups were assigned whole to the split with
the largest remaining target count, with fixed tie-breaks. Train, validation
and test contained 226, 48 and 48 compounds across 27, 28 and 29 scaffolds.
The model used chiral radius-2 Morgan fingerprints with 2,048 bits.

| Predictor | RMSE | MAE | R² |
| --- | ---: | ---: | ---: |
| Frozen Random Forest | 0.482 | 0.361 | 0.341 |
| Training mean | 0.697 | 0.541 | −0.378 |

The paired whole-scaffold 95% bootstrap interval for the RMSE gain was
0.109–0.312 pIC50. Nine of 48 test compounds fell below the validation
similarity minimum of 0.7013. The holdout supports performance above the mean
baseline within this assay. It establishes limited coverage for near-series
chemistry and leaves transfer to other assays or unfamiliar chemistry open.
The available pre-test records specify baseline and coverage as considerations
but do not establish a numerical virtual-screen acceptance threshold or a
versioned external library with demonstrated coverage. The project leaves
virtual screening unperformed and retains the experimental evidence table.
Predicted assay activity cannot establish intervention direction, selectivity,
synthesis feasibility, safety, or improved liver outcomes.
[Dataset and split manifest](results/compound_activity/galectin3_manifest.json) · [Frozen model configuration](results/compound_activity/galectin3_model_manifest.json) · [Held-out evaluation](results/compound_activity/heldout_evaluation.json) · [Prediction CSV](results/compound_activity/heldout_predictions.csv)
