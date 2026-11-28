# Checkpoint 4 demonstration narration

## Question and dataset

Which genes are worth following up after acute acetaminophen liver injury, and
what can existing compound measurements tell us? This explorer uses spatial
RNA from six mice, two each at 24, 48 and 72 hours. We align expression to the
tissue annotations by full spot barcode. We normalize each gene count by the
all-feature spot library size and apply a log transform. Within each mouse we
compare annotated regions with the other spots. The mouse is the biological
replicate. The 24-hour necrotic label provides separate context.

## Ranking and sensitivity

The later spatial score rewards positive differences in both mice. The complete
ranking requires high-confidence one-to-one mouse-to-human mapping and combines
spatial evidence at sixty percent, tractability at twenty-five, and hepatic
fibrosis association at fifteen. The spatial screen covers over thirty-two
thousand features, while only 2,248 enter the complete ranking. Their top tens
have zero overlap. CTSS moves from third to twelfth with equal weights. These
differences show the influence of coverage and prior knowledge. Collagen-related
signals partly reflect the labels used to define the regions.

## A compound example

Galectin-3 ranks second and is enriched in annotated areas in both mice at both
later times. Whole-body genetic loss reduced late injury in the acetaminophen
mouse study. The compound T D one three nine bound purified human Galectin-3
with a dissociation constant of 68 nanomolar and also binds Galectin-1. In a
different, hepatitis B transgenic model, the compound increased serum A L T.
The direction of benefit in acute acetaminophen injury remains unresolved.

## Measured versus predicted activity

The predictions view shows a frozen random forest for p I C fifty in one
Galectin-3 competition assay. The test set contains 48 measured compounds from
29 scaffolds held out from model development. Root mean squared error was
0.482 for the model and 0.697 for the training-mean baseline. Mean absolute
errors were 0.361 and 0.541, and R squared values were 0.341 and negative
0.378. Nine test compounds fell below the validation similarity range. We
kept the shortlist based on published experiments. Assay activity leaves
selectivity, liver benefit and safety open.

## Next experiment

First check Galectin-3 engagement, Galectin-1 activity, and viability with
T D one three nine after injury in mouse liver slices. Compare with injured
vehicle controls and uninjured controls. If exposure and engagement support a
mouse follow-up, measure early liver injury and cell survival, then check
proliferation and liver function during later recovery. Reduced early injury
with slower repair could represent a trade-off. The app and downloadable
evidence table show the measurements and the unresolved questions.
